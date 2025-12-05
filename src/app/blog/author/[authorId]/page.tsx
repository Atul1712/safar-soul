import { Metadata } from "next";
import { getAuthorProfile } from "@/data/authorsData";
import { getBlogPostsMetadata, getBlogPostsByAuthor } from "@/lib/blogLoader";
import { AuthorProfileComponent } from "@/components/AuthorProfile";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";
import { notFound } from "next/navigation";

interface AuthorPageProps {
  params: {
    authorId: string;
  };
}

// Generate metadata for SEO
export async function generateMetadata({ params }: AuthorPageProps): Promise<Metadata> {
  const author = getAuthorProfile(params.authorId);

  if (!author) {
    return {
      title: "Author Not Found | Safar Soul Blog",
      description: "The requested author profile could not be found.",
    };
  }

  return {
    title: `${author.name} - Author Profile | Safar Soul Blog`,
    description: author.extendedBio,
    openGraph: {
      title: `${author.name} - ${author.title}`,
      description: author.extendedBio,
      type: "profile",
    },
    twitter: {
      card: "summary_large_image",
      title: `${author.name} - ${author.title}`,
      description: author.extendedBio,
    },
  };
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const author = getAuthorProfile(params.authorId);

  if (!author) {
    notFound();
  }

  // Get all blog posts metadata
  const allPosts = getBlogPostsMetadata();

  // Filter posts by this author
  const authorPosts = allPosts.filter(post =>
    post.author.name === author.name
  );

  // Sort posts by date (newest first)
  const sortedPosts = authorPosts.sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const whatsappNumber = "971504307336";

  return (
    <>
      <Navbar />
      <AuthorProfileComponent
        author={author}
        posts={sortedPosts}
        whatsappNumber={whatsappNumber}
      />
      <Footer />
      <FloatingWhatsAppButton phoneNumber={whatsappNumber} />
    </>
  );
}