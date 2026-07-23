import Link from 'next/link';

interface CardProps {
  title?: string;
  date?: string;
  excerpt?: string;
  cover?: string;
  tags?: string[];
  href?: string;
  children?: React.ReactNode;
  variant?: 'post' | 'note' | 'project';
}

export default function Card({ title, date, excerpt, cover, tags, href, children, variant = 'post' }: CardProps) {
  const content = (
    <div className="card h-full flex flex-col">
      {cover && variant === 'post' && (
        <div className="-mx-6 -mt-6 mb-4 rounded-t-2xl overflow-hidden">
          <img src={cover} alt={title ?? ''} className="w-full h-48 object-cover" />
        </div>
      )}
      <div className="flex-1">
        {variant === 'note' ? (
          <p className="text-text text-sm leading-relaxed line-clamp-4">{children}</p>
        ) : (
          <>
            {title && <h3 className="text-lg font-semibold text-text mb-2">{title}</h3>}
            {excerpt && <p className="text-text-muted text-sm leading-relaxed line-clamp-3">{excerpt}</p>}
            {children}
          </>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between">
        {date && <time className="text-text-muted text-xs">{date}</time>}
        {tags && tags.length > 0 && (
          <div className="flex gap-1 flex-wrap">
            {tags.map(tag => (
              <span key={tag} className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  if (href) {
    return <Link href={href} className="block h-full">{content}</Link>;
  }
  return content;
}
