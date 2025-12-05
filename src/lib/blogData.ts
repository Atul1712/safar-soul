/**
 * @deprecated This file has been refactored for better maintainability.
 *
 * The blog data has been split into:
 * - `/src/types/blog.ts` - TypeScript interfaces
 * - `/src/data/blogMetadata.ts` - Blog metadata and authors
 * - `/src/content/blog/` - Individual HTML content files
 * - `/src/lib/blogLoader.ts` - Utility functions for loading blog data
 *
 * Migration Guide:
 *
 * OLD:
 * import { blogPosts } from '@/lib/blogData';
 * const post = blogPosts[id];
 *
 * NEW:
 * import { getBlogPost } from '@/lib/blogLoader';
 * const post = await getBlogPost(id);
 *
 * For metadata-only access:
 * import { getBlogPostsMetadata } from '@/lib/blogLoader';
 * const posts = getBlogPostsMetadata();
 *
 * Last updated: December 2024
 */

import type { BlogPost } from '@/types/blog';
import { getBlogPostsMetadata, getRecentBlogPosts, getBlogPostsByCategory } from '@/lib/blogLoader';

/**
 * Legacy compatibility exports
 * These maintain backward compatibility but should be replaced with the new system
 */

// Get all blog posts metadata (content not included for performance)
export const blogPosts: Record<string, any> = (() => {
  const metadata = getBlogPostsMetadata();
  const record: Record<string, any> = {};

  metadata.forEach(post => {
    record[post.id] = {
      ...post,
      content: post.contentFile
        ? `<p>Content available via new blog loader system. Please migrate to the new API.</p>`
        : '<p>Content coming soon...</p>'
    };
  });

  return record;
})();

/**
 * Get recent posts (replaces direct blogPosts iteration)
 */
export function getRecentPosts(limit?: number) {
  return getRecentBlogPosts(limit);
}

/**
 * Get posts by category (replaces manual filtering)
 */
export function getPostsByCategory(category: string) {
  return getBlogPostsByCategory(category);
}

/**
 * Legacy export for blog posts array
 */
export const allBlogPosts = getBlogPostsMetadata();

console.warn(
  'blogData.ts is deprecated. Please migrate to the new blog system using @/lib/blogLoader.ts'
);