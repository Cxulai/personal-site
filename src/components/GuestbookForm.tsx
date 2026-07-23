'use client';

import { useState, FormEvent } from 'react';

export default function GuestbookForm({ onSubmitted }: { onSubmitted: () => void }) {
  const [nickname, setNickname] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!nickname.trim() || !content.trim()) {
      setError('请填写昵称和内容');
      return;
    }
    setSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/guestbook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nickname: nickname.trim(), content: content.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? '提交失败');
        return;
      }
      setNickname('');
      setContent('');
      onSubmitted();
    } catch {
      setError('网络错误，请稍后再试');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card mb-8">
      <h2 className="text-lg font-semibold text-text mb-4">留下你的足迹</h2>

      <div className="mb-4">
        <input
          type="text"
          value={nickname}
          onChange={e => setNickname(e.target.value)}
          placeholder="你的昵称"
          maxLength={50}
          className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors text-text bg-bg"
        />
      </div>

      <div className="mb-4">
        <textarea
          value={content}
          onChange={e => setContent(e.target.value)}
          placeholder="说点什么吧..."
          maxLength={1000}
          rows={3}
          className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors text-text bg-bg resize-none"
        />
        <p className="text-text-muted text-xs mt-1 text-right">{content.length}/1000</p>
      </div>

      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="bg-primary text-white px-6 py-2 rounded-xl font-medium hover:bg-primary-light transition-colors disabled:opacity-50"
      >
        {submitting ? '提交中...' : '留言'}
      </button>
    </form>
  );
}
