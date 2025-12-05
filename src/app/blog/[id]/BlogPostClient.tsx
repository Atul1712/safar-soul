"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";
import TableOfContents from "@/components/TableOfContents";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import {
    Calendar,
    Clock,
    ArrowLeft,
    Share2,
    Facebook,
    Twitter,
    Linkedin,
    Copy,
    Mail,
    User,
    MessageCircle,
    ThumbsUp,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { calculateReadingTime } from "@/lib/readingTime";
import { generateTableOfContents, addHeadingIds } from "@/lib/tableOfContents";

interface BlogPostClientProps {
    post: any;
    relatedPosts: any[];
}

const BlogPostClient = ({ post, relatedPosts }: BlogPostClientProps) => {
    const router = useRouter();
    const { toast } = useToast();
    const [commentData, setCommentData] = useState({ name: "", email: "", comment: "" });
    const [readProgress, setReadProgress] = useState(0);
    const whatsappNumber = "971504307336";

    // Calculate dynamic reading time
    const dynamicReadTime = calculateReadingTime(post.content);

    // Generate table of contents and add IDs to headings
    const contentWithIds = useMemo(() => addHeadingIds(post.content), [post.content]);
    const tocItems = useMemo(() => generateTableOfContents(post.content), [post.content]);

    // Get author URL slug
    const authorSlug = post.author.name.toLowerCase().replace(/\s+/g, '-');

    // Track reading progress
    useEffect(() => {
        const handleScroll = () => {
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;
            const scrollTop = window.scrollY;
            const trackLength = documentHeight - windowHeight;
            const progress = (scrollTop / trackLength) * 100;
            setReadProgress(Math.min(progress, 100));
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const comments = [
        {
            id: 1,
            name: "Emily Rodriguez",
            avatar: "ER",
            date: "December 16, 2024",
            comment: "Great article! I visited some of these places last month and they were absolutely stunning. The Hatta pools are a must-visit!",
            likes: 12,
        },
        {
            id: 2,
            name: "Ahmed Hassan",
            avatar: "AH",
            date: "December 15, 2024",
            comment: "As a Dubai resident, I appreciate seeing these hidden gems highlighted. Alserkal Avenue is my favorite weekend spot!",
            likes: 8,
        },
        {
            id: 3,
            name: "Jessica Park",
            avatar: "JP",
            date: "December 15, 2024",
            comment: "Bookmarking this for my trip next month. Thanks for the detailed guide!",
            likes: 5,
        },
    ];

    const handleShare = (platform: string) => {
        const url = window.location.href;
        const text = post.title;

        if (platform === "copy") {
            navigator.clipboard.writeText(url);
            toast({
                title: "Link copied!",
                description: "Article link copied to clipboard",
            });
            return;
        }

        if (platform === "email") {
            window.location.href = `mailto:?subject=${encodeURIComponent(text)}&body=${encodeURIComponent(`Check out this article: ${url}`)}`;
            return;
        }

        const shareUrls: Record<string, string> = {
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
            twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
            linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
        };

        if (shareUrls[platform]) {
            window.open(shareUrls[platform], "_blank", "width=600,height=400");
        }
    };

    const handleCommentSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        toast({
            title: "Comment submitted!",
            description: "Your comment is awaiting moderation.",
        });
        setCommentData({ name: "", email: "", comment: "" });
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Reading Progress Bar */}
            <div className="fixed top-0 left-0 right-0 h-1 bg-muted z-50">
                <div
                    className="h-full bg-primary transition-all duration-150"
                    style={{ width: `${readProgress}%` }}
                />
            </div>

            <Navbar />

            {/* Hero Image */}
            <div className="pt-20">
                <div className="relative h-[300px] sm:h-[400px] md:h-[500px] w-full overflow-hidden">
                    <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                </div>
            </div>

            {/* Article Content */}
            <article className="py-8 sm:py-12">
                <div className="container mx-auto px-4">
                    {/* Back Button */}
                    <Link href="/blog">
                        <Button variant="ghost" className="mb-6 -ml-2">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Blog
                        </Button>
                    </Link>

                    {/* Article Header */}
                    <div className="mb-8">
                        <Badge variant="outline" className="mb-4">{post.category}</Badge>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
                            {post.title}
                        </h1>

                        <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-6">
                            <Link href={`/blog/author/${authorSlug}`} className="flex items-center gap-3 group">
                                <Avatar>
                                    <AvatarFallback className="bg-primary text-primary-foreground">
                                        {post.author.avatar}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                                        {post.author.name}
                                    </p>
                                    <p className="text-sm text-muted-foreground">{post.author.bio}</p>
                                </div>
                            </Link>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground pb-6 border-b border-gray-200">
                            <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" />
                                {post.date}
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4" />
                                {dynamicReadTime}
                            </div>
                            <div className="flex items-center gap-2 ml-auto">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleShare("email")}
                                >
                                    <Mail className="h-4 w-4" />
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleShare("facebook")}
                                >
                                    <Facebook className="h-4 w-4" />
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleShare("twitter")}
                                >
                                    <Twitter className="h-4 w-4" />
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleShare("linkedin")}
                                >
                                    <Linkedin className="h-4 w-4" />
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleShare("copy")}
                                >
                                    <Copy className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Article Content with TOC */}
                    <div className="grid lg:grid-cols-[1fr_300px] gap-8 mb-12">
                        <div
                            className="prose prose-lg max-w-none"
                            dangerouslySetInnerHTML={{ __html: contentWithIds }}
                        />

                        {/* Table of Contents - Desktop */}
                        <div className="hidden lg:block">
                            <TableOfContents items={tocItems} />
                        </div>
                    </div>

                    {/* Table of Contents - Mobile */}
                    <div className="lg:hidden mb-12">
                        <TableOfContents items={tocItems} />
                    </div>

                    {/* Tags */}
                    {post.tags && (
                        <div className="flex flex-wrap gap-2 mb-12 pb-12 border-b border-gray-200">
                            {post.tags.map((tag: string, index: number) => (
                                <Badge key={index} variant="secondary">
                                    {tag}
                                </Badge>
                            ))}
                        </div>
                    )}

                    {/* Comments Section */}
                    <div className="mb-12">
                        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6 flex items-center gap-2">
                            <MessageCircle className="h-6 w-6" />
                            Comments ({comments.length})
                        </h2>

                        {/* Comment Form */}
                        <Card className="mb-8 border border-gray-200">
                            <CardContent className="p-4 sm:p-6">
                                <h3 className="text-lg font-semibold mb-4">Leave a Comment</h3>
                                <form onSubmit={handleCommentSubmit} className="space-y-4">
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <Input
                                            placeholder="Your Name *"
                                            required
                                            value={commentData.name}
                                            onChange={(e) =>
                                                setCommentData({ ...commentData, name: e.target.value })
                                            }
                                        />
                                        <Input
                                            type="email"
                                            placeholder="Your Email *"
                                            required
                                            value={commentData.email}
                                            onChange={(e) =>
                                                setCommentData({ ...commentData, email: e.target.value })
                                            }
                                        />
                                    </div>
                                    <Textarea
                                        placeholder="Your Comment *"
                                        required
                                        rows={4}
                                        value={commentData.comment}
                                        onChange={(e) =>
                                            setCommentData({ ...commentData, comment: e.target.value })
                                        }
                                    />
                                    <Button type="submit" className="w-full sm:w-auto">
                                        Post Comment
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>

                        {/* Comments List */}
                        <div className="space-y-6">
                            {comments.map((comment) => (
                                <Card key={comment.id} className="border border-gray-200">
                                    <CardContent className="p-4 sm:p-6">
                                        <div className="flex items-start gap-4">
                                            <Avatar className="flex-shrink-0">
                                                <AvatarFallback className="bg-primary/10 text-primary">
                                                    {comment.avatar}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex flex-wrap items-center gap-2 mb-2">
                                                    <h4 className="font-semibold text-foreground">
                                                        {comment.name}
                                                    </h4>
                                                    <span className="text-sm text-muted-foreground">
                                                        {comment.date}
                                                    </span>
                                                </div>
                                                <p className="text-muted-foreground mb-3 break-words">
                                                    {comment.comment}
                                                </p>
                                                <Button variant="ghost" size="sm" className="gap-2">
                                                    <ThumbsUp className="h-4 w-4" />
                                                    {comment.likes}
                                                </Button>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>

                    {/* Related Articles */}
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                            Related Articles
                        </h2>
                        <p className="text-muted-foreground mb-6">
                            Based on this article's category and tags
                        </p>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {relatedPosts.map((related) => (
                                <Link key={related.id} href={`/blog/${related.id}`}>
                                    <Card className="overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300 h-full">
                                        <div className="relative h-48 overflow-hidden">
                                            <img
                                                src={related.image}
                                                alt={related.title}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                            <Badge className="absolute top-4 left-4 bg-background/90 text-foreground border border-gray-200">
                                                {related.category}
                                            </Badge>
                                        </div>
                                        <CardContent className="p-4 sm:p-6">
                                            <h3 className="text-lg sm:text-xl font-bold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                                                {related.title}
                                            </h3>
                                            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                                                {related.excerpt}
                                            </p>
                                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                                <div className="flex items-center gap-1">
                                                    <Calendar className="h-3 w-3" />
                                                    {related.date}
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <Clock className="h-3 w-3" />
                                                    {related.readTime}
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </article>

            <Footer />

            <FloatingWhatsAppButton
                phoneNumber={whatsappNumber}
                message={`Hi! I'd like to know more about ${post.title}`}
            />
        </div>
    );
};

export default BlogPostClient;
