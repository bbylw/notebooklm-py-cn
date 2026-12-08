# notebooklm-py
<p align="left">
  <img src="https://raw.githubusercontent.com/teng-lin/notebooklm-py/main/notebooklm-py.png" alt="notebooklm-py logo" width="128">
</p>

**一个功能完整的 Google Gemini Notebook 技能与非官方 Python API。** 通过 Python、CLI 以及 Claude Code、Codex、OpenClaw 等 AI Agent，以编程方式访问 NotebookLM 的全部功能——包括 Web UI 未开放的能力。

> **说明（2026 年 7 月）：** Google 已将 **NotebookLM** 更名为 **[Gemini Notebook](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/)**。它仍是同一个独立产品（现在也可在 Gemini 应用内访问），现有链接会自动重定向，本库驱动的是同一个底层服务，无需任何改动即可继续使用。包名仍保留为 `notebooklm-py`。

[![PyPI version](https://img.shields.io/pypi/v/notebooklm-py.svg)](https://pypi.org/project/notebooklm-py/)
[![Python Version](https://img.shields.io/badge/python-3.10%20%7C%203.11%20%7C%203.12%20%7C%203.13%20%7C%203.14%20%7C%203.15-blue)](https://pypi.org/project/notebooklm-py/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Tests](https://github.com/teng-lin/notebooklm-py/actions/workflows/test.yml/badge.svg)](https://github.com/teng-lin/notebooklm-py/actions/workflows/test.yml)
<p>
  <a href="https://trendshift.io/repositories/19116" target="_blank"><img src="https://trendshift.io/api/badge/repositories/19116" alt="teng-lin%2Fnotebooklm-py | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

**源码与开发**：<https://github.com/teng-lin/notebooklm-py>

> **⚠️ 非官方库 - 使用风险自负**
>
> 本库使用 **Google 未公开的 API**，这些接口可能随时变更。
>
> - **与 Google 无关** - 这是一个社区项目
> - **API 可能失效** - Google 可以随时更改内部端点
> - **存在速率限制** - 高频使用可能被限流
>
> 最适合原型、研究和个人项目。调试技巧见 [故障排除](https://github.com/teng-lin/notebooklm-py/blob/main/docs/troubleshooting.md)。

## 你可以构建什么

🤖 **AI Agent 工具** - 将 NotebookLM 集成到 Claude Code、Codex 和其他 LLM Agent 中。项目自带根级 [NotebookLM 技能](https://github.com/teng-lin/notebooklm-py/blob/main/SKILL.md)，支持 GitHub 和 `npx skills add` 发现机制，提供本地 `notebooklm skill install` 以安装到 Claude Code 和 `.agents` 技能目录，并在 [`AGENTS.md`](https://github.com/teng-lin/notebooklm-py/blob/main/AGENTS.md) 中提供仓库级 Codex 指南。

📚 **研究自动化** - 批量导入来源（URL、PDF、YouTube、Google Drive），运行 Web/Drive 研究查询并自动导入，以编程方式提取洞察。构建可重复的研究流水线。

🎙️ **内容生成** - 生成 Audio Overview（播客）、视频、幻灯片、测验、闪卡、信息图、数据表格、思维导图和研习指南。完全控制格式、风格和输出。

📥 **下载与导出** - 将所有生成的产物下载到本地（MP3、MP4、PDF、PNG、CSV、JSON、Markdown）。导出到 Google Docs/Sheets。**提供 Web UI 不具备的功能**：批量下载、多种格式的测验/闪卡导出、思维导图 JSON 提取。

## 使用场景与实战配方

NotebookLM 是一个 **有依据（grounded）** 的引擎：Gemini 完成繁重的阅读工作，并基于 *你的* 来源给出带引用的回答。最佳模式是让它承担昂贵的分析，由你的 Agent（Claude Code、Codex 等）负责编排和最后一公里——把 NotebookLM 当作 **由 Agent 循环驱动的零 token 合成与记忆层**，并批量导出结构化产物，且格式更丰富、更可脚本化。以下配方按人们把 NotebookLM *当作什么* 来分组：

**少花 token** —— 让 NotebookLM 承担昂贵的思考：

- **🪙 零 token 研究卸载** —— 把 30 份文档扔进一个笔记本，让 Gemini 做繁重分析，你的 Agent 只把 token 花在最终润色上。Agent 只负责编排（`create` → `source add` → `ask`）；推理在服务端完成。*实战案例：[让 Claude Code 不再把 token 烧在 NotebookLM 上的四套工作流指南](https://x.com/hooeem/status/2042293751805329445)。*
- **🧠 知识蒸馏 → 永久技能** —— 运行[深度研究](https://github.com/teng-lin/notebooklm-py/blob/main/docs/cli-reference.md#source-add-research)（`source add-research "your topic" --mode deep`）或加载文档语料，让 NotebookLM 的 Gemini 压缩内容，再把结果固化进 Agent 启动时加载的 `SKILL.md` —— **构建一次，复用时零运行时 token 或网络调用**，可纳入 git 版本管理，且不受 UI 变动影响。无需手工筛选来源，就能得到一个打包好的领域专家。（把原始文档直接塞进技能会扁平化层级；先用 NotebookLM 蒸馏才是关键。）
- **✅ 自我验证的技能** —— 让 NotebookLM 生成 *评测集* —— 直接基于你的来源出测验题 —— 用真实标准来给 Agent 技能打分，而不是用你自己可能有偏见的测试题。构建技能，运行 NotebookLM 生成的评测，迭代到通过。*实战案例：[一个技能首轮得分 4/10，经过一轮迭代后在 NotebookLM 生成测验的评分下达到 10/10](https://x.com/nurijanian/status/2037136490157986277)。*

**为 Agent 提供记忆** —— 持久、有依据的回忆：

- **💾 跨会话持久记忆** —— 维护一个 "Master Brain" 笔记本；收尾步骤把每次会话的决策和修复作为笔记追加进去（`note create` / `ask --save-as-note`），并在 `CLAUDE.md` 中写一行，在下次会话开始时查询（`ask`）。存储和回忆都运行在 Google 的基础设施上。
- **🧩 编码 Agent 的有依据记忆** —— 通过 [MCP 服务器](https://github.com/teng-lin/notebooklm-py/blob/main/docs/mcp-guide.md)（或直接 `ask`）暴露一个包含内部文档/RFC/架构的笔记本，让 Agent 基于 *你的* 代码给出带引用的回答，而不是听起来合理的猜测——这是自建向量数据库和嵌入流水线的零基础设施替代方案。*实战案例：[把一个笔记本变成编码 Agent 写代码前会查阅的、有来源依据的 "项目大脑"](https://medium.com/@pradeep00271/every-software-project-needs-a-project-brain-5cbc33917160)。*
- **🪞 查询自己的笔记 / 日记** —— 加载多年的每日笔记、会议记录或日记，`ask` 获取 *跨越个人历史* 的 **带引用** 回答——发现关键词搜索无法呈现的长期模式（例如，从 282 篇每日笔记中合成周报，每条论断都链接回其来源条目）。*实战案例：[把一年的每日笔记当作带引用的知识库来对话](https://artemxtech.substack.com/p/notebooklm-has-a-knowledge-graph)。*

**把来源变成答案与产物** —— 带引用的回答、生成的媒体和导出：

- **📞 有依据的知识库 / 故障排查神谕（RAG）** —— 加载产品文档、FAQ、RFC 和过往工单，然后 `ask --json` 获取 **有来源依据、带引用** 的回答，用于支持、值班或内部问答。或者让 Agent 指向一个快速演进的工具的完整文档——超过 Agent 上下文能容纳的量——作为 **故障排查神谕**，一旦遇到错误就立即查询。*实战案例：[OpenClaw 驱动本库抓取 `docs.openclaw.ai` 全部 524 个页面，去重重复翻译，并审计到 269 个干净来源（缺失/多余/重复 = 0）](https://x.com/onenewbite/status/2024819940327379286)。*
- **🔁 多格式内容再利用** —— 一套来源，多种格式：`generate audio`（播客）、`generate video`、`generate slide-deck`，再加上 `generate report` 博客草稿、`generate quiz` 和 `generate flashcards`——让一个笔记本覆盖多个渠道。
- **📤 批量、可脚本化的导出** —— 把思维导图导出为 JSON，测验/闪卡导出为 JSON/Markdown/HTML，数据表格导出为 CSV，报告导出为 Markdown——**批量导出到本地文件，直接进入 Anki、你的思维导图工具或代码仓库**（`download <type>` / `download <type> --all`）。这是本库 "把数据 *取出来*" 的编程接口，而不只是 "把来源放进去"。
- **🕸️ Obsidian / 知识图谱同步** —— 在 vault 根目录运行 CLI，让下载的产物（报告、思维导图 JSON、转录稿）作为文件落入你的知识图谱；基于本库构建的社区技能甚至能把 NotebookLM 的引用标记解析成 Obsidian `[[wikilinks]]`。再配上一个播客概览，就得到你笔记的音频摘要。*实战案例：["Claude Code + NotebookLM + Obsidian = 神级组合"](https://www.youtube.com/watch?v=kU3qYQ7ACMA)。*

**无人值守、规模化或移动使用** —— 定时、无头与远程：

- **🚨 事故 Runbook 生成器** —— 收到告警时，为相关文档创建笔记本，提出有针对性的诊断问题，并生成简报文档报告（`generate report --format briefing-doc --wait`，然后 `download report`）作为自动化 Runbook。
- **📚 课程 / 学习材料构建器** —— 抓取教学大纲或开发者路线图，为每个主题创建一个笔记本（刻意控制节奏以避开速率限制），并为每个笔记本批量生成播客、测验和闪卡。
- **📰 定时音频简报** —— 将 `auth refresh --quiet`（cron/launchd/systemd）与 `generate audio` 搭配，按计划把最新的个性化简报发布到播客源。
- **📱 在手机上使用 NotebookLM，由 Agent 驱动** —— 在 Cloudflare/Tailscale 隧道后面自托管[远程 MCP 连接器](https://github.com/teng-lin/notebooklm-py/blob/main/docs/mcp-guide.md#remote-deployment-docker--a-tunnel)，并在 **Web 端** 添加为自定义连接器（claude.ai Connectors，或开启开发者模式的 ChatGPT）。然后就能在 **claude.ai 移动应用** 中随时驱动完整工具集——深度研究、来源导入、Studio 生成、带引用问答——并与其他 MCP 工具串联，而不必在多个应用间来回切换（ChatGPT 的 MCP 连接器仅支持 Web）。

这些配方组合的是普通的库原语——见 [CLI 参考](https://github.com/teng-lin/notebooklm-py/blob/main/docs/cli-reference.md)和 [Python API](https://github.com/teng-lin/notebooklm-py/blob/main/docs/python-api.md)。Agent 侧的粘合逻辑（技能、调度、vault 布局）属于你自己的配置，不在本包内。每个笔记本的来源数量取决于你的 Google 账户层级——如果触达上限，可以拆分到多个笔记本。

**第一次来？** 从一篇演练开始：[Claude Code + NotebookLM = 作弊码（视频）](https://www.youtube.com/watch?v=usTeU4Uh0iM) · [5 个演示 + 50 个用例，含提示词](https://aiblewmymind.substack.com/p/notebooklm-claude-code-use-cases)。

## 使用方式

| 方式 | 最适合 |
|--------|----------|
| **Python API** | 应用集成、异步工作流、自定义流水线 |
| **CLI** | Shell 脚本、快速任务、CI/CD 自动化 |
| **MCP 服务器** | Claude Desktop/Code、Codex 等——本地通过 stdio，或作为自托管远程连接器（位于 Cloudflare/Tailscale 隧道之后），可从 claude.ai 和 ChatGPT 访问，包括移动端。 |
| **REST 服务器** | 通过受保护的 HTTP 路由进行本地自动化，无需每次调用都启动 CLI 进程 |
| **Agent 集成** | Claude Code、Codex、LLM Agent、自然语言自动化 |

REST 和 MCP 服务器在任一后端上都支持通过 `--profiles` 使用多个 profile
（见 [MCP 指南](https://github.com/teng-lin/notebooklm-py/blob/main/docs/mcp-guide.md)）。URL 导入可以选择用 `source add --fallback-fetch`
恢复失败的网页；请安装 `impersonate` 和
`markdown` extras，并参阅 [CLI 参考](https://github.com/teng-lin/notebooklm-py/blob/main/docs/cli-reference.md#opt-in-url-recovery)。

### API 后端

默认后端是成熟的 Web（`batchexecute`）传输。本版本还提供了一个可选的 Android 后端，使用 NotebookLM 的移动端
gRPC 服务和 bearer 认证。CLI 可通过
`--backend android`（或 `NOTEBOOKLM_BACKEND=android`）选择，Python API 则通过
`NotebookLMClient.from_storage(backend="android")` / `NotebookLMClient(...,
backend="android")` 选择。

Android 运行时需要显式安装；它有意不包含在
`all` extra 中：

```bash
pip install "notebooklm-py[android,browser]"
notebooklm login --master-token --account you@example.com
notebooklm --backend android list --json
```

Android 会从选定的 profile 读取 `master_token.json`，并按需签发
短期移动端 bearer token，因此类型化命名空间调用不依赖浏览器 Cookie 会话、Web 构建标签或 Web RPC ID。全部
十一个公共命名空间都可用，无需回退到 Web
传输。由于长期 master token 是权限很高的全账户凭据，请使用专用账户并妥善保护该 profile。设置和协议细节见
[Android 后端指南](https://github.com/teng-lin/notebooklm-py/blob/main/docs/android/README.md)。

## 功能

### 完整的 NotebookLM 覆盖

| 类别 | 能力 |
|----------|--------------|
| **笔记本** | 创建、复制（包括来源和 Studio 产物）、列出、重命名、删除 |
| **来源** | URL、YouTube、文件（PDF、文本、Markdown、Word、EPUB、音频、视频、图片）、Google Drive、粘贴文本；刷新、获取指南/全文 |
| **对话** | 提问、对话历史、自定义角色、建议的起始提示词 |
| **笔记** | 创建、列出、重命名、删除、保存对话回答、保存对话历史 |
| **来源标签** | AI 生成或手动主题标签；添加/移除来源成员；按标签筛选来源 |
| **研究** | Web 和 Drive 研究 Agent（fast/deep 模式），支持自动导入 |
| **分享** | 公开/私有链接、用户权限（查看者/编辑者）、查看级别控制 |

### 内容生成（全部产物类型）

| 类型 | 选项 | 下载格式 |
|------|---------|-----------------|
| **Audio Overview** | 4 种格式（deep-dive、brief、critique、debate）、3 种长度、50+ 种语言 | MP3 |
| **Video Overview** | 4 种格式（explainer、brief、cinematic、short）、8 种视觉风格（+ auto/custom），以及专用的 `cinematic-video` CLI 别名 | MP4 |
| **幻灯片** | 详细或演讲者格式、可调长度；单页幻灯片修改 | PDF、PPTX |
| **信息图** | 3 种方向、3 种细节级别 | PNG |
| **测验** | 可配置数量和难度 | JSON、Markdown、HTML |
| **闪卡** | 可配置数量和难度 | JSON、Markdown、HTML |
| **报告** | 简报文档、研习指南、博客文章或自定义提示词 | Markdown |
| **数据表格** | 通过自然语言自定义结构 | CSV |
| **思维导图** | 层级节点树——**两种类型**：基于笔记的 JSON，或更新的交互式 Studio 地图（`--kind` / `MindMapKind`） | JSON |

### Web UI 之外

这些编程、批量和本地文件能力通过 API/CLI 很容易实现——其中一些格式更丰富，或规模远超在 Web 应用中逐项点击：

- **批量下载** - 一次下载某一类型的全部产物
- **测验/闪卡导出** - 获取结构化 JSON、Markdown 或 HTML 文件
- **思维导图数据提取** - 导出层级 JSON，供可视化工具使用
- **数据表格 CSV 导出** - 将结构化表格下载为电子表格
- **幻灯片导出为 PPTX 或 PDF** - 下载可编辑的 PowerPoint 或 PDF 文件
- **幻灯片修改** - 使用自然语言提示词修改单页幻灯片
- **报告模板自定义** - 在内置格式模板后追加额外指令
- **保存对话历史到笔记** - 将整段问答对话（而非单个回答）持久化为笔记本笔记
- **来源全文访问** - 获取任意来源的索引文本内容
- **编程式分享** - 无需 UI 即可管理权限

## 安装

完整安装指南——六类用户（Agent、终端用户、库、无头、贡献者、高级用户）、可选 extras 矩阵、平台说明——见 **[docs/installation.md](https://github.com/teng-lin/notebooklm-py/blob/main/docs/installation.md)**。

**最快开始**（CLI 用户和 AI Agent）——用 `uv tool`（推荐）或 `pipx` 安装 CLI：

```bash
uv tool install "notebooklm-py[browser]"   # 或：pipx install "notebooklm-py[browser]"
notebooklm login                           # 首次运行会自动下载 Chromium（约 170 MB），然后进行 Google 登录
notebooklm auth check --test --json        # 验证：应看到 "status": "ok"
```

**为什么用 `uv tool` / `pipx`？** 它们把 CLI 安装到独立隔离的环境中，并将 `notebooklm` 放到你的 `PATH` 上——不会与其他工具产生依赖冲突，升级（`uv tool upgrade notebooklm-py`）或卸载只需一行命令；更重要的是，它们适用于现代 macOS（Homebrew Python）和 Debian/Ubuntu，在这些系统上全局 `pip install` 会被 `error: externally-managed-environment` 阻止（[PEP 668](https://peps.python.org/pep-0668/)）。还没安装 `uv`？运行 `curl -LsSf https://astral.sh/uv/install.sh | sh`（或 `brew install uv` / `winget install astral-sh.uv`）。

**更喜欢普通 `pip`？** 在**虚拟环境内**同样可用（在 Windows 上也可直接使用，因为 Windows 的 Python 不受外部管理限制）：

```bash
python3 -m venv .venv && source .venv/bin/activate   # Windows：.venv\Scripts\activate
pip install "notebooklm-py[browser]"
```

**作为库使用**（嵌入你的应用——无需 Playwright，无需 Chromium）：

```bash
uv add notebooklm-py                    # 或在虚拟环境内：pip install notebooklm-py
```

如果 `playwright install chromium` 在 Linux 上因 `TypeError: onExit is not a function` 失败，请参阅 [Linux 解决方案](https://github.com/teng-lin/notebooklm-py/blob/main/docs/troubleshooting.md#linux)。**贡献者：** 见 [CONTRIBUTING.md](https://github.com/teng-lin/notebooklm-py/blob/main/CONTRIBUTING.md)。


### 认证与访问

为本地开发、无头服务器和多租户场景提供灵活的认证：

- **三种获取 Cookie 的方式** - 交互式 Playwright 登录（默认）、从已登录的浏览器导入（`login --browser-cookies chrome`，无需 Playwright），或长期 **master token**。
- **Master-token 认证** - 按需签发全新的 Web Cookie，无需每次会话都打开浏览器（`login --master-token --account you@example.com`），因此能在无人值守时自动修复过期会话——这是服务器、CI 和远程 MCP 连接器（claude.ai / ChatGPT）的认证模型。
- **多账户 profile** - 在多个 Google 账户间切换，无需重新认证。

### Agent 配置

**方式 1 —— CLI 安装**：

```bash
notebooklm skill install
```

将技能安装到 `~/.claude/skills/notebooklm` 和 `~/.agents/skills/notebooklm`。

**方式 2 —— `npx` 安装**（通过开放的技能生态）：

```bash
npx skills add teng-lin/notebooklm-py
```

直接从 GitHub 获取规范的 [SKILL.md](https://github.com/teng-lin/notebooklm-py/blob/main/SKILL.md)。

## 快速开始

<p align="center">
  <a href="https://asciinema.org/a/767284" target="_blank"><img src="https://raw.githubusercontent.com/teng-lin/notebooklm-py/main/docs/demo.png" alt="NotebookLM Session Demo" width="600" /></a>
  <br>
  <em>16 分钟的会话压缩到 30 秒</em>
</p>

### CLI

```bash
# 1. 认证（打开浏览器）
notebooklm login
# 或使用 Microsoft Edge（适用于要求 Edge SSO 的组织）
# notebooklm login --browser msedge
# 或复用已登录浏览器会话中的 Cookie
# notebooklm login --browser-cookies chrome
# notebooklm login --browser-cookies 'chrome::Profile 1'  # 一个 Chromium profile
# （与 --profile 组合可填充指定 profile；
#  当登录了多个 Google 账户时，可在 auth inspect 后使用
#  --account / --all-accounts）

# 2. 创建笔记本并添加来源
notebooklm create "My Research"
notebooklm use <notebook_id>
notebooklm source add "https://en.wikipedia.org/wiki/Artificial_intelligence"
notebooklm source add "./paper.pdf"

# 3. 与来源对话
notebooklm ask "What are the key themes?"
notebooklm ask --prompt-file ./long_question.txt  # 从文件读取问题

# 4. 生成内容（长提示词请使用 --prompt-file）
notebooklm generate audio "make it engaging" --wait
notebooklm generate video --style whiteboard --wait
notebooklm generate cinematic-video "documentary-style summary" --wait
notebooklm generate quiz --difficulty hard
notebooklm generate flashcards --quantity more
notebooklm generate slide-deck
notebooklm generate infographic --orientation portrait
notebooklm generate mind-map                       # 交互式 Studio 地图（默认）；--kind note-backed 生成 JSON 树
notebooklm generate data-table "compare key concepts"

# 5. 下载产物
notebooklm download audio ./podcast.m4a
notebooklm download video ./overview.mp4
notebooklm download cinematic-video ./documentary.mp4
notebooklm download quiz --format markdown ./quiz.md
notebooklm download flashcards --format json ./cards.json
notebooklm download slide-deck ./slides.pdf
notebooklm download infographic ./infographic.png
notebooklm download mind-map ./mindmap.json
notebooklm download data-table ./data.csv
```

其他有用的 CLI 命令：

```bash
notebooklm auth check --test         # 诊断认证/Cookie 问题
notebooklm auth refresh --quiet      # 一次性 Cookie 保活（用于 cron / launchd / systemd）
notebooklm auth refresh --browser-cookies chrome  # 重新提取并修复账户路由
notebooklm auth inspect --browser 'chrome::Profile 1'  # 预览一个 Chromium profile
notebooklm agent show codex          # 打印内置的 Codex 指令
notebooklm agent show claude         # 打印内置的 Claude Code 技能模板
notebooklm language list             # 列出支持的输出语言
notebooklm metadata --json           # 导出笔记本元数据和来源
notebooklm usage                     # 显示实时计算用量和重置时间
notebooklm usage --json              # 导出完整用量快照，包括分类
notebooklm share status              # 查看分享状态
notebooklm source add-research "AI" --import-all  # Web 研究 + 导入找到的来源
notebooklm skill status              # 检查本地 Agent 技能安装情况
notebooklm profile list              # 列出所有 Google 账户 profile
notebooklm profile switch work       # 切换当前账户 profile
```

当文本太长、超出 shell 命令行限制时，可对 `ask`、基于提示词的 `generate` 命令和 `source add-research` 使用 `--prompt-file PATH`。它会从文件读取提示词/查询文本，这与 `source add ./file.pdf` 不同，后者仍会把该文件作为 NotebookLM 来源上传。

### Python API

```python
import asyncio
from notebooklm import NotebookLMClient, MindMapKind


async def main():
    async with NotebookLMClient.from_storage() as client:
        # 创建笔记本并添加来源
        nb = await client.notebooks.create("Research")
        await client.sources.add_url(nb.id, "https://example.com", wait=True)

        # 与来源对话
        result = await client.chat.ask(nb.id, "Summarize this")
        print(result.answer)

        # 生成内容（播客、视频、测验等）
        status = await client.artifacts.generate_audio(nb.id, instructions="make it fun")
        await client.artifacts.wait_for_completion(nb.id, status.task_id)
        await client.artifacts.download_audio(nb.id, "podcast.m4a")

        # 生成测验并下载为 JSON
        status = await client.artifacts.generate_quiz(nb.id)
        await client.artifacts.wait_for_completion(nb.id, status.task_id)
        await client.artifacts.download_quiz(nb.id, "quiz.json", output_format="json")

        # 通过统一的 client.mind_maps API 生成思维导图（issue #1256）——
        # 两种类型：更新的 MindMapKind.INTERACTIVE Studio 地图（如所示；默认
        # 轮询至完成）或 MindMapKind.NOTE_BACKED JSON。两者都通过以下方式导出：
        mm = await client.mind_maps.generate(nb.id, kind=MindMapKind.INTERACTIVE)
        await client.artifacts.download_mind_map(nb.id, "mindmap.json", mm.id)


asyncio.run(main())
```

## 文档

- **[安装](https://github.com/teng-lin/notebooklm-py/blob/main/docs/installation.md)** - 环境、extras、登录和部署设置
- **[Android 后端](https://github.com/teng-lin/notebooklm-py/blob/main/docs/android/README.md)** - 移动端 gRPC 设置、凭据和协议说明
- **[CLI 参考](https://github.com/teng-lin/notebooklm-py/blob/main/docs/cli-reference.md)** - 完整命令文档
- **[Python API](https://github.com/teng-lin/notebooklm-py/blob/main/docs/python-api.md)** - 完整 API 参考
- **[MCP 指南](https://github.com/teng-lin/notebooklm-py/blob/main/docs/mcp-guide.md)** - MCP 服务器设置、传输方式和工具参考
- **[REST API 服务器](https://github.com/teng-lin/notebooklm-py/blob/main/docs/installation.md#rest-api-server)** - 实验性 localhost FastAPI 服务器
- **[配置](https://github.com/teng-lin/notebooklm-py/blob/main/docs/configuration.md)** - 存储与设置
- **[配额与层级限制](https://github.com/teng-lin/notebooklm-py/blob/main/docs/quota-limits.md)** - 各层级的笔记本/来源/Studio 限制，以及它们如何映射到 `AccountLimits.tier`
- **[发布指南](https://github.com/teng-lin/notebooklm-py/blob/main/docs/releasing.md)** - 发布检查清单和打包验证
- **[故障排除](https://github.com/teng-lin/notebooklm-py/blob/main/docs/troubleshooting.md)** - 常见问题与解决方案
- **[凭据安全](https://github.com/teng-lin/notebooklm-py/blob/main/docs/security.md)** - 密钥处理与信任边界
- **[API 稳定性](https://github.com/teng-lin/notebooklm-py/blob/main/docs/stability.md)** - 版本策略与稳定性保证
- **[升级到 v0.8.0](https://github.com/teng-lin/notebooklm-py/blob/main/docs/upgrading-to-0.8.0.md)** - 针对 v0.8.0 错误与返回契约的破坏性变更迁移指南

### 贡献者

- **[架构](https://github.com/teng-lin/notebooklm-py/blob/main/docs/architecture.md)** - 架构概览与设计原则
- **[开发指南](https://github.com/teng-lin/notebooklm-py/blob/main/docs/development.md)** - 架构、测试与发布
- **[RPC 开发](https://github.com/teng-lin/notebooklm-py/blob/main/docs/rpc-development.md)** - 协议抓取与调试
- **[RPC 参考](https://github.com/teng-lin/notebooklm-py/blob/main/docs/rpc-reference.md)** - 载荷结构
- **[更新日志](https://github.com/teng-lin/notebooklm-py/blob/main/CHANGELOG.md)** - 版本历史与发布说明
- **[安全](https://github.com/teng-lin/notebooklm-py/blob/main/SECURITY.md)** - 安全策略与凭据处理

## 许可证

MIT 许可证。详情见 [LICENSE](https://github.com/teng-lin/notebooklm-py/blob/main/LICENSE)。
