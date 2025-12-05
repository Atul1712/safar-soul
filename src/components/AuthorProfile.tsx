"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Clock,
  Mail,
  Globe,
  MapPin,
  BookOpen,
  Award,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-react";
import type { AuthorProfile } from "@/data/authorsData";

interface AuthorProfileProps {
  author: AuthorProfile;
  posts?: any[];
  whatsappNumber?: string;
}

export function AuthorProfileComponent({ author, posts = [], whatsappNumber }: AuthorProfileProps) {
  return (
    <div className="min-h-screen">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <Avatar className="w-32 h-32 border-4 border-white shadow-xl">
              <AvatarFallback className="text-3xl font-bold bg-white text-blue-600">
                {author.avatar}
              </AvatarFallback>
            </Avatar>

            <div className="text-center md:text-left flex-1">
              <h1 className="text-4xl font-bold mb-2">{author.name}</h1>
              <p className="text-xl mb-4 text-blue-100">{author.title}</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm">
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {author.location}
                </span>
                <span className="flex items-center gap-1">
                  <BookOpen className="w-4 h-4" />
                  {author.articlesCount} Articles
                </span>
                <span className="flex items-center gap-1">
                  <Award className="w-4 h-4" />
                  {author.yearsExperience} Years Experience
                </span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {author.social?.facebook && (
                <Link
                  href={author.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </Link>
              )}
              {author.social?.twitter && (
                <Link
                  href={author.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </Link>
              )}
              {author.social?.linkedin && (
                <Link
                  href={author.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </Link>
              )}
              {author.social?.instagram && (
                <Link
                  href={author.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">About {author.name}</h2>
                <p className="text-gray-600 leading-relaxed">{author.extendedBio}</p>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Contact Information</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {author.email && (
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <Mail className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-semibold">Email</p>
                        <p className="text-sm text-gray-600">{author.email}</p>
                      </div>
                    </div>
                  )}
                  {author.website && (
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <Globe className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-semibold">Website</p>
                        <Link
                          href={author.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-blue-600 hover:underline"
                        >
                          Visit Portfolio
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Specialties */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Areas of Expertise</h3>
                <div className="flex flex-wrap gap-2">
                  {author.specialties.map((specialty, index) => (
                    <Badge key={index} variant="secondary">
                      {specialty}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Articles by this Author */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-6">Articles by {author.name}</h3>
                <div className="grid gap-6">
                  {posts.map((post) => (
                    <div key={post.id} className="border-b pb-4 last:border-b-0">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <Link
                          href={`/blog/${post.id}`}
                          className="text-lg font-semibold text-blue-600 hover:underline"
                        >
                          {post.title}
                        </Link>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {post.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {post.readTime}
                          </span>
                        </div>
                      </div>
                      <p className="text-gray-600 mt-2">{post.excerpt}</p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {post.tags.map((tag: string) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {posts.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No articles published yet.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Contact Card */}
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-6">
                <h3 className="font-bold mb-4">Get in Touch</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Have a question or want to collaborate with {author.name}?
                </p>
                <div className="space-y-3">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    <Mail className="w-4 h-4 mr-2" />
                    Send Email
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      window.open(
                        `https://wa.me/${whatsappNumber}?text=Hi! I'm interested in your travel expertise.`,
                        "_blank"
                      );
                    }}
                  >
                    WhatsApp
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Stats Card */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-4">Statistics</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Articles</span>
                    <span className="font-semibold">{author.articlesCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Experience</span>
                    <span className="font-semibold">{author.yearsExperience} years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Specialties</span>
                    <span className="font-semibold">{author.specialties.length}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}