import Link from 'next/link';
import type { About } from '@/lib/types';

interface BannerProps {
  about: About;
  latestNote?: string;
}

export default function Banner({ about, latestNote }: BannerProps) {
  return (
    <section className="relative overflow-hidden rounded-3xl mb-12" style={{
      background: 'linear-gradient(135deg, #FF6B35 0%, #FF8C5A 30%, #FFB088 70%, #FFFAF5 100%)',
    }}>
      {/* Texture overlay */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative px-8 py-16 md:py-24 flex flex-col md:flex-row items-center gap-8 max-w-[1200px] mx-auto">
        {/* Avatar */}
        <div className="w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border-4 border-white/80 shadow-lg flex-shrink-0">
          <img src={about.avatar} alt={about.name} className="w-full h-full object-cover" />
        </div>

        {/* Text */}
        <div className="text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-2 drop-shadow-sm">
            {about.name}
          </h1>
          <p className="text-white/90 text-lg md:text-xl mb-4 italic">
            &ldquo;{about.signature}&rdquo;
          </p>
          {latestNote && (
            <p className="text-white/70 text-sm mt-2">
              最新动态：{latestNote}
            </p>
          )}
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="w-full h-12">
          <path d="M0 60 L1200 60 L1200 0 Q600 40 0 0 Z" fill="#FFFAF5" />
        </svg>
      </div>
    </section>
  );
}
