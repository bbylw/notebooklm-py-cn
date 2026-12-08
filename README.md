# notebooklm-py 中文文档

[notebooklm-py](https://github.com/teng-lin/notebooklm-py) 的社区中文文档站点，基于 **Next.js 16 + Fumadocs 16 + Tailwind CSS 4** 构建，使用 **pnpm** 管理依赖，静态导出后部署到 GitHub Pages。

- 线上站点：<https://notebooklm.ndjp.net>
- 上游项目：<https://github.com/teng-lin/notebooklm-py>
- 文档对齐版本：**notebooklm-py v0.8.7**（2026-12-03）

## 内容

- 精美落地页：能力总览、使用方式、快速开始、典型场景
- 完整中文文档：安装认证、快速开始、功能指南、CLI 参考、Python API、MCP、REST、Android 后端、配置、故障排除、安全、FAQ、更新日志
- 全文搜索、暗色/亮色主题、LLM 友好的 `llms.txt` / `llms-full.txt`

## 本地开发

```bash
pnpm install
pnpm dev
```

打开 <http://localhost:3000>。

> 若 pnpm 启用了 `minimumReleaseAge` 供应链策略导致安装失败，可临时使用
> `pnpm install --config.minimumReleaseAge=0`。

## 构建与预览

```bash
pnpm build      # 静态导出到 out/
pnpm start      # 使用 serve 预览 out/
```

## 目录结构

```text
app/                 Next.js App Router（首页、文档页、搜索、llms 路由）
components/          MDX 组件与复制按钮等
content/docs/        中文文档（MDX + meta.json）
lib/                 Fumadocs source 与站点配置
public/              logo、CNAME、.nojekyll 等静态资源
.github/workflows/   GitHub Pages 自动部署
```

## 部署

推送到 `main` 后，`.github/workflows/deploy.yml` 会自动构建并发布到 GitHub Pages。

自定义域名由 `public/CNAME`（`notebooklm.ndjp.net`）随静态产物一起发布；`public/.nojekyll` 用于避免 Jekyll 忽略 `_next` 目录。

首次启用时，请在仓库 **Settings → Pages → Build and deployment** 中把 Source 设为 **GitHub Actions**。

## 免责声明

notebooklm-py 使用 Google 未公开的 API，与 Google 无关，接口可能随时变化。本项目仅提供中文文档，内容跟随上游更新。
