import Link from 'next/link';

interface HomeSectionProps {
  title: string;
  moreHref?: string;
  moreLabel?: string;
  children: React.ReactNode;
}

export default function HomeSection({ title, moreHref, moreLabel, children }: HomeSectionProps) {
  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-text">{title}</h2>
        {moreHref && (
          <Link href={moreHref} className="text-primary hover:text-primary-light text-sm transition-colors">
            {moreLabel ?? '查看更多'} →
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
