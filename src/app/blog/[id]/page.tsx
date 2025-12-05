import { Metadata } from "next";
import { blogPosts } from "@/lib/blogData";
import { getRelatedArticles } from "@/lib/relatedArticles";
import BlogPostClient from "./BlogPostClient";

// Generate metadata for SEO
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const post = blogPosts[id] || blogPosts["1"];

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

const BlogPost = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const post = blogPosts[id] || blogPosts["1"];
  const allBlogPosts = Object.values(blogPosts);

  // Get related articles based on tags and category
  const relatedPosts = getRelatedArticles(post, allBlogPosts, 3);

  return <BlogPostClient post={post} relatedPosts={relatedPosts} />;
};

export default BlogPost;