import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  Brain,
  Check,
  ChevronRight,
  Code2,
  Download,
  FileText,
  Gauge,
  Layers,
  Mic,
  Network,
  Search,
  Shield,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import { CopyButton } from '@/components/copy-button';
import { upstreamRepo } from '@/lib/shared';

const installCommand = 'pip install "notebooklm-py[browser]"';

const stats = [
  { value: '11', label: 'API 命名空间' },
  { value: '9+', label: '生成产物类型' },
  { value: '50+', label: '输出语言' },
  { value: '4', label: '接入方式' },
];

const features = [
  {
    icon: Layers,
    title: '完整覆盖 NotebookLM',
    description:
      '笔记本、来源、对话、笔记、来源标签、集合与分享权限，全部可通过代码管理，包括网页端没有开放的批量操作。',
  },
  {
    icon: Sparkles,
    title: '全类型 Studio 生成',
    description:
      '音频概述、视频、幻灯片、信息图、测验、闪卡、报告、数据表与思维导图，格式、语言、长度均可精细控制。',
  },
  {
    icon: Search,
    title: 'Web 与 Drive 深度研究',
    description:
      'fast / deep 两档研究代理，自动发现并导入引用来源，把「找资料」也纳入可重复的研究流水线。',
  },
  {
    icon: Download,
    title: '批量下载与导出',
    description:
      '一条命令拉取全部产物：MP3、MP4、PDF、PPTX、PNG、CSV、JSON、Markdown，可直接接入 Anki、Obsidian 或你的仓库。',
  },
  {
    icon: Bot,
    title: '为 AI 代理而生',
    description:
      '内置 Claude Code 技能、Codex 指引与 MCP 服务器，让代理以零 token 消耗完成资料综合，并取回结构化产物。',
  },
  {
    icon: Shield,
    title: '多后端与灵活认证',
    description:
      'Web batchexchange 与 Android gRPC 双后端；浏览器登录、Cookie 导入、Master Token 与多账户配置按需选择。',
  },
];

const ways = [
  {
    icon: Code2,
    title: 'Python API',
    tag: '异步优先',
    description: '嵌入你的应用与数据管道，使用类型化客户端与命名空间调用全部能力。',
    snippet: `async with NotebookLMClient.from_storage() as client:
    nb = await client.notebooks.create("研究")
    await client.sources.add_url(nb.id, url)
    result = await client.chat.ask(nb.id, "总结要点")
    print(result.answer)`,
  },
  {
    icon: Terminal,
    title: '命令行 CLI',
    tag: '脚本友好',
    description: '适合 Shell 脚本、定时任务与 CI/CD，所有命令支持 --json 结构化输出。',
    snippet: `notebooklm login
notebooklm create "研究" --use
notebooklm source add ./paper.pdf
notebooklm generate audio --wait
notebooklm download audio ./podcast.m4a`,
  },
  {
    icon: Network,
    title: 'MCP / REST',
    tag: '代理集成',
    description: '以 MCP 工具或 HTTP 路由暴露 NotebookLM，让 Claude、Codex 与任意客户端直接调用。',
    snippet: `notebooklm mcp install claude-code
# 或启动本地 REST 服务
notebooklm-mcp --read-only
notebooklm-rest --port 8000`,
  },
];

const useCases = [
  {
    icon: Brain,
    title: '把研究外包给 NotebookLM',
    description:
      '把 30 份文档丢进笔记本，让 Gemini 完成昂贵的阅读与综合，代理只花 token 在最后润色。',
  },
  {
    icon: Mic,
    title: '播客与视频量产',
    description:
      '同一组来源，一键生成多种格式的内容：深潜播客、解释视频、幻灯片、信息图与学习卡片。',
  },
  {
    icon: FileText,
    title: '有引用的知识库问答',
    description:
      '加载产品文档、FAQ、RFC 与历史工单，用 ask --json 获得可追溯来源的答案，做客服或值班助手。',
  },
  {
    icon: Gauge,
    title: '定时简报与无人值守',
    description:
      '配合 auth refresh --quiet 与 cron / systemd，定时生成个性化音频简报并发布到播客源。',
  },
];

const docsLinks = [
  { title: '安装与认证', href: '/docs/getting-started/installation', icon: Download, desc: '六种安装路径、可选 extras 与登录方式' },
  { title: '快速开始', href: '/docs/getting-started/quickstart', icon: Zap, desc: '五分钟跑通第一条完整流水线' },
  { title: 'CLI 命令参考', href: '/docs/cli', icon: Terminal, desc: '全部命令、参数、JSON 输出与退出码' },
  { title: 'Python API', href: '/docs/python-api', icon: Code2, desc: '客户端、命名空间、数据模型与并发契约' },
  { title: 'MCP 服务器', href: '/docs/guides/mcp', icon: Network, desc: '本地 stdio、远程连接器与工具清单' },
  { title: '功能指南', href: '/docs/guides/sources', icon: BookOpen, desc: '来源、研究、生成、下载与分享实战' },
];

function GithubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.75.41-1.27.74-1.56-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.41-2.69 5.38-5.25 5.67.42.36.79 1.08.79 2.18v3.23c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden border-b border-fd-border/70">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="hero-grid absolute inset-0" />
          <div className="absolute -top-48 left-1/2 h-[560px] w-[980px] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[130px]" />
          <div className="absolute -right-40 top-40 h-[380px] w-[380px] rounded-full bg-fuchsia-500/10 blur-[110px]" />
          <div className="absolute -left-32 bottom-0 h-[340px] w-[340px] rounded-full bg-emerald-500/10 blur-[110px]" />
        </div>

        <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 py-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:py-24">
          <div className="min-w-0">
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-200">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              v0.8.7 · 与上游同步 · 社区文档
            </div>

            <h1 className="animate-fade-up delay-1 mt-6 text-3xl font-bold leading-[1.15] tracking-tight text-fd-foreground sm:text-4xl lg:text-[3rem]">
              <span className="sm:whitespace-nowrap">把 Gemini Notebook</span>
              <br />
              变成你的
              <br />
              <span className="glow-text whitespace-nowrap">自动化研究引擎</span>
            </h1>

            <p className="animate-fade-up delay-2 mt-6 max-w-xl text-base leading-relaxed text-fd-muted-foreground sm:text-lg">
              notebooklm-py 是 Google NotebookLM（现更名 Gemini Notebook）的非官方 Python API
              与命令行工具。批量导入来源、发起深度研究、生成播客与视频，并让 AI
              代理直接调用——全部用代码完成。
            </p>

            <div className="animate-fade-up delay-3 mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/docs/getting-started/installation"
                className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400"
              >
                开始使用
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/docs/cli"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-fd-border bg-fd-card/60 px-5 py-3 text-sm font-semibold text-fd-foreground backdrop-blur transition hover:border-indigo-400/40 hover:bg-fd-card"
              >
                <Terminal className="size-4" />
                浏览 CLI 参考
              </Link>
              <a
                href={upstreamRepo}
                target="_blank"
                rel="noreferrer"
                className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-3 py-3 text-sm font-medium text-fd-muted-foreground transition hover:text-fd-foreground sm:inline-flex"
              >
                <GithubMark className="size-4" />
                GitHub
              </a>
            </div>

            <div className="animate-fade-up delay-4 mt-8 flex max-w-lg items-center gap-3 rounded-xl border border-white/10 bg-[#0b0d18]/80 px-4 py-3 font-mono text-sm text-slate-300 shadow-xl backdrop-blur">
              <span className="select-none text-emerald-400">$</span>
              <code className="min-w-0 flex-1 truncate">{installCommand}</code>
              <CopyButton value={installCommand} label="复制安装命令" />
            </div>

            <p className="animate-fade-up delay-4 mt-4 text-xs text-fd-muted-foreground">
              需要 Python 3.10+ · 首次登录会自动下载 Chromium（约 170 MB）
            </p>
          </div>

          {/* Terminal preview */}
          <div className="animate-fade-up delay-2 relative mx-auto w-full min-w-0 max-w-lg lg:max-w-none">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-tr from-indigo-500/25 via-fuchsia-500/10 to-cyan-400/20 blur-2xl" />
            <div className="relative max-w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0a0c16]/95 shadow-2xl">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <span className="size-3 rounded-full bg-[#ff5f57]" />
                <span className="size-3 rounded-full bg-[#febc2e]" />
                <span className="size-3 rounded-full bg-[#28c840]" />
                <span className="ml-2 font-mono text-xs text-slate-400">notebooklm — zsh</span>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-7 text-slate-300">
                <code>
                  <span className="text-emerald-400">$</span> notebooklm login{'\n'}
                  <span className="text-slate-500">✓ Authenticated as you@gmail.com</span>
                  {'\n\n'}
                  <span className="text-emerald-400">$</span> notebooklm create{' '}
                  <span className="text-amber-300">&quot;Market Research&quot;</span> --use{'\n'}
                  <span className="text-emerald-400">$</span> notebooklm source add{' '}
                  <span className="text-cyan-300">https://example.com/report.pdf</span>
                  {'\n'}
                  <span className="text-emerald-400">$</span> notebooklm source add-research{' '}
                  <span className="text-amber-300">&quot;AI agents&quot;</span> --mode deep
                  {'\n'}
                  <span className="text-emerald-400">$</span> notebooklm generate audio{' '}
                  <span className="text-amber-300">&quot;focus on key risks&quot;</span> --wait{'\n'}
                  <span className="text-slate-500">◐ Generating… done in 42s</span>
                  {'\n\n'}
                  <span className="text-emerald-400">$</span> notebooklm download audio ./podcast.m4a
                  {'\n'}
                  <span className="text-slate-500">✓ Saved 18.4 MB → ./podcast.m4a</span>
                  {'\n'}
                  <span className="text-emerald-400">$</span>{' '}
                  <span className="inline-block h-4 w-2 translate-y-0.5 animate-blink bg-slate-300" />
                </code>
              </pre>
            </div>

            <div className="animate-floaty absolute -right-4 -top-5 hidden rounded-xl border border-white/10 bg-[#111427]/90 px-3 py-2 text-xs font-medium text-slate-200 shadow-xl backdrop-blur sm:block">
              <span className="mr-1.5 inline-block size-1.5 rounded-full bg-emerald-400" />
              Deep Research
            </div>
            <div
              className="animate-floaty absolute -bottom-6 -left-5 hidden rounded-xl border border-white/10 bg-[#111427]/90 px-3 py-2 text-xs font-medium text-slate-200 shadow-xl backdrop-blur sm:block"
              style={{ animationDelay: '-2.4s' }}
            >
              MP3 · MP4 · PDF · CSV
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Stats ---------------- */}
      <section className="border-b border-fd-border/70 bg-fd-card/30">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-8 sm:grid-cols-4">
          {stats.map((item) => (
            <div key={item.label} className="text-center sm:text-left">
              <div className="text-2xl font-bold tracking-tight text-fd-foreground sm:text-3xl">
                {item.value}
              </div>
              <div className="mt-1 text-xs text-fd-muted-foreground sm:text-sm">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- Features ---------------- */}
      <section id="features" className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
            Capabilities
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-fd-foreground sm:text-4xl">
            网页端能做的，代码里都能做
          </h2>
          <p className="mt-4 text-fd-muted-foreground">
            还有一批网页端不提供的批量能力：整类产物打包下载、测验与闪卡多格式导出、思维导图 JSON
            抽取、单页幻灯片改写。
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="card-glow rounded-2xl border border-fd-border bg-fd-card/60 p-6"
            >
              <div className="inline-flex size-10 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-300">
                <feature.icon className="size-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-fd-foreground">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- Ways to use ---------------- */}
      <section className="border-y border-fd-border/70 bg-fd-card/20">
        <div className="mx-auto w-full max-w-6xl px-6 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              Three ways in
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-fd-foreground sm:text-4xl">
              选择最适合你的接入方式
            </h2>
            <p className="mt-4 text-fd-muted-foreground">
              同一套底层能力，三种使用姿势。也可以混用：用 CLI 探索，用 Python
              固化流程，再用 MCP 交给代理。
            </p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {ways.map((way) => (
              <div
                key={way.title}
                className="card-glow flex flex-col rounded-2xl border border-fd-border bg-fd-background/70 p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex size-10 items-center justify-center rounded-xl border border-fd-border bg-fd-card text-fd-foreground">
                    <way.icon className="size-5" />
                  </div>
                  <span className="rounded-full border border-fd-border px-2.5 py-0.5 text-[11px] font-medium text-fd-muted-foreground">
                    {way.tag}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-fd-foreground">{way.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">
                  {way.description}
                </p>
                <pre className="mt-5 overflow-x-auto rounded-xl border border-white/10 bg-[#0a0c16] p-4 font-mono text-[11.5px] leading-6 text-slate-300">
                  <code>{way.snippet}</code>
                </pre>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Quick start ---------------- */}
      <section id="quickstart" className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
              Quick start
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-fd-foreground sm:text-4xl">
              五分钟，从安装到第一段播客
            </h2>
            <ol className="mt-8 space-y-5">
              {[
                { title: '安装并登录', desc: '推荐 uv tool 或 pipx 隔离安装，首次登录自动准备浏览器。' },
                { title: '创建笔记本并加入来源', desc: 'URL、PDF、YouTube、Google Drive、书籍或纯文本都可以。' },
                { title: '生成并下载', desc: '音频、视频、测验、报告……等待完成后直接保存到本地。' },
                { title: '交给代理', desc: '安装 Claude Code 技能或挂载 MCP，让自然语言驱动全流程。' },
              ].map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-indigo-400/30 bg-indigo-500/10 text-xs font-semibold text-indigo-300">
                    {index + 1}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-fd-foreground">{step.title}</div>
                    <p className="mt-0.5 text-sm text-fd-muted-foreground">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link
              href="/docs/getting-started/quickstart"
              className="group mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-400 transition hover:text-indigo-300"
            >
              阅读完整快速开始
              <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid gap-4">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a0c16] shadow-xl">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                <span className="flex items-center gap-2 font-mono text-xs text-slate-400">
                  <Terminal className="size-3.5" /> CLI
                </span>
                <CopyButton
                  value={`notebooklm login\nnotebooklm create "研究" --use\nnotebooklm source add https://example.com\nnotebooklm generate audio --wait\nnotebooklm download audio ./podcast.m4a`}
                  label="复制 CLI 示例"
                />
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-7 text-slate-300">
                <code>
                  <span className="text-emerald-400">$</span> notebooklm login{'\n'}
                  <span className="text-emerald-400">$</span> notebooklm create{' '}
                  <span className="text-amber-300">&quot;研究&quot;</span> --use{'\n'}
                  <span className="text-emerald-400">$</span> notebooklm source add{' '}
                  <span className="text-cyan-300">https://example.com</span>
                  {'\n'}
                  <span className="text-emerald-400">$</span> notebooklm generate audio --wait{'\n'}
                  <span className="text-emerald-400">$</span> notebooklm download audio ./podcast.m4a
                </code>
              </pre>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a0c16] shadow-xl">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                <span className="flex items-center gap-2 font-mono text-xs text-slate-400">
                  <Code2 className="size-3.5" /> Python
                </span>
                <CopyButton
                  value={`import asyncio\nfrom notebooklm import NotebookLMClient\n\nasync def main():\n    async with NotebookLMClient.from_storage() as client:\n        nb = await client.notebooks.create("研究")\n        await client.sources.add_url(nb.id, "https://example.com", wait=True)\n        result = await client.chat.ask(nb.id, "总结要点")\n        print(result.answer)\n\nasyncio.run(main())`}
                  label="复制 Python 示例"
                />
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-6 text-slate-300">
                <code>
                  <span className="text-fuchsia-300">import</span> asyncio{'\n'}
                  <span className="text-fuchsia-300">from</span> notebooklm{' '}
                  <span className="text-fuchsia-300">import</span> NotebookLMClient{'\n\n'}
                  <span className="text-fuchsia-300">async def</span>{' '}
                  <span className="text-cyan-300">main</span>():{'\n'}
                  {'    '}
                  <span className="text-fuchsia-300">async with</span> NotebookLMClient.from_storage(){' '}
                  <span className="text-fuchsia-300">as</span> client:{'\n'}
                  {'        '}nb = <span className="text-fuchsia-300">await</span>{' '}
                  client.notebooks.create(<span className="text-amber-300">&quot;研究&quot;</span>){'\n'}
                  {'        '}
                  <span className="text-fuchsia-300">await</span> client.sources.add_url(nb.id,{' '}
                  <span className="text-amber-300">&quot;https://example.com&quot;</span>, wait=
                  <span className="text-orange-300">True</span>){'\n'}
                  {'        '}result = <span className="text-fuchsia-300">await</span>{' '}
                  client.chat.ask(nb.id, <span className="text-amber-300">&quot;总结要点&quot;</span>)
                  {'\n'}
                  {'        '}print(result.answer){'\n\n'}
                  asyncio.run(main())
                </code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Use cases ---------------- */}
      <section id="usecases" className="scroll-mt-24 border-y border-fd-border/70 bg-fd-card/20">
        <div className="mx-auto w-full max-w-6xl px-6 py-20">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-fuchsia-400">
                Recipes
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-fd-foreground sm:text-4xl">
                别人正在用它做什么
              </h2>
              <p className="mt-4 text-fd-muted-foreground">
                NotebookLM 是一个「有据可依」的引擎：Gemini 负责昂贵的阅读与综合，你的代理负责编排与最后一步。把
                NotebookLM 当作零 token 的综合层与记忆层。
              </p>
              <Link
                href="/docs/guides/generation"
                className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-fuchsia-400 transition hover:text-fuchsia-300"
              >
                查看功能指南
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {useCases.map((useCase) => (
                <div
                  key={useCase.title}
                  className="card-glow rounded-2xl border border-fd-border bg-fd-background/70 p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <useCase.icon className="size-5 text-fuchsia-400" />
                    <h3 className="text-sm font-semibold text-fd-foreground">{useCase.title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">
                    {useCase.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Docs map ---------------- */}
      <section className="mx-auto w-full max-w-6xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Documentation
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-fd-foreground sm:text-4xl">
            完整文档
          </h2>
          <p className="mt-4 text-fd-muted-foreground">
            从安装认证到 Python API、CLI、MCP 与故障排除，对齐上游 v0.8.7。
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {docsLinks.map((doc) => (
            <Link
              key={doc.title}
              href={doc.href}
              className="card-glow group rounded-2xl border border-fd-border bg-fd-card/60 p-5"
            >
              <div className="flex items-center justify-between">
                <div className="inline-flex size-9 items-center justify-center rounded-lg border border-fd-border bg-fd-background text-fd-foreground">
                  <doc.icon className="size-4" />
                </div>
                <ArrowRight className="size-4 text-fd-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-indigo-400" />
              </div>
              <h3 className="mt-3 text-sm font-semibold text-fd-foreground">{doc.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-fd-muted-foreground">{doc.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------------- Disclaimer ---------------- */}
      <section className="mx-auto w-full max-w-6xl px-6 pb-16">
        <div className="relative overflow-hidden rounded-3xl border border-indigo-400/20 bg-gradient-to-br from-indigo-500/15 via-fd-card to-emerald-500/10 px-6 py-10 text-center sm:px-12">
          <div className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="relative">
            <h2 className="text-2xl font-bold tracking-tight text-fd-foreground sm:text-3xl">
              准备好把研究工作流自动化了吗？
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-fd-muted-foreground">
              从安装与认证开始，或者直接阅读 CLI 与 Python API 参考。
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/docs/getting-started/installation"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400"
              >
                开始使用
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/docs"
                className="inline-flex items-center gap-2 rounded-xl border border-fd-border bg-fd-background/60 px-5 py-2.5 text-sm font-semibold text-fd-foreground transition hover:bg-fd-card"
              >
                浏览文档
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-fd-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Shield className="size-3.5" /> 非官方项目，与 Google 无关
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="size-3.5" /> API 可能随时变化
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="size-3.5" /> MIT 许可
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Footer ---------------- */}
      <footer className="relative overflow-hidden border-t border-fd-border/70">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="hero-grid absolute inset-0 opacity-40" />
          <div className="absolute -bottom-36 left-1/2 h-64 w-[720px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[110px]" />
        </div>

        <div className="mx-auto w-full max-w-6xl px-6 pb-8 pt-16">
          <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-sm">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl border border-fd-border/80 bg-fd-card/70 shadow-sm">
                  <img src="/logo.png" alt="" className="size-7 rounded-lg" />
                </span>
                <span className="flex flex-col">
                  <span className="text-sm font-semibold tracking-tight text-fd-foreground">
                    notebooklm-py
                  </span>
                  <span className="text-[11px] text-fd-muted-foreground">
                    非官方 Python API 与 CLI
                  </span>
                </span>
              </div>
              <p className="mt-5 text-xs leading-relaxed text-fd-muted-foreground">
                用代码驱动 NotebookLM：导入来源、深度研究、生成播客与视频，
                并接入你的 Agent 工作流。
              </p>
              <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-fd-border/60 bg-fd-card/40 px-2.5 py-1 text-[11px] text-fd-muted-foreground">
                <span className="size-1.5 rounded-full bg-emerald-400" />
                v0.8.7 · 与上游同步
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:items-end">
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-fd-muted-foreground/70">
                链接
              </span>
              <div className="flex flex-wrap gap-2">
                <a
                  href={upstreamRepo}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-full bg-fd-foreground px-3.5 py-2 text-xs font-medium text-fd-background transition hover:opacity-90"
                >
                  <GithubMark className="size-3.5" />
                  GitHub
                  <ArrowUpRight className="size-3.5 opacity-60 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href="https://pypi.org/project/notebooklm-py/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-full border border-fd-border/70 bg-fd-card/40 px-3.5 py-2 text-xs text-fd-muted-foreground transition hover:border-fd-border hover:text-fd-foreground"
                >
                  PyPI
                </a>
                <a
                  href="https://github.com/teng-lin/notebooklm-py/issues"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-full border border-fd-border/70 bg-fd-card/40 px-3.5 py-2 text-xs text-fd-muted-foreground transition hover:border-fd-border hover:text-fd-foreground"
                >
                  问题反馈
                </a>
              </div>
              <p className="text-[11px] leading-relaxed text-fd-muted-foreground/70 sm:text-right">
                使用未公开的 Google API，请自行评估风险。
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-fd-border/60 pt-5 text-[11px] text-fd-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} notebooklm-py-cn</span>
            <span className="inline-flex items-center gap-1.5">
              <Shield className="size-3.5" /> 非官方项目，与 Google 无关
            </span>
          </div>
        </div>
      </footer>
    </main>
  );
}
