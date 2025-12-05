import type { BlogPost } from '@/types/blog';
import { blogPostsMetadata } from '@/data/blogMetadata';

/**
 * Loads blog content from external files
 * This approach separates content from metadata for better maintainability
 */
export async function loadBlogContent(contentFile: string): Promise<string> {
  try {
    // For now, return placeholder content
    // In production, this would load from markdown files or a CMS
    const contentMap: Record<string, string> = {
      'dubai-hidden-gems': `
        <p>Dubai is known worldwide for its iconic skyline, luxury shopping, and world-class attractions. However, beyond the glittering facade of the Burj Khalifa and the sprawling malls lies a <strong>treasure trove of hidden gems</strong> waiting to be discovered.</p>

        <h2>1. Al Fahidi Historical District</h2>
        <p>Step back in time in this beautifully preserved heritage area. The narrow lanes, traditional wind-tower architecture, and art galleries offer a glimpse into Dubai's past.</p>

        <h2>2. Hatta Mountain Pools</h2>
        <p>Escape the city heat with a trip to Hatta's natural pools. Surrounded by the <strong>Hajar Mountains</strong>, these crystal-clear pools offer the perfect setting for swimming and picnicking.</p>

        <p><em>Full article content available on our blog...</em></p>
      `,
      'maldives-best-time': `
        <p>The Maldives, an archipelago of <strong>1,190 coral islands</strong> in the Indian Ocean, is a paradise destination that attracts travelers year-round.</p>

        <h2>Peak Season: December to April</h2>
        <p>This is considered the <em>best time to visit the Maldives</em>. The weather is dry, sunny, and perfect for water activities.</p>

        <h2>Monsoon Season: June to October</h2>
        <p>While this is the rainy season, it doesn't mean constant downpours. The <em>southwest monsoon</em> brings more wind and rain, but there are plenty of sunny periods too.</p>

        <p><em>Continue reading our complete travel guide...</em></p>
      `,
    };

    return contentMap[contentFile] || `<p>Content for ${contentFile} is being prepared. Please check back soon for the complete article.</p>`;
  } catch (error) {
    console.warn(`Could not load blog content: ${contentFile}`, error);
    return '<p>Content temporarily unavailable. Please check back later.</p>';
  }
}

/**
 * Returns blog metadata without content for lists and previews
 */
export function getBlogPostsMetadata() {
  return blogPostsMetadata;
}

/**
 * Returns a single blog post metadata without content
 */
export function getBlogPostMetadata(id: string) {
  return blogPostsMetadata.find(post => post.id === id);
}

/**
 * Loads a complete blog post with content
 */
export async function getBlogPost(id: string): Promise<BlogPost | null> {
  const metadata = getBlogPostMetadata(id);

  if (!metadata) {
    return null;
  }

  let content = '';

  // Load content from external file if specified, otherwise use placeholder
  if (metadata.contentFile) {
    content = await loadBlogContent(metadata.contentFile);
  } else {
    content = '<p>Blog content coming soon...</p>';
  }

  return {
    ...metadata,
    content,
  };
}

/**
 * Loads multiple blog posts with content (for featured posts, etc.)
 */
export async function getBlogPostsWithContent(ids: string[]): Promise<BlogPost[]> {
  const posts: BlogPost[] = [];

  for (const id of ids) {
    const post = await getBlogPost(id);
    if (post) {
      posts.push(post);
    }
  }

  return posts;
}

/**
 * Gets recent blog posts (limit optionally)
 */
export function getRecentBlogPosts(limit?: number) {
  const posts = [...blogPostsMetadata]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return limit ? posts.slice(0, limit) : posts;
}

/**
 * Gets blog posts by category
 */
export function getBlogPostsByCategory(category: string) {
  return blogPostsMetadata.filter(post =>
    post.category.toLowerCase() === category.toLowerCase()
  );
}

/**
 * Gets blog posts by author
 */
export function getBlogPostsByAuthor(authorName: string) {
  return blogPostsMetadata.filter(post =>
    post.author.name.toLowerCase() === authorName.toLowerCase()
  );
}

/**
 * Search blog posts by title, excerpt, or tags
 */
export function searchBlogPosts(query: string) {
  const lowercaseQuery = query.toLowerCase();

  return blogPostsMetadata.filter(post =>
    post.title.toLowerCase().includes(lowercaseQuery) ||
    post.excerpt.toLowerCase().includes(lowercaseQuery) ||
    post.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
}

/**
 * Get all unique tags from blog posts
 */
export function getAllTags(): string[] {
  const tags = new Set<string>();

  blogPostsMetadata.forEach(post => {
    post.tags.forEach(tag => tags.add(tag));
  });

  return Array.from(tags).sort();
}

/**
 * Get related posts based on category and tags
 */
export function getRelatedPosts(currentPostId: string, limit: number = 3) {
  const currentPost = getBlogPostMetadata(currentPostId);

  if (!currentPost) {
    return [];
  }

  const relatedPosts = blogPostsMetadata
    .filter(post => {
      // Exclude current post
      if (post.id === currentPostId) return false;

      // Score based on category match and tag overlap
      let score = 0;

      // Same category gets high score
      if (post.category === currentPost.category) {
        score += 3;
      }

      // Tag overlap
      const commonTags = post.tags.filter(tag =>
        currentPost.tags.includes(tag)
      );
      score += commonTags.length;

      return score > 0;
    })
    .sort((a, b) => {
      // Sort by relevance score, then by date
      const aTags = a.tags.filter(tag => currentPost.tags.includes(tag)).length;
      const bTags = b.tags.filter(tag => currentPost.tags.includes(tag)).length;

      if (aTags !== bTags) {
        return bTags - aTags;
      }

      return new Date(b.date).getTime() - new Date(a.date).getTime();
    })
    .slice(0, limit);

  return relatedPosts;
}