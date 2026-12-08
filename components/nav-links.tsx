'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Code2, Terminal, type LucideIcon } from 'lucide-react';

type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  isActive: (pathname: string) => boolean;
};

const items: NavItem[] = [
  {
    href: '/docs',
    label: '文档',
    icon: BookOpen,
    isActive: (pathname) =>
      pathname === '/docs' ||
      (pathname.startsWith('/docs/') &&
        !pathname.startsWith('/docs/cli') &&
        !pathname.startsWith('/docs/python-api')),
  },
  {
    href: '/docs/cli',
    label: 'CLI 参考',
    icon: Terminal,
    isActive: (pathname) => pathname.startsWith('/docs/cli'),
  },
  {
    href: '/docs/python-api',
    label: 'Python API',
    icon: Code2,
    isActive: (pathname) => pathname.startsWith('/docs/python-api'),
  },
];

export function NavLinks() {
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-0.5 max-sm:grid max-sm:gap-1">
      {items.map(({ href, label, icon: Icon, isActive }) => {
        const active = isActive(pathname);

        return (
          <Link
            key={href}
            href={href}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition-colors max-sm:px-2 max-sm:py-2 ${
              active
                ? 'bg-fd-primary/10 font-medium text-fd-primary'
                : 'text-fd-muted-foreground hover:bg-fd-accent hover:text-fd-accent-foreground'
            }`}
          >
            <Icon className="size-4" />
            {label}
          </Link>
        );
      })}
    </div>
  );
}
