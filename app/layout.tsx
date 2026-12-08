import type { Metadata } from 'next';
import { BrandTopHandler } from '@/components/brand-top-handler';
import { Provider } from '@/components/provider';
import { appName, siteUrl } from '@/lib/shared';
import './global.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${appName} | notebooklm-py 使用指南`,
    template: `%s | ${appName}`,
  },
  description:
    'notebooklm-py 文档：用 Python、CLI、MCP 与 REST 全面调用 Google NotebookLM（Gemini Notebook），自动化研究工作流、生成播客/视频/幻灯片，并集成到 AI 代理。',
  keywords: [
    'NotebookLM',
    'Gemini Notebook',
    'notebooklm-py',
    'Python API',
    'CLI',
    'MCP',
    '文档',
  ],
  authors: [{ name: 'notebooklm-py-cn' }],
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: siteUrl,
    siteName: appName,
    title: `${appName} | notebooklm-py 使用指南`,
    description:
      '用 Python、CLI、MCP 与 REST 全面调用 Google NotebookLM（Gemini Notebook）的完整文档。',
    images: ['/logo.png'],
  },
  twitter: {
    card: 'summary',
    title: `${appName} | notebooklm-py 使用指南`,
    description: 'Google NotebookLM 非官方 Python API 的完整文档。',
    images: ['/logo.png'],
  },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col antialiased">
        <BrandTopHandler />
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
