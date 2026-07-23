'use client';

import { useState } from 'react';
import Link from 'next/link';

const NAV_ITEMS = [
  { href: '/', label: '首页' },
  { href: '/blog', label: '博客' },
  { href: '/notes', label: '说说' },
  { href: '/projects', label: '项目' },
  { href: '/photos', label: '照片' },
  { href: '/music', label: '音乐' },
  { href: '/guestbook', label: '留言' },
  { href: '/about', label: '关于' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav-blur">
      <div className="max-w-[1200px] mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-text font-bold text-xl hover:text-primary transition-colors">
          YourName
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex gap-6">
          {NAV_ITEMS.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className="text-text-muted hover:text-primary transition-colors text-sm"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-text p-2"
          onClick={() => setOpen(!open)}
          aria-label="菜单"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open
              ? <path d="M6 6l12 12M6 18L18 6" />
              : <path d="M3 12h18M3 6h18M3 18h18" />
            }
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-card border-t border-gray-100 px-4 py-4 flex flex-col gap-3">
          {NAV_ITEMS.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className="text-text-muted hover:text-primary transition-colors"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
