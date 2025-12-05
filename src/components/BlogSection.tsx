"use client";

import { Calendar, User, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/lib/blogData";

const BlogSection = () => {
  // Select specific posts for the homepage
  const selectedPosts = [blogPosts["10"], blogPosts["11"], blogPosts["12"]].filter(Boolean);

  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl font-bold text-foreground mb-4">From Our Blog</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Travel tips, destination guides, and inspiration for your next adventure
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {selectedPosts.map((post, index) => (
            <Link key={post.id} href={`/blog/${post.id}`}>
              <Card
                className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer animate-slide-up h-full"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative overflow-hidden h-56">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      <span>{post.author.name}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 line-clamp-2">{post.excerpt}</p>
                  <Button variant="link" className="p-0 text-primary">
                    Read More <ArrowRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link href="/blog">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
              View All Articles
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;