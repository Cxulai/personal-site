import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import yaml from 'js-yaml';
import { remark } from 'remark';
import remarkHtml from 'remark-html';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeHighlight from 'rehype-highlight';
import type { Post, Note, Project, Photo, About } from './types';

const CONTENT_DIR = path.join(process.cwd(), 'content');

function readContentDir(subdir: string): string[] {
  const dir = path.join(CONTENT_DIR, subdir);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(f => f.endsWith('.md'));
}

export async function markdownToHtml(markdown: string): Promise<string> {
  const result = await remark()
    .use(remarkGfm)
    .use(remarkHtml, { sanitize: false })
    .process(markdown);
  return result.toString();
}

function readFrontmatter<T>(filePath: string): { data: T; content: string } {
  const raw = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = matter(raw, {
    engines: {
      yaml: {
        parse: (str: string) => yaml.load(str, { schema: yaml.JSON_SCHEMA }) as object,
        stringify: (obj: object) => yaml.dump(obj, { schema: yaml.JSON_SCHEMA }),
      },
    },
  });
  return { data: data as T, content };
}

// --- Posts ---

interface PostFrontmatter {
  title: string;
  date: string;
  cover?: string;
  tags?: string[];
  excerpt?: string;
}

export function getAllPosts(): Post[] {
  const files = readContentDir('posts');
  const posts = files.map(file => {
    const filePath = path.join(CONTENT_DIR, 'posts', file);
    const { data, content } = readFrontmatter<PostFrontmatter>(filePath);
    return {
      slug: file.replace(/\.md$/, ''),
      title: data.title,
      date: data.date,
      cover: data.cover,
      tags: data.tags ?? [],
      excerpt: data.excerpt ?? '',
      content,
    };
  });
  return posts.sort((a, b) => (a.date > b.date ? -1 : 1));
}

export function getPostBySlug(slug: string): Post | null {
  const filePath = path.join(CONTENT_DIR, 'posts', `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const { data, content } = readFrontmatter<PostFrontmatter>(filePath);
  return {
    slug,
    title: data.title,
    date: data.date,
    cover: data.cover,
    tags: data.tags ?? [],
    excerpt: data.excerpt ?? '',
    content,
  };
}

export function getLatestPosts(n: number): Post[] {
  return getAllPosts().slice(0, n);
}

export function getAllTags(): string[] {
  const posts = getAllPosts();
  const tagSet = new Set<string>();
  for (const post of posts) {
    for (const tag of post.tags) {
      tagSet.add(tag);
    }
  }
  return [...tagSet].sort();
}

// --- Notes ---

interface NoteFrontmatter {
  date: string;
}

export function getAllNotes(): Note[] {
  const files = readContentDir('notes');
  const notes = files.map(file => {
    const filePath = path.join(CONTENT_DIR, 'notes', file);
    const { data, content } = readFrontmatter<NoteFrontmatter>(filePath);
    return {
      slug: file.replace(/\.md$/, ''),
      date: data.date,
      content: content.trim(),
    };
  });
  return notes.sort((a, b) => (a.date > b.date ? -1 : 1));
}

// --- Projects ---

interface ProjectsFrontmatter {
  projects: Project[];
}

export function getProjects(): Project[] {
  const filePath = path.join(CONTENT_DIR, 'projects.md');
  if (!fs.existsSync(filePath)) return [];
  const { data } = readFrontmatter<ProjectsFrontmatter>(filePath);
  return data.projects ?? [];
}

// --- Photos ---

interface PhotoFrontmatter {
  title: string;
  date: string;
  description: string;
  image: string;
}

export function getAllPhotos(): Photo[] {
  const files = readContentDir('photos');
  const photos = files.map(file => {
    const filePath = path.join(CONTENT_DIR, 'photos', file);
    const { data } = readFrontmatter<PhotoFrontmatter>(filePath);
    return {
      slug: file.replace(/\.md$/, ''),
      title: data.title,
      date: data.date,
      description: data.description,
      image: data.image,
    };
  });
  return photos.sort((a, b) => (a.date > b.date ? -1 : 1));
}

// --- About ---

interface AboutFrontmatter {
  name: string;
  avatar: string;
  signature: string;
  skills: string[];
  social: Record<string, string>;
}

export function getAbout(): About {
  const filePath = path.join(CONTENT_DIR, 'about.md');
  const { data, content } = readFrontmatter<AboutFrontmatter>(filePath);
  return {
    name: data.name,
    avatar: data.avatar,
    bio: content.trim(),
    signature: data.signature,
    skills: data.skills,
    social: data.social,
  };
}
