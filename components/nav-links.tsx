'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { BookOpen, Compass, Rocket, Sparkles, type LucideIcon } from 'lucide-react';

type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  section?: string;
};

const items: NavItem[] = [
  { href: '/docs', label: '文档', icon: BookOpen },
  { href: '#features', label: '功能', icon: Sparkles, section: 'features' },
  { href: '#quickstart', label: '快速开始', icon: Rocket, section: 'quickstart' },
  { href: '#usecases', label: '使用场景', icon: Compass, section: 'usecases' },
];

const sectionIds = items.flatMap((item) => (item.section ? [item.section] : []));

function closeMobileMenu() {
  if (window.innerWidth >= 1024) return;

  const toggle = [...document.querySelectorAll<HTMLButtonElement>('#nd-nav button')].find(
    (button) => (button.getAttribute('aria-label') ?? '').toLowerCase().includes('menu'),
  );

  if (toggle?.getAttribute('aria-expanded') === 'true') toggle.click();
}

function useActiveSection() {
  const [active, setActive] = useState('');

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (sections.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      let current = '';
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= 120) current = section.id;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      ) {
        current = sections[sections.length - 1].id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return active;
}

export function NavLinks() {
  const pathname = usePathname();
  const activeSection = useActiveSection();

  return (
    <div className="flex items-center gap-0.5 max-sm:grid max-sm:gap-1">
      {items.map(({ href, label, icon: Icon, section }) => {
        const active = section ? activeSection === section : pathname.startsWith('/docs');
        const className = `inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition-colors max-sm:px-2 max-sm:py-2 ${
          active
            ? 'bg-fd-primary/10 font-medium text-fd-primary'
            : 'text-fd-muted-foreground hover:bg-fd-accent hover:text-fd-accent-foreground'
        }`;

        if (section) {
          return (
            <a key={href} href={href} className={className} onClick={closeMobileMenu}>
              <Icon className="size-4" />
              {label}
            </a>
          );
        }

        return (
          <Link key={href} href={href} className={className} onClick={closeMobileMenu}>
            <Icon className="size-4" />
            {label}
          </Link>
        );
      })}
    </div>
  );
}
