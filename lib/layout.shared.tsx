import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import Image from 'next/image';
import { appName, gitConfig, upstreamRepo } from './shared';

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
          <span className="tracking-tight">
            {appName.replace(' 中文文档', '')}
            <span className="ml-1.5 rounded border border-fd-border px-1 py-0.5 align-middle text-[10px] font-medium text-fd-muted-foreground">
              中文
            </span>
          </span>
        </span>
      ),
      url: '/',
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
    links: [
      { type: 'main', text: '文档', url: '/docs' },
      { type: 'main', text: 'CLI 参考', url: '/docs/cli' },
      { type: 'main', text: 'Python API', url: '/docs/python-api' },
      {
        type: 'main',
        text: '上游源码',
        url: upstreamRepo,
        external: true,
      },
    ],
  };
}
