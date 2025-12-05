export interface BlogAuthor {
  name: string;
  avatar: string;
  bio: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
  author: BlogAuthor;
  tags: string[];
}

export interface BlogCategory {
  name: string;
  slug: string;
  count: number;
  color: string;
}

export interface BlogMetaData {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
  author: BlogAuthor;
  tags: string[];
  contentFile?: string; // Reference to external content file
}