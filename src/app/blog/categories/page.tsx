"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Calendar, Clock, Grid3x3, List } from "lucide-react";
import { calculateReadingTime } from "@/lib/readingTime";

type ViewMode = "grid" | "list";

const BlogCategories = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const whatsappNumber = "971504307336";

  // Mock blog posts data - in real app, fetch from API
  const blogPosts = [
    {
      id: "1",
      title: "10 Hidden Gems in Dubai You Must Visit in 2024",
      excerpt: "Discover the lesser-known attractions and experiences that make Dubai truly magical.",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&auto=format&fit=crop",
      category: "Destinations",
      date: "December 15, 2024",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },
    {
      id: "2",
      title: "Best Time to Visit the Maldives: A Complete Guide",
      excerpt: "Planning your perfect Maldives vacation? Learn about the best seasons and weather patterns.",
      image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&auto=format&fit=crop",
      category: "Travel Tips",
      date: "December 12, 2024",
      content: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    },
    {
      id: "3",
      title: "Exploring the Ancient Wonders of Egypt",
      excerpt: "Journey through time and discover the magnificent pyramids and temples of ancient Egypt.",
      image: "https://images.unsplash.com/photo-1539768942893-daf53e448371?w=400&auto=format&fit=crop",
      category: "Destinations",
      date: "December 10, 2024",
      content: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
    },
    {
      id: "4",
      title: "Adventure Travel: Skydiving in Dubai",
      excerpt: "Experience the ultimate adrenaline rush with a skydiving adventure over Dubai's iconic skyline.",
      image: "https://images.unsplash.com/photo-1572724302053-3b6208a5a5c9?w=400&auto=format&fit=crop",
      category: "Adventures",
      date: "December 8, 2024",
      content: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
    },
    {
      id: "5",
      title: "Travel Photography: Capturing the Perfect Sunset",
      excerpt: "Master the art of travel photography with these expert tips for capturing stunning sunset shots.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&auto=format&fit=crop",
      category: "Photography",
      date: "December 5, 2024",
      content: "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.",
    },
    {
      id: "6",
      title: "Essential Travel Tips for First-Time Solo Travelers",
      excerpt: "Everything you need to know before embarking on your first solo travel adventure.",
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&auto=format&fit=crop",
      category: "Travel Tips",
      date: "December 3, 2024",
      content: "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur.",
    },
    {
      id: "7",
      title: "Luxury Beach Resorts in the Caribbean",
      excerpt: "Discover the most exclusive and luxurious beach resorts across the Caribbean islands.",
      image: "https://images.unsplash.com/photo-1520454974749-611b7248ffdb?w=400&auto=format&fit=crop",
      category: "Destinations",
      date: "December 1, 2024",
      content: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.",
    },
    {
      id: "8",
      title: "Hiking Through the Swiss Alps: A Complete Guide",
      excerpt: "Plan your perfect hiking adventure through the breathtaking landscapes of the Swiss Alps.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&auto=format&fit=crop",
      category: "Adventures",
      date: "November 28, 2024",
      content: "Similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio.",
    },
  ];

  // Get unique categories and count articles
  const categories = ["All", ...new Set(blogPosts.map((post) => post.category))];
  const getCategoryCount = (category: string) => {
    if (category === "All") return blogPosts.length;
    return blogPosts.filter((post) => post.category === category).length;
  };

  // Filter posts by selected category
  const filteredPosts =
    selectedCategory === "All"
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
              <Grid3x3 className="h-4 w-4" />
              <span className="text-sm font-medium">Explore by Category</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6">
              Blog Categories
            </h1>
            <p className="text-lg text-muted-foreground">
              Browse our collection of travel articles organized by category. Find
              inspiration for your next adventure.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="py-8 border-b border-gray-200 sticky top-20 bg-background z-40 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="transition-all duration-300"
                >
                  {category}
                  <Badge
                    variant="secondary"
                    className="ml-2 bg-background/50 text-foreground"
                  >
                    {getCategoryCount(category)}
                  </Badge>
                </Button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="icon"
                onClick={() => setViewMode("grid")}
                className="transition-all"
              >
                <Grid3x3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="icon"
                onClick={() => setViewMode("list")}
                className="transition-all"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid/List */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-foreground">
                {selectedCategory === "All"
                  ? "All Articles"
                  : `${selectedCategory} Articles`}
              </h2>
              <p className="text-muted-foreground mt-2">
                Showing {filteredPosts.length}{" "}
                {filteredPosts.length === 1 ? "article" : "articles"}
              </p>
            </div>

            {viewMode === "grid" ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPosts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.id}`}
                    className="group animate-fade-in"
                  >
                    <Card className="overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300 h-full">
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <Badge className="absolute top-4 left-4 bg-background/90 text-foreground border border-gray-200">
                          {post.category}
                        </Badge>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-muted-foreground mb-4 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            {post.date}
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            {calculateReadingTime(post.content)}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="space-y-6">
                {filteredPosts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.id}`}
                    className="group block animate-fade-in"
                  >
                    <Card className="overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300">
                      <div className="grid md:grid-cols-[300px_1fr] gap-0">
                        <div className="relative h-64 md:h-full overflow-hidden">
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        </div>
                        <CardContent className="p-6 flex flex-col justify-between">
                          <div>
                            <Badge variant="outline" className="mb-4">
                              {post.category}
                            </Badge>
                            <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                              {post.title}
                            </h3>
                            <p className="text-muted-foreground mb-4 line-clamp-3">
                              {post.excerpt}
                            </p>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4" />
                              {post.date}
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              {calculateReadingTime(post.content)}
                            </div>
                          </div>
                        </CardContent>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            )}

            {filteredPosts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">No articles found in this category.</p>
                <Button
                  variant="outline"
                  onClick={() => setSelectedCategory("All")}
                >
                  View All Categories
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />

      <FloatingWhatsAppButton
        phoneNumber={whatsappNumber}
        message="Hi! I'd like to know more about your travel services"
      />
    </div>
  );
};

export default BlogCategories;

// Generate metadata for SEO
