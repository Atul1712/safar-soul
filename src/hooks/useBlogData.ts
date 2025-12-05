import { useState, useEffect } from 'react';
import type { BlogPost } from '@/types/blog';
import {
  getBlogPost,
  getBlogPostMetadata,
  getRecentBlogPosts,
  getBlogPostsByCategory,
  searchBlogPosts,
  getRelatedPosts,
  getAllTags,
} from '@/lib/blogLoader';

export interface UseBlogPostOptions {
  loadContent?: boolean; // Whether to load full content or just metadata
}

/**
 * Hook for loading a single blog post
 */
export function useBlogPost(id: string, options: UseBlogPostOptions = { loadContent: true }) {
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadPost() {
      try {
        setLoading(true);
        setError(null);

        if (options.loadContent) {
          const fullPost = await getBlogPost(id);
          setPost(fullPost);
        } else {
          const metadata = getBlogPostMetadata(id);
          if (metadata) {
            setPost(metadata as BlogPost);
          }
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load blog post');
        console.error('Error loading blog post:', err);
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      loadPost();
    }
  }, [id, options.loadContent]);

  return { post, loading, error };
}

/**
 * Hook for loading multiple blog posts
 */
export function useBlogPosts(ids: string[], loadContent = false) {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadPosts() {
      try {
        setLoading(true);
        setError(null);

        const loadedPosts = await Promise.all(
          ids.map(async (id) => {
            if (loadContent) {
              return await getBlogPost(id);
            } else {
              const metadata = getBlogPostMetadata(id);
              return metadata ? (metadata as BlogPost) : null;
            }
          })
        );

        setPosts(loadedPosts.filter((post): post is BlogPost => post !== null));
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load blog posts');
        console.error('Error loading blog posts:', err);
      } finally {
        setLoading(false);
      }
    }

    if (ids.length > 0) {
      loadPosts();
    }
  }, [ids, loadContent]);

  return { posts, loading, error };
}

/**
 * Hook for recent blog posts
 */
export function useRecentPosts(limit?: number) {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const recentPosts = getRecentBlogPosts(limit);
      setPosts(recentPosts);
    } catch (err) {
      console.error('Error loading recent posts:', err);
    } finally {
      setLoading(false);
    }
  }, [limit]);

  return { posts, loading };
}

/**
 * Hook for blog posts by category
 */
export function useBlogPostsByCategory(category: string) {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const categoryPosts = getBlogPostsByCategory(category);
      setPosts(categoryPosts);
    } catch (err) {
      console.error('Error loading posts by category:', err);
    } finally {
      setLoading(false);
    }
  }, [category]);

  return { posts, loading };
}

/**
 * Hook for blog search functionality
 */
export function useBlogSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const search = async (query: string) => {
    setSearchQuery(query);
    setIsSearching(true);

    try {
      if (query.trim() === '') {
        setSearchResults([]);
      } else {
        const results = searchBlogPosts(query);
        setSearchResults(results);
      }
    } catch (err) {
      console.error('Error searching blog posts:', err);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
  };

  return {
    searchQuery,
    searchResults,
    isSearching,
    search,
    clearSearch,
  };
}

/**
 * Hook for related blog posts
 */
export function useRelatedPosts(currentPostId: string, limit: number = 3) {
  const [relatedPosts, setRelatedPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const related = getRelatedPosts(currentPostId, limit);
      setRelatedPosts(related);
    } catch (err) {
      console.error('Error loading related posts:', err);
    } finally {
      setLoading(false);
    }
  }, [currentPostId, limit]);

  return { relatedPosts, loading };
}

/**
 * Hook for all blog tags
 */
export function useBlogTags() {
  const [tags, setTags] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const allTags = getAllTags();
      setTags(allTags);
    } catch (err) {
      console.error('Error loading blog tags:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  return { tags, loading };
}