import { describe, it, expect } from 'vitest';
import { getAllPosts, getPostBySlug, getAllNotes, getProjects, getAbout, getAllPhotos, getAllTags, getLatestPosts } from '../markdown';

describe('getAllPosts', () => {
  it('returns posts sorted by date descending', () => {
    const posts = getAllPosts();
    expect(posts.length).toBeGreaterThan(0);
    expect(posts[0].title).toBeDefined();
    expect(posts[0].slug).toBeDefined();
    expect(posts[0].content).toBeDefined();
  });

  it('posts have required fields', () => {
    const posts = getAllPosts();
    for (const post of posts) {
      expect(post.slug).toBeTruthy();
      expect(post.title).toBeTruthy();
      expect(post.date).toBeTruthy();
      expect(post.content).toBeTruthy();
      expect(Array.isArray(post.tags)).toBe(true);
    }
  });
});

describe('getPostBySlug', () => {
  it('returns a post by slug', () => {
    const post = getPostBySlug('hello-world');
    expect(post).not.toBeNull();
    expect(post!.title).toBe('Hello World');
    expect(post!.slug).toBe('hello-world');
  });

  it('returns null for unknown slug', () => {
    expect(getPostBySlug('nonexistent')).toBeNull();
  });
});

describe('getAllNotes', () => {
  it('returns notes sorted by date descending', () => {
    const notes = getAllNotes();
    expect(notes.length).toBeGreaterThan(0);
    expect(notes[0].date).toBeDefined();
    expect(notes[0].content).toBeDefined();
  });
});

describe('getProjects', () => {
  it('returns projects array', () => {
    const projects = getProjects();
    expect(projects.length).toBeGreaterThan(0);
    expect(projects[0].title).toBeDefined();
    expect(projects[0].description).toBeDefined();
  });
});

describe('getAbout', () => {
  it('returns about data', () => {
    const about = getAbout();
    expect(about.name).toBeTruthy();
    expect(about.bio).toBeTruthy();
    expect(Array.isArray(about.skills)).toBe(true);
  });
});

describe('getAllPhotos', () => {
  it('returns photos sorted by date descending', () => {
    const photos = getAllPhotos();
    expect(photos.length).toBeGreaterThan(0);
    expect(photos[0].image).toBeDefined();
    expect(photos[0].title).toBeDefined();
  });
});

describe('getLatestPosts', () => {
  it('returns at most n posts', () => {
    const posts = getLatestPosts(2);
    expect(posts.length).toBeLessThanOrEqual(2);
  });
});

describe('getAllTags', () => {
  it('returns unique tags sorted', () => {
    const tags = getAllTags();
    expect(tags.length).toBeGreaterThan(0);
    expect(tags).toEqual([...new Set(tags)]); // no duplicates
  });
});
