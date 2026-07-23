import type { Metadata } from 'next';
import { getAbout } from '@/lib/markdown';
import { markdownToHtml } from '@/lib/markdown';

export const metadata: Metadata = {
  title: '关于我',
  description: '了解更多关于我的信息。',
};

export default async function AboutPage() {
  const about = getAbout();
  const bioHtml = await markdownToHtml(about.bio);

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        {/* Avatar + Name */}
        <div className="text-center mb-10">
          <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-4 border-4 border-primary/20">
            <img src={about.avatar} alt={about.name} className="w-full h-full object-cover" />
          </div>
          <h1 className="text-3xl font-bold text-text">{about.name}</h1>
          <p className="text-text-muted text-lg mt-2 italic">&quot;{about.signature}&quot;</p>
        </div>

        {/* Bio */}
        <div
          className="prose prose-lg max-w-none mb-10 text-text leading-relaxed
            prose-a:text-primary prose-a:no-underline hover:prose-a:underline
            prose-strong:text-text prose-code:text-primary prose-code:bg-gray-100 prose-code:px-1 prose-code:rounded"
          dangerouslySetInnerHTML={{ __html: bioHtml }}
        />

        {/* Skills */}
        <div className="mb-10">
          <h2 className="text-xl font-bold text-text mb-4">技能</h2>
          <div className="flex flex-wrap gap-2">
            {about.skills.map(skill => (
              <span key={skill} className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Social */}
        <div>
          <h2 className="text-xl font-bold text-text mb-4">联系方式</h2>
          <div className="flex gap-4">
            {Object.entries(about.social).map(([platform, url]) => (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-card card rounded-full text-sm text-text-muted hover:text-primary transition-colors"
              >
                {platform.charAt(0).toUpperCase() + platform.slice(1)}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
