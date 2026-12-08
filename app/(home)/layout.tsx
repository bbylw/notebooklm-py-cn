import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { NavLinks } from '@/components/nav-links';
import { baseOptions } from '@/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <HomeLayout {...baseOptions()} links={[{ type: 'custom', children: <NavLinks /> }]}>
      {children}
    </HomeLayout>
  );
}
