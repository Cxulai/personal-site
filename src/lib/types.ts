export interface Post {
  slug: string;
  title: string;
  date: string;
  cover?: string;
  tags: string[];
  excerpt: string;
  content: string;
}

export interface Note {
  slug: string;
  date: string;
  content: string;
}

export interface Project {
  title: string;
  description: string;
  url?: string;
  github?: string;
  image?: string;
  tags: string[];
}

export interface Photo {
  slug: string;
  title: string;
  date: string;
  description: string;
  image: string;
}

export interface About {
  name: string;
  avatar: string;
  bio: string;
  signature: string;
  skills: string[];
  social: Record<string, string>;
}

export interface GuestbookEntry {
  id: number;
  nickname: string;
  content: string;
  created_at: string;
  replies?: GuestbookReply[];
}

export interface GuestbookReply {
  id: number;
  nickname: string;
  content: string;
  created_at: string;
}
