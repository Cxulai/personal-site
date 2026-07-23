import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPostBySlug, getAllPosts, markdownToHtml } from '@/lib/markdown';
import Link from 'next/link';

export const revalidate = 3600;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map(post => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: 'Not Found' };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.cover ? [post.cover] : [],
      type: 'article',
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const html = await markdownToHtml(post.content);

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-12">
      <article className="max-w-3xl mx-auto">
        {/* Back link */}
        <Link href="/blog" className="text-text-muted hover:text-primary text-sm transition-colors mb-6 inline-block">
          ← 返回博客列表
        </Link>

        {/* Header */}
        <header className="mb-8">
          {post.cover && (
            <img src={post.cover} alt={post.title} className="w-full h-64 md:h-96 object-cover rounded-2xl mb-6" />
          )}
          <h1 className="text-3xl md:text-4xl font-bold text-text mb-4">{post.title}</h1>
          <div className="flex items-center gap-4 text-text-muted text-sm">
            <time>{post.date}</time>
            <div className="flex gap-2">
              {post.tags.map(tag => (
                <Link key={tag} href={`/blog?tag=${tag}`}
                  className="text-primary bg-primary/10 px-2 py-0.5 rounded-full text-xs hover:bg-primary/20 transition-colors">
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </header>

        {/* Content */}
        <div
          className="prose prose-lg max-w-none text-text leading-relaxed
            prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-10 prose-h2:mb-4 prose-h2:text-text
            prose-h3:text-xl prose-h3:font-semibold prose-h3:mt-8 prose-h3:mb-3
            prose-p:my-4 prose-p:leading-relaxed
            prose-a:text-primary prose-a:no-underline hover:prose-a:underline
            prose-code:text-primary prose-code:bg-gray-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:before:content-none prose-code:after:content-none
            prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:rounded-xl prose-pre:p-4
            prose-img:rounded-xl prose-img:my-8
            prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-text-muted
            prose-ul:my-4 prose-li:my-1"
          dangerouslySetInnerHTML={{ __html: html }}
        />

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-gray-100">
          <Link href="/blog" className="text-primary hover:text-primary-light transition-colors">
            ← 返回博客列表
          </Link>
        </footer>
      </article>
    </div>
  );
}
