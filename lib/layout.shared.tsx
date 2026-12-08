import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import Image from 'next/image';
import { appName, gitConfig } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="flex items-center gap-2.5 font-semibold">
          <Image
            src="/logo.png"
            alt="notebooklm-py"
            width={28}
            height={28}
            className="rounded-lg ring-1 ring-fd-border"
          />
          <span className="tracking-tight">{appName}</span>
        </span>
      ),
      url: '/',
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
    links: [
      { type: 'main', text: '文档', url: '/docs', active: 'url' },
      { type: 'main', text: 'CLI 参考', url: '/docs/cli', active: 'nested-url' },
      { type: 'main', text: 'Python API', url: '/docs/python-api', active: 'nested-url' },
    ],
  };
}
