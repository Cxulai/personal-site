import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '音乐',
  description: '我喜欢的音乐和歌单。',
};

export default function MusicPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-text mb-8">音乐</h1>
      <p className="text-text-muted mb-8">
        用网易云音乐外链播放器。替换下方的 <code className="bg-gray-100 px-2 py-0.5 rounded text-sm">src</code> 为自己的歌单/歌曲链接。
        获取方式：网易云音乐 → 分享 → 生成外链播放器 → 复制 iframe src。
      </p>

      <div className="max-w-2xl mx-auto space-y-8">
        {/* NetEase Cloud Music iframe embeds */}
        <div className="card">
          <h2 className="text-lg font-semibold text-text mb-4">🎵 歌单</h2>
          <iframe
            className="w-full rounded-xl"
            height="450"
            src="https://music.163.com/outchain/player?type=0&id=YOUR_PLAYLIST_ID&auto=0&height=430"
            allow="autoplay"
          />
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-text mb-4">🎤 单曲</h2>
          <iframe
            className="w-full rounded-xl"
            height="86"
            src="https://music.163.com/outchain/player?type=2&id=YOUR_SONG_ID&auto=0&height=66"
          />
        </div>

        <p className="text-text-muted text-sm text-center">
          提示：将 <code>YOUR_PLAYLIST_ID</code> 和 <code>YOUR_SONG_ID</code> 替换为实际的网易云音乐 ID。
        </p>
      </div>
    </div>
  );
}
