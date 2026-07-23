'use client';

import { useRouter, useSearchParams } from 'next/navigation';

export default function BlogFilter({ tags, activeTag }: { tags: string[]; activeTag: string | null }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function setTag(tag: string | null) {
    const params = new URLSearchParams(searchParams);
    if (tag) {
      params.set('tag', tag);
    } else {
      params.delete('tag');
    }
    router.push(`/blog?${params.toString()}`);
  }

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      <button
        onClick={() => setTag(null)}
        className={`px-3 py-1 rounded-full text-sm transition-colors ${
          !activeTag ? 'bg-primary text-white' : 'bg-gray-100 text-text-muted hover:bg-gray-200'
        }`}
      >
        全部
      </button>
      {tags.map(tag => (
        <button
          key={tag}
          onClick={() => setTag(tag)}
          className={`px-3 py-1 rounded-full text-sm transition-colors ${
            activeTag === tag ? 'bg-primary text-white' : 'bg-gray-100 text-text-muted hover:bg-gray-200'
          }`}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
