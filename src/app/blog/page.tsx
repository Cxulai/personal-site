import type { Metadata } from 'next';
import { getAllPosts, getAllTags } from '@/lib/markdown';
import Card from '@/components/Card';
import BlogFilter from './BlogFilter';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: '博客',
  description: '技术文章、生活记录、项目总结。',
};

export default async function BlogListPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const { tag } = await searchParams;
  const allPosts = getAllPosts();
  const tags = getAllTags();
  const posts = tag ? allPosts.filter(p => p.tags.includes(tag)) : allPosts;

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-text mb-8">博客</h1>

      <BlogFilter tags={tags} activeTag={tag ?? null} />

      {posts.length === 0 ? (
        <p className="text-text-muted text-center py-20">该标签下没有文章。</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map(post => (
            <Card
              key={post.slug}
              title={post.title}
              date={post.date}
              excerpt={post.excerpt}
              cover={post.cover}
              tags={post.tags}
              href={`/blog/${post.slug}`}
              variant="post"
            />
          ))}
        </div>
      )}
    </div>
  );
}
