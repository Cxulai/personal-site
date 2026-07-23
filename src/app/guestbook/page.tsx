'use client';

import { useState, useEffect, useCallback } from 'react';
import GuestbookForm from '@/components/GuestbookForm';
import type { GuestbookEntry } from '@/lib/types';

export default function GuestbookPage() {
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchEntries = useCallback(async () => {
    try {
      const res = await fetch('/api/guestbook');
      const data = await res.json();
      if (Array.isArray(data)) setEntries(data);
    } catch {
      // silent fail
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-text mb-8">留言板</h1>

      <div className="max-w-2xl mx-auto">
        <GuestbookForm onSubmitted={fetchEntries} />

        {loading ? (
          <p className="text-text-muted text-center py-10">加载中...</p>
        ) : entries.length === 0 ? (
          <p className="text-text-muted text-center py-10">还没有留言，来做第一个吧！</p>
        ) : (
          <div className="space-y-4">
            {entries.map(entry => (
              <div key={entry.id} className="card flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm flex-shrink-0">
                  {entry.nickname.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-text text-sm">{entry.nickname}</span>
                    <time className="text-text-muted text-xs">
                      {new Date(entry.created_at).toLocaleDateString('zh-CN')}
                    </time>
                  </div>
                  <p className="text-text text-sm leading-relaxed whitespace-pre-wrap">{entry.content}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
