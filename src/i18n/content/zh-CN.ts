import type { CoreContent } from "./schema";

export const zhCNContent = {
  chrome: {
    status: "translated",
    sourceHash: "bda0fd8a846d006539eab9c685b3be1e51df3f019c837c06e79900eb774faa57",
    content: {
      skipLinkLabel: "跳到主要内容",
      breadcrumbAriaLabel: "面包屑",
    },
  },
  home: {
    status: "translated",
    sourceHash: "e2279b6796aa89482c1647feb177c292cdc0a1ae3e224cf3851f5a4aa7a62bae",
    content: {
      seo: {
        title: "文澜 Wenlan｜AI 记忆、技能和知识库，开源，个人和团队都能用",
        description:
          "文澜 Wenlan · 告诉一个智能体，其他的也都知道。Wenlan 记得你的决定，让文档保持最新、附上出处，并把规则和技能同步给你的智能体。",
      },
      nav: {
        schemaName: "Wenlan 文澜网站导航",
        brand: "Wenlan 文澜",
        githubAriaLabel: "在 GitHub 查看 Wenlan",
        themeToggle: {
          lightLabel: "切换到浅色主题",
          darkLabel: "切换到深色主题",
        },
        links: [
          { id: "download", href: "/download", label: "下载" },
          { id: "docs", href: "/docs", label: "文档" },
          { id: "learn", href: "/learn", label: "学习" },
          { id: "about", href: "/about", label: "关于" },
          { id: "github", href: "https://github.com/wenlan-app/wenlan", label: "GitHub" },
        ],
      },
      hero: {
        title: "Wenlan 文澜",
        description:
          "保存有用决策，整理出有来源的笔记，再通过已连接的 AI 工具找回。",
        primaryCta: { id: "download", href: "/download", label: "下载" },
        secondaryCta: {
          id: "github",
          href: "https://github.com/wenlan-app/wenlan",
          label: "在 GitHub 查看",
        },
        metaText: [
          { id: "agent-plugins", label: "Claude Code + Codex 插件" },
          { id: "chatgpt-mcp", label: "ChatGPT 通过远程 MCP" },
          { id: "local-daemon", label: "本地 daemon" },
        ],
        metaLinks: [
          {
            id: "llm-wiki",
            href: "/learn/distilled-wiki-pages-ai-memory",
            label: "LLM Wiki 是什么？",
          },
          {
            id: "ai-knowledge-base",
            href: "/learn/source-backed-wiki-pages-ai-work",
            label: "如何建立有来源的 AI 知识库？",
          },
          {
            id: "ai-knowledge-base-tool",
            href: "/learn/choose-ai-knowledge-base-tool",
            label: "如何挑选 AI 知识库工具？",
          },
        ],
      },
      demo: {
        title: "Wenlan 产品介绍",
        playLabel: "播放 Wenlan 产品介绍",
      },
      download: {
        eyebrow: "下载",
        title:
          "下\u2060载\u2060适\u2060合\u2060你\u2060系\u2060统\u2060的 Wenlan。",
        description:
          "Wenlan v0.24.10 提供 Windows x64、macOS Apple silicon 与 Linux x64 桌面版，以及 Windows、macOS、Linux 的 headless runtime 包。",
        stableLabel: "稳定版",
        releaseNotesLabel: "版本说明",
        packageIncludesLabel: "内含 CLI、daemon 与 MCP connector",
        recommendation: {
          label: "推荐给这台设备",
          fallbackTitle: "选择正确版本",
          fallbackDescription: "浏览器无法识别这台设备支持的桌面版本。",
          fallbackActionLabel: "查看全部下载",
          allDownloadsLabel: "全部下载与安装步骤",
          architectureNote: "下载前请确认操作系统与处理器架构。",
        },
        platforms: [
          {
            id: "windows-desktop-x64",
            name: "Wenlan 桌面版",
            architecture: "Windows · x64",
            description:
              "在桌面 App 阅读、整理笔记与文件。",
            actionLabel: "下载 Windows 版",
            packageIncludesLabel: "桌面 App · 内置 runtime",
            guideLabel: "打开桌面版安装指南",
            setupSteps: [
              "下载并运行 x64 setup 安装程序。",
              "如果出现 SmartScreen，选择更多信息，然后选择仍要运行。",
              "打开 Wenlan；App 会启动内置 daemon，并提供连接检测到的 AI 客户端。",
              "查看 App 状态，或运行 wenlan doctor 验证本地 runtime。",
            ],
          },
          {
            id: "windows-x64",
            name: "Windows 运行环境",
            architecture: "x64 · 无界面",
            description:
              "完整原生包，包含 ONNX Runtime 与供受支持 GPU 使用的 Vulkan loader。不\u2060需\u2060要 WSL 或 Rust toolchain。",
            actionLabel: "下载 Windows runtime",
            setupSteps: [
              "下载并解压 ZIP，把所有文件保留在同一个目录。",
              "把解压后的目录加入 PATH。",
              "打开新的终端并运行 wenlan doctor。",
            ],
          },
          {
            id: "macos-arm64",
            name: "Wenlan 桌面版",
            architecture: "macOS · Apple silicon 桌面版",
            description: "在桌面 App 阅读、整理笔记与文件。",
            actionLabel: "下载 macOS 版",
            packageIncludesLabel: "桌面 App · 内含本地 runtime",
            guideLabel: "打开安全安装指南",
            setupSteps: [
              "下载 DMG，并将 Wenlan 拖入 Applications。",
              "从 Applications 打开 Wenlan，并确认它能连接本地 daemon。",
              "若安装失败，请使用可检查的安全安装指南验证准确的 GitHub release。",
            ],
          },
          {
            id: "macos-runtime-arm64",
            name: "macOS 运行环境",
            architecture: "Apple silicon · 无界面",
            description: "CLI、daemon 与 MCP connector；本地 model 路径支持 Metal。",
            actionLabel: "下载 macOS runtime",
            setupSteps: [
              "下载并解压 TAR.GZ。",
              "把可执行文件移到 PATH 内的目录。",
              "运行 wenlan doctor 验证本地 runtime。",
            ],
          },
          {
            id: "linux-appimage-x64",
            name: "Wenlan 桌面版",
            architecture: "Linux · x64 · AppImage 版",
            description:
              "在桌面 App 阅读、整理笔记与文件。需要 glibc 2.39 以上，例如 Ubuntu 24.04 或 Fedora 40。",
            actionLabel: "下载 Linux 版",
            packageIncludesLabel: "桌面 App · 内置 runtime",
            guideLabel: "打开 Linux 安装指南",
            setupSteps: [
              "下载 AppImage，并让它可以运行：chmod +x Wenlan_*.AppImage",
              "打开它；App 会启动内置 daemon，并提供连接检测到的 AI 客户端。",
              "如果打不开，请确认系统有 glibc 2.39 以上与 WebKitGTK 4.1。",
            ],
          },
          {
            id: "linux-deb-x64",
            name: "Wenlan 桌面版",
            architecture: "Linux · x64 · .deb 包",
            description:
              "同一个桌面 App 的 .deb 包，适用 Debian 13 与 Ubuntu 24.04 以上。",
            actionLabel: "下载 .deb",
            packageIncludesLabel: "桌面 App · 内置 runtime",
            guideLabel: "打开 Linux 安装指南",
            setupSteps: [
              "下载 .deb 包。",
              "安装：sudo apt install ./Wenlan_*_amd64.deb",
              "从应用程序菜单打开 Wenlan；App 会启动内置 daemon，并提供连接检测到的 AI 客户端。",
            ],
          },
          {
            id: "linux-x64",
            name: "Linux 运行环境",
            architecture: "x64 · glibc",
            description: "适用于常见 x86_64 Linux 系统的预编译 runtime。",
            actionLabel: "下载 Linux x64",
            setupSteps: [
              "下载并解压 TAR.GZ。",
              "把可执行文件移到 PATH 内的目录。",
              "运行 wenlan doctor 验证本地 runtime。",
            ],
          },
          {
            id: "linux-arm64",
            name: "Linux 运行环境",
            architecture: "ARM64 · glibc",
            description: "适用于 aarch64 Linux 系统的预编译 runtime。",
            actionLabel: "下载 Linux ARM64",
            setupSteps: [
              "下载并解压 TAR.GZ。",
              "把可执行文件移到 PATH 内的目录。",
              "运行 wenlan doctor 验证本地 runtime。",
            ],
          },
        ],
        setup: {
          title: "安装并验证",
          description: "使用引导式安装，或按照平台的完整步骤操作。",
          command: "npx -y wenlan setup",
          guideLabel: "打开安装指南",
        },
        page: {
          seo: {
            title: "下载文澜 Wenlan：Windows、macOS 与 Linux 版",
            description:
              "下载 Wenlan 桌面 App（Windows x64、macOS Apple silicon、Linux x64），或安装支持 Windows、macOS 与 Linux 的 headless CLI、本地 daemon 与 MCP connector：从 GitHub 正式发布页获取版本，验证后连接你的 AI 工具。",
          },
          breadcrumbs: {
            home: "首页",
            current: "下载",
          },
          eyebrow: "Wenlan 本地运行环境",
          title: "下载 Wenlan",
          description:
            "下载桌面版，打开 Wenlan，开始添加笔记与文件。",
          buildsTitle: "选择你的版本",
          buildsDescription: "桌面版支持 Windows x64、macOS Apple silicon 与 Linux x64。命令行版本见下方。",
          verifyTitle: "安装或连接遇到问题？",
          verifyDescription:
            "使用诊断命令检查本地服务，查看结果与建议的处理步骤。",
          releaseSourceLabel: "版本说明",
          setupGuideLabel: "阅读完整安装指南",
          getStartedLabel: "查看开始使用指南",
          nextTitle: "安装后，从这里开始",
          nextDescription:
            "打开 Wenlan，完成首次设置，接着添加一则笔记或一份文件。",
        },
      },
      useCases: {
        eyebrow: "使用场景",
        title: "给 code、客户工作、研究用的\nLLM wiki。",
        description:
          "Wenlan 把 repo 事实、客户限制、source trails 和学习资料变成 agent 能简报、召回、交接的 source-cited 笔记。",
        evidenceLabel: "Agent 可引用的笔记",
        outcomeLabel: "可引用笔记",
        actionsLabel: "Agent 动作",
        index: {
          title: "Wenlan Wiki 索引",
          activeViewLabel: "当前视图",
          pagesTitle: "Agent 可引用的笔记",
          pagesLabel: "笔记",
          sourcesLabel: "来源",
          statusLabel: "状态",
          sourceBackedLabel: "有来源",
          citationLabel: "Agent 引用",
          citingLabel: "引用中的笔记",
        },
        scenarios: [
          {
            id: "dev-codebase",
            label: "Dev / codebase 工作",
            railLabel: "代码",
            summary: "会持续更新的工程文档",
            lead: "维护工程师真的会更新的 codebase 文档。",
            body: "Wenlan 可以把 repo 事实整理成有来源的工程笔记：架构地图、runbook、migration plan、integration note、debugging log。更新情况取决于已配置的处理流程与来源变更。",
            evidence: [
              {
                id: "architecture",
                label: "架构地图",
                detail: "服务边界、数据流、owner、runtime constraints，以及会随代码改变的 diagrams。",
              },
              {
                id: "failed-paths",
                label: "操作手册",
                detail: "如何重现、release、rollback、监控或操作系统，不必再问上一位工程师。",
              },
              {
                id: "dependency-research",
                label: "Migration 计划",
                detail: "Schema 变更、API migration、rollout 阶段、blocked paths，以及跨 session 的 cleanup tasks。",
              },
              {
                id: "open-threads",
                label: "集成笔记",
                detail: "Dependency quirks、版本限制、adapter decisions，以及连到 source docs 的 upstream issues。",
              },
            ],
            outcome: "下一个 agent 可以打开工程笔记，检查它的来源。",
          },
          {
            id: "product-customers",
            label: "Product / 客户工作",
            railLabel: "客户工作",
            summary: "通话、限制、proposal",
            lead: "让下一份 proposal 带着客户 context 开始。",
            body:
              "下一份 proposal 前，产品团队、顾问和自由工作者可以召回客户反对点、client constraint，以及真正改变方案的取舍。",
            evidence: [
              {
                id: "customer-voice",
                label: "客户反对点",
                detail: "访谈、support、销售沟通中反复出现的需求和反对理由。",
              },
              {
                id: "client-constraints",
                label: "Client 限制",
                detail: "每个 client space 的品牌、预算、审批、法务或交付限制。",
              },
              {
                id: "decision-rationale",
                label: "Proposal 取舍",
                detail: "为什么某个 roadmap、proposal 或 pricing 取舍胜过其他选项。",
              },
              {
                id: "follow-up-threads",
                label: "后续 owner",
                detail: "下一次会议前要追的问题、承诺的下一步，以及负责人。",
              },
            ],
            outcome: "下一份 proposal 从客户反对点、限制、取舍和 owner 开始。",
          },
          {
            id: "research-writing",
            label: "Research / 写作",
            railLabel: "研究",
            summary: "sources、有引用的笔记、下一版 outline",
            lead: "把研究脉络变成可引用的笔记。",
            body: "Papers、docs、transcripts 和 links 堆起来后，下一稿可以从可信 quote、待重查 claim，以及有引用的 outline 接续。",
            evidence: [
              {
                id: "trusted-sources",
                label: "可信 quote",
                detail: "你已经决定信任的 papers、docs、transcripts 和 links。",
              },
              {
                id: "comparison-notes",
                label: "比较 note",
                detail: "工具、主张或标准之间哪里改变，并保留完整 source trail。",
              },
              {
                id: "outline-decisions",
                label: "下一稿 outline",
                detail: "下一稿要延续的论点、段落顺序和开放问题。",
              },
              {
                id: "stale-claims",
                label: "待重查 claim",
                detail: "放进公开文案前，需要重新确认的事实。",
              },
            ],
            outcome: "写作从有引用的 working page 接续，而不是从一堆 tabs 重开。",
          },
          {
            id: "learning-study",
            label: "学习与读书",
            railLabel: "学习",
            summary: "概念、前置知识、复习",
            lead: "把读书 session 变成能教下一次的笔记。",
            body: "终于想通的解释会变成概念笔记，前置知识也链接好，下一次 session 是在复习理解，而不是回头翻聊天记录。",
            evidence: [
              {
                id: "concept-pages",
                label: "概念笔记",
                detail: "那个终于说通的解释，连同让它成立的来源一起留下。",
              },
              {
                id: "prerequisite-links",
                label: "前置链接",
                detail: "每个概念建立在什么之上，先链好，让知识缺口在造成代价前现形。",
              },
              {
                id: "review-notes",
                label: "复习笔记",
                detail: "上次哪里想错，以及修正它的那个更正。",
              },
              {
                id: "study-plan",
                label: "读书计划",
                detail: "接下来该读什么，按你已掌握的前置知识排序。",
              },
            ],
            outcome: "下一次读书 session 打开的是概念笔记，不是上周的聊天滚动。",
          },
        ],
      },
      sections: {
        problem: {
          eyebrow: "问题",
          title: "新的 AI session 可能从冷启动开始。",
          body: "工作已经发生，但 context 可能没有留下来。决策、修 bug 的教训和项目直觉可能困在旧聊天里，没有帮到下一个 agent。",
          note: "少了一次 handoff，下一段对话可能就会重跑上一段工作。",
        },
        solution: {
          eyebrow: "Wenlan 带来什么",
          title: "让这次的工作，下次接得上。",
          body: "完成设置后，Wenlan 可以在工作发生时捕捉决策、教训和下一步，并在下一个 agent 开始时提供 handoff。",
          note: "下一段对话可以先读交接记录，再决定要查哪些来源，不必只靠回想之前聊过什么。",
          visualLabels: {
            start: "开始",
            capture: "捕捉",
            handoff: "交接",
            resume: "接续",
          },
        },
        memoryDistillery: {
          eyebrow: "刻意蒸馏",
          title: "Wenlan 把重复出现的 context 变成 LLM wiki。",
          body: "当重复捕捉的内容值得变成可读的笔记时，运行 /wenlan distill。可选的本地模型或 API key 路径可以加入背景提取与笔记更新。",
          note: "已配置的下一次运行可以从有引用的 context 开始，而不是从 transcript 残留开始。",
          visualLabels: {
            merged: "合并",
            linked: "连接",
            refined: "精炼",
          },
        },
        features: {
          eyebrow: "知识页面",
          title: "你的 AI 工具共用的地方。",
          body: "整理过的决策与教训会成为耐用页面，而不是被埋在聊天记录里。它们足够有组织，agent 能使用；也足够具体，人可以阅读。",
          note: "你的工作不再只是 transcript 历史，而是开始变成项目知识。",
        },
        humanControl: {
          eyebrow: "混合存储",
          title: "daemon 负责 recall，可读 artifacts 仍然可检查。",
          body: "Wenlan 把原始 captures 保存在本地 daemon store 供 retrieval 使用，再投射出你可以打开、diff、移动的 pages、handoffs 和 status files。",
          note: "Agents 从 daemon recall。你检查可读文件。",
        },
        openSourceCta: {
          eyebrow: "开源",
          title: "拿你自己的项目试试。",
          body: "用桌面版，或只用命令行，再接上你常用的 AI 工具，比如 Claude Code、Codex 或 ChatGPT。",
          note: "运行核心与 plugins：Apache-2.0。桌面 App：AGPL-3.0-only。",
          primaryCta: { id: "download", href: "/download", label: "下载" },
          secondaryCta: {
            id: "github",
            href: "https://github.com/wenlan-app/wenlan",
            label: "在 GitHub 查看",
          },
          waitlistHeading: "订阅 Wenlan 的版本更新。",
          waitlist: {
            successMessage: "订阅资料已保存。",
            pendingLabel: "保存中…",
            submitLabel: "订阅更新",
            emailLabel: "电子邮件地址",
            purpose: "仅用于 Wenlan 版本更新。",
            emailPlaceholder: "you@example.com",
            fallbackError: "发生错误，请再试一次。",
            errors: {
              required: "请输入电子邮件地址。",
              invalid: "请输入有效的电子邮件地址。",
              notConfigured: "订阅功能尚未开放。",
              unknown: "发生错误，请再试一次。",
            },
          },
        },
      },
      metrics: {
        eyebrow: "Hybrid retrieval，实测",
        title: "检索表现，怎么衡量？",
        description: "两组独立测试，分别衡量 Wenlan 的背景内容量与资料找回程度。",
        headers: {
          surface: "表面",
          scope: "范围",
          result: "结果",
        },
        rows: [
          {
            id: "full-replay",
            surface: "完整重放",
            scope: "LoCoMo · 不使用检索",
            result: "每次查询 4,505 tokens / query",
          },
          {
            id: "lme-oracle",
            surface: "LME_Oracle",
            scope: "CE-reranked，500 Q",
            result: "93.6% R@5 · 0.883 NDCG@10",
          },
          {
            id: "lme-s",
            surface: "LME_S",
            scope: "CE-reranked，N=90 deep-S",
            result: "87.7% R@5 · 0.822 NDCG@10",
          },
        ],
        note:
          "4,505 与 168 是早期 LoCoMo 的背景内容 token 数，与 LongMemEval 检索质量分开测量。LME_Oracle 的 MRR 为 0.857；LME_S 的 MRR 为 0.815，来自 N=90 deep-S 测试中 84 条可评分数据。这些结果不代表回答正确率、通用的 token 节省比例，或与其他产品的比较。",
        link: {
          id: "harness",
          href: "https://github.com/wenlan-app/wenlan/tree/main/crates/wenlan-core/src/eval",
          label: "自己运行 harness。",
        },
      },
      faqs: {
        eyebrow: "常见问题",
        title: "常见问题。",
        items: [
          {
            id: "what-is-wenlan",
            q: "Wenlan 是什么？",
            a: "Wenlan 是本地 AI 知识库与 LLM wiki。连接 AI 工具后，可以保存决策并再次找回；整理笔记需要已配置的模型或 AI 工具。使用答案前，仍要核对它引用的来源。",
          },
          {
            id: "built-in-memory",
            q: "Wenlan 和 AI 工具内置的记忆有什么不同？",
            a: "内置记忆的行为因工具而异，请实际比较导出、来源、编辑及跨工具访问。Wenlan 把知识留在本地，提供可检查的笔记，并保留整理笔记时使用的来源记录 ID。",
          },
          {
            id: "retrieval-quality",
            q: "怎么看 Wenlan 的检索评测？",
            a: "Hybrid retrieval 结合 vector search (BGE-Base-EN-v1.5-Q, 768-dim)、FTS5、reciprocal-rank fusion、knowledge-graph context 和本地 BGE reranker。LME_Oracle 在 500-question snapshot 上是 93.6% Recall@5、0.857 MRR、0.883 NDCG@10。LME_S 在 stratified N=90 deep-S snapshot 上是 87.7% Recall@5、0.815 MRR、0.822 NDCG@10。这些 fixture-specific 分数不代表正确性，也不能证明每个 claim。Eval harness 放在 repo 的 crates/wenlan-core/src/eval/。",
          },
          {
            id: "privacy",
            q: "我的数据是私密的吗？",
            a: "是。Wenlan 在你的机器上运行，数据库也存放在本地。默认没有 cloud sync 或 telemetry。本地 memory setup 不需要模型或 API key。On-device models 或 Anthropic key 只有在你选择启用 automatic page distillation、recaps 和更丰富 graph work 时才会使用。",
          },
          {
            id: "memory-mcp",
            q: "Wenlan 只是另一个 memory MCP 吗？",
            a: "MCP 负责连接 AI 工具。Wenlan 也提供本地知识库、有来源的笔记、可选的后台整理，以及可查看的知识页修订与记忆替代历程。",
          },
          {
            id: "tools",
            q: "哪些 AI 工具可以搭配 Wenlan？",
            a: "Claude Code 和 Codex 有 Wenlan 插件；Cursor、Claude Desktop、VS Code、GitHub Copilot、Windsurf、Kimi Code、Muse Code 等本地工具通过 MCP 连接。ChatGPT、Claude.ai、Muse 等浏览器工具使用 OAuth 远程连接：先选择共享整个资料库或一个 Space，批准配对时决定只能搜索或可搜索和写入，使用时保持 Wenlan 在线，也能在 App 中撤销访问。Obsidian 笔记库则作为来源接入，你原有的笔记只有在你同意后才会被修改。",
          },
          {
            id: "not-notes",
            q: "Wenlan 能取代 Notion 或 Obsidian 吗？",
            a: "不能。Wenlan 不取代你用来写作的 App。它可以把 Markdown 文件、text、可提取文字的 PDF、文件夹、Obsidian 库和 Logseq 图谱登记为来源。文件夹、笔记库和图谱可持续同步，也可只导入一次。没有你同意，Wenlan 不会改动你原有的 Obsidian 与 Logseq 笔记；持续同步时会在后台跟进，约每 30 秒检查一次；Wenlan 自己的笔记仍是 ~/.wenlan/ 底下可读的 Markdown。",
          },
          {
            id: "setup",
            q: "我要怎么设置？",
            a: "先安装 Wenlan，再连接一个 AI 工具。Claude Code 和 Codex 插件提供 handoff、recall 等命令，其他本地工具通过 MCP 连接。保存与搜索记录不需要模型 API 密钥。Steep 把素材整理成页面：默认“随叫”，由已连接的 AI 工具整理；也可改用“自动”，由你配置的本地或云端模型整理。入门指南会带你完成所选工具的设置。 浏览器工具使用 OAuth 网页访问，需要由你批准连接，并选择共享整个资料库或一个 Space，也能在 App 中撤销访问。",
          },
          {
            id: "platforms",
            q: "Wenlan 支持 Windows 或 Linux 吗？",
            a: "支持。当前预编译 daemon release 覆盖 macOS Apple Silicon、Linux (x86_64, aarch64; glibc) 和 Windows (x86_64)。macOS Intel 仍可走 source/dev 路径，但目前没有 macOS Intel 预编译运行时。Service registration 在 macOS 使用 launchd、Linux 使用 systemd-user、Windows 使用 Task Scheduler (schtasks)。",
          },
          {
            id: "spaces",
            q: "我可以把工作和个人 memory 分开吗？",
            a: "可以。Memories、pages 和 recalls 都属于一个 space，例如 work、personal 或 client-X。你可以用 WENLAN_SPACE 在每个 shell 设置 active space，或在 ~/.wenlan/spaces.toml 声明。Auto-detector 也会从当前 repo 或 workspace 选择 space。",
          },
          {
            id: "free",
            q: "Wenlan 免费吗？",
            a: "是。Wenlan 是 open-source。Wenlan repo 里的本地 runtime、CLI、MCP server、Claude Code plugin 和 Codex plugin files 都是 Apache-2.0。",
          },
        ],
      },
      redesign: {
        hero: {
          eyebrow: "",
          headline: { pre: "你、团队和智能体", emphasis: "共用一个大脑。", post: "" },
          description: "它记得你的决定，让文档保持最新、附上出处，并把规则和技能同步给你的智能体。",
          worksWithLabel: "可搭配",
        },
        fit: {
          "title": "Wenlan 适合你吗？",
          "needs": [
            {
              "title": "聊过、读过的，下次用得上",
              "body": "把 Markdown 文件、文档和保存的对话整理成笔记，需要时找得到，也查得到来源。"
            },
            {
              "title": "项目有变，知识也跟着更新",
              "body": "已连接的文档更新后，Wenlan 协助更新相关笔记，减少反复整理。"
            },
            {
              "title": "换个 AI，也能用同一份知识",
              "body": "让已连接的 AI 工具查阅你积累的知识，不必各自整理一份。"
            }
          ],
          "comparisonPrompt": "已经在用 Obsidian、Notion 或 AI 工具？",
          "comparisonLabel": "看看区别"
        },
        pains: {
          "title": "比较 Wenlan 与你目前的工具",
          "intro": "选择你目前使用的工具，看看 Wenlan 能补上什么。",
          "expandDetailsLabel": "显示详细说明",
          "setupSummary": "使用前需连接来源与模型，并建立首批知识页。",
          "scopeNote": "Wenlan 也是 LLM Wiki 的一种实现；不同方式可以搭配使用。",
          "dimensions": [
            "平常怎么用？",
            "哪些整理会自动做？",
            "什么时候要我决定？"
          ],
          "detailsLabel": "工作方式与来源",
          "helpLabel": "更多背景",
          "accessNote": "Wenlan 需要先连接来源，再由模型或你的 AI 工具建立首批页面。之后可使用桌面 App，也可继续使用 plugin／CLI 与本地 daemon。",
          "generations": [
            {
              "id": "wiki-graveyard",
              "name": "AI 工具＋文件",
              "eyebrow": "Word · PDF · PPT · Markdown",
              "summary": "AI 能替你读写文件；Wenlan 再把来源追踪、知识页更新与修订审核整合好，让工作留下的不只是回答，而是一份持续维护的知识库。",
              "profileLabels": [
                "直接读写文件，完成交办任务",
                "更新相关知识，需另建机制",
                "文件有管控，知识审核另建"
              ],
              "profile": [
                "AI 读文件、问答或改稿，产出可保存复用；跨来源 Wiki 与维护流程需额外构建。",
                "可读新版、保留记忆；追踪来源变化、找出过时页面并刷新，需额外构建机制。",
                "用权限与差异检查管控改文件；哪些知识页可自动更新、哪些需审核，仍需另建规则。"
              ],
              "body": "这里比较原生 AI 直接处理文件、尚未额外构建 Wiki 维护系统的做法，不代表每种 AI 产品。Claude Code 有跨对话的 auto memory；官方将记忆上下文与强制执行机制分开。hooks 可执行自定义自动化，但来源与页面的关联、过期判定及修订分流，仍需实现与验证，不是一段提示词就能提供的系统。Wenlan 已整合这些机制；产出仍需核对依据与内容版本。直接目录来源支持 Markdown、text（纯文本）与 text-extractable PDF；Word 与 PowerPoint 先导出为 text/Markdown 或 text-extractable PDF，scanned PDF 单独做 OCR。新主题不保证自动建页；后台刷新需要已配置且可用的模型。",
              "sources": [
                {
                  "label": "Markdown 格式",
                  "href": "https://commonmark.org/help/"
                },
                {
                  "label": "Claude Code 文档上下文",
                  "href": "https://code.claude.com/docs/en/memory"
                },
                {
                  "label": "Claude Code 自动化 hooks",
                  "href": "https://code.claude.com/docs/en/hooks-guide"
                },
                {
                  "label": "从文档建立本地 AI 知识库",
                  "href": "https://wenlan.app/learn/build-local-ai-knowledge-base-from-documents"
                }
              ],
              "wenlan": {
                "labels": [
                  "内置维护流程的 AI 知识库",
                  "相关知识，随来源一起维护",
                  "原文件保留，你写的内容先审再改"
                ],
                "profile": [
                  "文档与保存的决策整理成带引用的 Wiki；从已连接的 AI 工具找回上次结论与依据，接着工作。",
                  "新决策可以补入既有页面；已连接文件或记忆内容修改后，Steep 会刷新符合条件的受影响页面，可在后台进行，也可交给你的 AI 工具。",
                  "来源文件不回写；你写过或改过的知识页默认上锁，AI 要改先提出修订，由你接受或拒绝，变更历史可查。"
                ],
                "emphasis": []
              }
            },
            {
              "id": "llm-wiki-workflow",
              "name": "LLM Wiki · nashsu",
              "tabLabel": "LLM Wiki",
              "eyebrow": "nashsu/llm_wiki · 开源项目",
              "summary": "两者都有文件夹监控，也不只处理文档。Wenlan 还跟踪每条知识与引用它的页面；LLM Wiki 则以来源与 Wiki 页面的整理为主。",
              "profileLabels": [
                "以桌面 Wiki 项目为中心",
                "以来源与 Wiki 页面为单位",
                "导入继续，审核事项另列"
              ],
              "profile": [
                "在 App 导入文档、提问与保存回答；外部 AI 工具也能通过 MCP 连接，但 App 需要保持运行。",
                "来源文件变化或回答存回 Wiki 后，可以自动整理页面；研究结果也直接存成页面。",
                "导入先写入页面；Review 列出补充研究或新建页面等事项，不会阻塞导入。"
              ],
              "body": "这里比较 nashsu/llm_wiki，不是 Karpathy 的方法或整个 LLM Wiki 类别。它支持引用、Review、MCP 和 skills。配置导入模型后，把回答「存回 Wiki」也能自动整理；DeepResearch 直接写入附引用的问答页，不再进入来源导入流程。删除来源时，也会清理受影响的页面与链接。Business 模板则在决策页记录状态与 supersedes。Wenlan 把决策保存为独立记录：修改、删除或接受替代修订后，标记引用该记录的页面待更新；接受修订时，也把页面的依据连到新记忆。新记录还可补入匹配的既有页面。后台刷新需要可用模型与符合条件的页面；人改过的页面先提出修订，批准后才修改原文。nashsu 的导入则先写入页面，再列出 Review 待办。这些是实现差异，不等于易用性或内容正确性的保证。",
              "sources": [
                {
                  "label": "Karpathy 的 LLM Wiki 方法",
                  "href": "https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f"
                },
                {
                  "label": "nashsu/llm_wiki",
                  "href": "https://github.com/nashsu/llm_wiki"
                },
                {
                  "label": "llm_wiki ingest 流程",
                  "href": "https://github.com/nashsu/llm_wiki/blob/main/src/lib/ingest.ts"
                },
                {
                  "label": "llm_wiki MCP 服务器",
                  "href": "https://github.com/nashsu/llm_wiki/blob/main/mcp-server/README.md"
                },
                {
                  "label": "llm_wiki 页面模板",
                  "href": "https://github.com/nashsu/llm_wiki/blob/main/src/lib/templates.ts"
                },
                {
                  "label": "llm_wiki 回答存回后的整理",
                  "href": "https://github.com/nashsu/llm_wiki/blob/e8082119649e6a8e1cf85eaf289adcabfdf39d4e/src/components/chat/chat-message.tsx#L547-L626"
                },
                {
                  "label": "llm_wiki DeepResearch 输出",
                  "href": "https://github.com/nashsu/llm_wiki/blob/e8082119649e6a8e1cf85eaf289adcabfdf39d4e/src/lib/deep-research.ts#L505-L545"
                },
                {
                  "label": "llm_wiki 删除来源后的清理",
                  "href": "https://github.com/nashsu/llm_wiki/blob/e8082119649e6a8e1cf85eaf289adcabfdf39d4e/src/lib/source-lifecycle.ts#L457-L574"
                },
                {
                  "label": "Wenlan 单元记忆与页面依据",
                  "href": "https://github.com/wenlan-app/wenlan/blob/af646ddcf705ee7450335a8772a8cb196f89a3a1/crates/wenlan-core/src/db.rs#L31034-L31143"
                }
              ],
              "wenlan": {
                "labels": [
                  "沿用 AI 工具，不必另开 App",
                  "改一条知识，找出受影响的页面",
                  "你写的页面，先审再改"
                ],
                "profile": [
                  "设置完成后，在已连接的 AI 工具中保存、查找知识；本地后台服务运行，不必打开桌面 App。",
                  "修改、删除记忆或接受替代修订后，自动标记引用它的既有页面；Steep 再刷新符合条件的页面，可在后台进行，也可交给你的 AI 工具。",
                  "AI 想更新你亲自写过的页面时，先提出修订；原文等你批准后才修改。"
                ],
                "emphasis": []
              }
            },
            {
              "id": "llm-wiki-1",
              "name": "Obsidian",
              "eyebrow": "Obsidian · 本地 Markdown vault",
              "summary": "你可以继续用 Obsidian 写笔记，让 Wenlan 读取原文，另外维护一份给你和 AI 共用的 Wiki。",
              "profileLabels": [
                "直接写自己的 Markdown 笔记",
                "交给选用的插件处理",
                "由你决定工具能改什么"
              ],
              "profile": [
                "在 vault 中写笔记、连接想法；需要 AI 时，再连接插件或外部工具。",
                "把 AI 搜索、改写或整理交给插件；由你选择功能、设置规则并维护插件。",
                "vault 由你保管；选择插件与备份方式，确认 AI 是否能写入原笔记。"
              ],
              "body": "适合想自己撰写、整理与连接笔记的人，Markdown 文件保存在自己的设备上。需要 AI 搜索、摘要或改写时，可以另外安装插件或连接 AI 工具。插件与同步服务可能将数据传到其他服务；笔记保存在本地，不代表所有 AI 处理都在本地。",
              "sources": [
                {
                  "label": "Obsidian 如何存储数据",
                  "href": "https://obsidian.md/help/data-storage"
                },
                {
                  "label": "社区插件",
                  "href": "https://obsidian.md/help/community-plugins"
                },
                {
                  "label": "插件安全与数据访问",
                  "href": "https://obsidian.md/help/plugin-security"
                }
              ],
              "wenlan": {
                "labels": [
                  "保留 vault，另外维护 Wiki",
                  "笔记变化，知识页跟着更新",
                  "原笔记不动，修改先审核"
                ],
                "profile": [
                  "将 vault 作为只读来源；继续写原笔记，Wenlan 另建供你和 AI 使用的知识页。",
                  "完成 Wenlan 配置后，后台跟踪已连接来源，再由 Steep 刷新符合条件的页面，不改写原来的 vault。",
                  "Wenlan 不写回 vault；你改过的页面也先提出修订，再由你决定。"
                ],
                "emphasis": []
              }
            },
            {
              "id": "vault-agents",
              "name": "Notion",
              "eyebrow": "Notion · 云端工作区",
              "summary": "Notion 让你为工作区任务配置 Agent；Wenlan 把来源跟踪、知识页维护和修改审核做成内置流程。两者都能自动运行。",
              "profileLabels": [
                "在共享工作区中安排工作",
                "你设定任务，Agent 自动运行",
                "你掌握规则与工作区权限"
              ],
              "profile": [
                "用页面、数据库和权限组织个人或团队工作；Notion Agent 可以创建和编辑。",
                "Custom Agents 可以按计划或事件运行；先设置指示、触发条件和访问权限。",
                "设置 Agent 的访问范围，查看活动日志，再使用 Notion 的历史与还原功能。"
              ],
              "body": "Notion 是个人与团队共用的云端工作区，不只是数据库或被动笔记。Notion Agent 可以搜索、创建和编辑；Custom Agents 还能按事件或计划在后台运行，包括知识维护。你可以使用模板或自行设置指示、触发条件和访问权限，再查看活动日志，使用 Notion 的历史与还原功能。官方文档列出 Custom Agents 需要 Business 或 Enterprise 方案。云端内容可以下载离线使用或导出备份。差别在于通用工作区自动化与 Wenlan 内置的知识维护流程，而不是 Notion 没有自动化或不能连接外部工具。",
              "sources": [
                {
                  "label": "Notion Agent 说明",
                  "href": "https://www.notion.com/help/notion-agent"
                },
                {
                  "label": "Custom Agents：触发、权限与审核",
                  "href": "https://www.notion.com/help/custom-agents"
                },
                {
                  "label": "离线页面",
                  "href": "https://www.notion.com/help/use-pages-offline"
                },
                {
                  "label": "导出备份",
                  "href": "https://www.notion.com/help/back-up-your-data"
                }
              ],
              "wenlan": {
                "labels": [
                  "不必先搬进新工作区",
                  "知识维护是内置流程",
                  "亲笔内容，修改前先询问"
                ],
                "profile": [
                  "在已连接的 AI 工具中保存、查找知识；文档与决策留在本地，不必更换编辑器。",
                  "来源变化后，Wenlan 在后台标记受影响页面，再由 Steep 刷新；你写过的页面会变成待审修订。",
                  "你决定是否接受页面修订；机器维护页面按配置更新，并保留变更历史。"
                ],
                "emphasis": []
              }
            },
            {
              "id": "notebooklm",
              "name": "NotebookLM",
              "eyebrow": "Google · Gemini Notebook",
              "summary": "NotebookLM 帮你理解一组来源；Wenlan 把资料与工作决策积累成 Wiki，让已连接的 AI 工具在后续工作中使用。",
              "profileLabels": [
                "围绕来源提问、制作学习材料",
                "Drive 更新，来源自动同步",
                "你选择来源与分享对象"
              ],
              "profile": [
                "选定来源后提问、摘要或制作学习材料；笔记本也能用于 Gemini 对话。",
                "支持的 Google Drive 来源会在打开笔记本时同步；上传文件则是导入时生成的副本。",
                "选择这次要引用的来源和谁能访问笔记本；不会写回原始 Drive 文档。"
              ],
              "body": "NotebookLM 是大家熟悉的产品；Google 官方文档现在将它标为 Gemini Notebook。它提供基于来源的问答、摘要和学习材料，笔记本也能用于 Gemini 对话，不能说只能停留在一个独立 App 中。支持的 Google Drive 来源会在打开笔记本时同步；本地上传文件是导入副本。你选择提问引用的来源与云端分享权限，它不会改写原始 Drive 文档。来源同步不等于保证先前生成的每份学习材料都会重新生成。",
              "sources": [
                {
                  "label": "Gemini Notebook 说明",
                  "href": "https://support.google.com/gemininotebook/answer/16215270?hl=en"
                },
                {
                  "label": "Drive 自动同步",
                  "href": "https://workspaceupdates.googleblog.com/2026/05/keep-your-sources-up-to-date-with-automatic-Drive-syncing-in-NotebookLM.html"
                }
              ],
              "wenlan": {
                "labels": [
                  "把阅读结果接回工作",
                  "不只同步，还更新知识页",
                  "由你决定重要修改是否落地"
                ],
                "profile": [
                  "将结论与决策存入本地知识库，再由已连接的 AI 工具找回，用于下一次工作。",
                  "Wenlan 在后台跟踪来源变化，再由 Steep 刷新符合条件的既有 Wiki 页面，而不只是换一份来源副本。",
                  "你写过的页面先保留原文，AI 提出修订，由你选择接受或保留。"
                ],
                "emphasis": []
              }
            }
          ],
          "current": {
            "name": "Wenlan",
            "tagline": "AI 原生知识库",
            "summary": "为你和 AI 共用、在工作中逐步积累的知识库。",
            "body": "Wenlan 把来源文档与工作中保存的决策、经验，编成有来源的 Living Wiki。Sources、Memories、Pages 模型将决策、经验与修正保存为独立的知识记录；需要修正旧知识时，可以记录明确的替代关系，再与文档共同支撑知识页。这个知识生命周期延伸自社群 Rohitg00 LLM Wiki v2 提案讨论的方向，但不是官方版本认证。先连接来源、指定后台模型并建立首批页面；之后本地 daemon 同步已连接文件夹的变化，刷新符合条件的既有页面，并保留变更历史。新主题不保证自动建页；模型不可用、来源或引用检查未通过时，更新会暂停。你亲自编写或修改的页面先提出修订，审核通过后才修改原文；不是每一笔 AI 写入都需要批准。人与已连接的工具可通过 plugin／CLI／MCP 共用所选 Space 的知识，不必打开桌面 App。数据保存在本地；模型处理可按设置使用本地或云端服务。",
            "highlights": [
              {
                "label": "文档＋独立决策",
                "body": "来源文档与独立保存的决策、经验、修正，共同支撑知识页面。"
              },
              {
                "label": "持续维护的 Wiki",
                "body": "机器维护的页面，能根据当前支持它的来源重建。"
              },
              {
                "label": "审核＋变更历史",
                "body": "你写的内容先审再改，页面版本始终可查。"
              },
              {
                "label": "跨 AI 工具共用",
                "body": "连接好 MCP 的工具共用本地知识，不必各留一份。"
              }
            ],
            "sources": [
              {
                "label": "有来源的页面",
                "href": "https://wenlan.app/docs/source-backed-pages"
              },
              {
                "label": "审核与信任",
                "href": "https://wenlan.app/docs/review-and-trust"
              },
              {
                "label": "模型与密钥",
                "href": "https://wenlan.app/docs/models-and-keys"
              },
              {
                "label": "知识页与记忆历史",
                "href": "https://github.com/wenlan-app/wenlan/blob/main/docs/knowledge-guide.md#updates-and-history"
              },
              {
                "label": "Rohitg00 LLM Wiki v2 社群提案",
                "href": "https://gist.github.com/rohitg00/2067ab416f7bbe447c1977edaaa681e2"
              },
              {
                "label": "Wenlan 仓库：这是什么？",
                "href": "https://github.com/wenlan-app/wenlan#what-is-this"
              }
            ]
          },
          "closer": {
            "pre": "让重要内容留下，并把",
            "emphasis": "审核",
            "post": "放进流程。"
          },
          "selectorLabel": "你现在怎样管理知识？",
          "sourcesChecked": "来源核对：2026-09-07 · 根据官方文档与源代码整理，并非实机性能评测。"
        },
        pipeline: {
          intro:
            "连接 AI 工具后，用 Wenlan 保存有用决策，再用已配置的模型整理出有来源的笔记；下次遇到相关问题，再查回已保存的记录。",
          stages: [
            { id: "capture", step: "/handoff · 工作收尾", title: "保存有用决策" },
            { id: "distill", step: "/wenlan distill · 整理来源", title: "整理出有来源的笔记" },
            { id: "brief", step: "/recall · 遇到相关问题", title: "下次把它找回来" },
          ],
          distillNote: "AI 代理也能直接创建主题页；请先连接工具，确认生成内容所需的模型配置，并检查实际结果。",
          arcLabel: "留下的知识，接着用",
        },
        bento: {
          cells: [
            {
              id: "steep",
              title: "你的 AI 工具来写页面",
              body: "AI 工具一边工作，一边把素材、文件和对话写成带出处的页面。剩下的用 /wenlan steep 完成。",
            },
            {
              id: "lock",
              title: "每处改动你都看得到",
              body: "改动都能撤销，哪些页面让 AI 改，由你决定。你写的页面默认为“先问我”。",
            },
            {
              id: "repo-wiki",
              title: "文档跟着代码走",
              body: "AI 工具为代码库写页面，每篇都连到它依据的代码行。代码一改，一个 pull request 就能更新页面，并修正现有文档中和代码不再相符的句子。",
            },
            {
              id: "sources",
              title: "文件、笔记和对话",
              body: "每个来源都保留链接，页面才能引用。",
            },
            {
              id: "obsidian",
              title: "接上你的 Obsidian 笔记库",
              body: "你在 Wenlan 里做的修改会写回原来的 .md 文件。笔记库有变化，Wenlan 会在后台跟上。",
            },
            {
              id: "tools",
              title: "你的 AI 工具共用同一处",
              body: "Claude Code、Codex、ChatGPT 等用同一批页面和记忆。随时换工具。团队成员用邀请链接加入。",
            },
            {
              id: "web-access",
              title: "Web Access 网页访问",
              body: "让支持的网页 AI 搜索你电脑上的 Wenlan，经你允许也能写入；使用时让 Wenlan 保持在线。",
            },
            {
              id: "spaces",
              title: "每个项目或团队，一个空间",
              body: "用 Spaces 分开项目、研究与个人页面。团队可以共用一个 Wenlan，每个人有自己的身份。",
            },
            {
              id: "topics",
              title: "主题总览",
              body: "聚合相关页面，沿着主题之间的关联继续探索。",
            },
            {
              id: "history",
              title: "页面怎么改的，看得到",
              body: "回看页面的旧版本和背后的记忆。不想要的改动可以撤销。",
            },
          ],
        },
        storage: {
          title: "记得意思，\n却忘了当时怎么写？",
          intro:
            "Hybrid Retrieval 结合关键词、语义与关联脉络，帮助找回相关知识。配置好后，Wenlan 会把来源整理成笔记：能阅读、核对与保存的 Markdown。",
          indexLabel: "索引 · agents 的工作记忆",
          filesLabel: "Markdown · 属于你的长期记录",
          fusionNote: "索引帮你找回资料，笔记让你阅读与核对；两者各有用途。",
          distillCaption: "整理成笔记",
          ingestCaption: "索引笔记",
          tradeoffs: [
            {
              id: "files-alone",
              title: "纯文件",
              body: "适合你或 agent 能直接搜索的小型、稳定集合。集合变大或变动后，可能需要明确的 retrieval 和审核。",
            },
            {
              id: "db-alone",
              title: "索引",
              body: "适合对已配置来源快速查找；如果人需要检查变更，应搭配可读 artifacts 和审核路径。",
            },
            {
              id: "index-files",
              title: "索引加文件",
              body: "把查找与可读、有版本的 artifacts 放在一起。是否适合取决于来源边界和维护流程。",
            },
          ],
        },
        metrics: {
          title: "检索与背景内容量",
          bars: [
            {
              id: "full-replay",
              label: "把整份对话交给 AI",
              value: "4,505 tokens / query",
              sub: "完整重发：把全部对话文字作为背景。",
            },
            {
              id: "wenlan",
              label: "先找出相关片段",
              value: "168 tokens / query",
              sub: "Wenlan 检索：只带回搜索到的相关内容。",
            },
          ],
          footnote:
            "4,505 与 168 是早期 LoCoMo 的背景内容 token 数，与 LongMemEval 检索质量分开测量。LME_Oracle 的 MRR 为 0.857；LME_S 的 MRR 为 0.815，来自 N=90 deep-S 测试中 84 条可评分数据。这些结果不代表回答正确率、通用的 token 节省比例，或与其他产品的比较。",
        },
      },
    },
  },
  about: {
    status: "translated",
    sourceHash: "bc731bdbf2ce0436f9a0090efd8d4f58e81949d7fd3a95904f2ac585e34457c3",
    content: {
      seo: {
        title: "关于文澜 Wenlan：开源的 AI 记忆、技能和知识库",
        description:
          "让文档保持最新，把规则和技能同步到智能体读取的文件。把笔记和记忆整理成可追溯来源的页面，在下次对话中沿用之前的成果。",
      },
      breadcrumbs: {
        home: "Wenlan",
        current: "关于",
      },
      hero: {
        eyebrow: "关于",
        title: "你、团队和智能体共用一个大脑。",
        description:
          "让文档保持最新，把规则和技能同步到智能体读取的文件。把笔记和记忆整理成可追溯来源的页面，在下次对话中沿用之前的成果。",
        statusLabel: "项目状态",
        statusItems: ["版本 {release}", "支持 macOS、Linux、Windows", "开源许可：Apache-2.0 + AGPL-3.0", "Qi-Xuan Lu 构建"],
      },
      sections: [
        {
          id: "why",
          number: "01",
          title: "为什么 Wenlan 存在",
          paragraphs: [
            "AI 工作常把重要决定、经验和做法留在旧对话里，换一个工具就得从头来。",
            "Wenlan 是你的 AI 工具共用的地方：它们把内容存进来、保持更新，也从这里做事。你留在原来用的工具就行。来源变更时，Wenlan 会提醒你检查引用它的页面。每处改动你都看得到、能撤销。",
            "文澜 Wenlan 是 Notion 文档与 Wiki 的免费开源替代方案，在你的电脑上运行。团队和智能体共用同一个知识库。",
          ],
        },
        {
          id: "builder",
          number: "02",
          title: "由 Qi-Xuan Lu 构建",
          paragraphs: [
            "Wenlan 由 Qi-Xuan Lu (GitHub @7xuanlu) 构建与维护。背景涵盖 AI infrastructure、knowledge graphs 和 local-first systems。",
            "Wenlan 最先为小团队设计：工程师和非工程师一起工作。工程师接上 AI 工具，队友阅读团队分享的内容，也能提议修改。个人用起来也一样顺手。",
            "项目渠道：bugs 和 feature requests 用 GitHub Issues，vulnerabilities 看 SECURITY.md，变更则看 Wenlan release notes。",
          ],
        },
        {
          id: "status",
          number: "03",
          title: "当前状态",
          paragraphs: [
            "Wenlan {release} 提供经过公证的 macOS Apple Silicon DMG、Windows x64 桌面安装程序、Linux x64 AppImage 和 .deb，以及 macOS、Linux（x86_64、aarch64；glibc）和 Windows（x86_64）的 headless 运行包。daemon、CLI、MCP server、Claude Code plugin 与 Codex plugin 采用 Apache-2.0；桌面 App crate 仅采用 AGPL-3.0。",
          ],
        },
      ],
      principles: {
        title: "设计原则",
        items: [
          {
            id: "local-first",
            title: "本地优先",
            body: "Wenlan 默认把知识保存在你的电脑。本地或云端模型都可以作为你配置的模型；云端同步和遥测功能由你选择是否开启。",
          },
          {
            id: "human-readable",
            title: "人可阅读",
            body: "Wenlan 会在本地 git 留下易读的 Markdown 文件。本地数据库负责搜索，你也可以直接检查带有来源链接的文件。",
          },
          {
            id: "session-rhythm",
            title: "Session 节奏",
            body: "Wenlan 帮你把有用信息带到下一次 AI 工作：先读取已有页面、保存重要决定，结束时整理交接内容。",
          },
          {
            id: "deliberate-distillation",
            title: "需要时整理成页面",
            body: "在 Wenlan 中，主题积累到足以写成一个页面时，可运行 /wenlan distill 创建有来源的页面。完成模型配置后，也可以选择自动整理页面，并补充更多想法之间的联系。",
          },
        ],
      },
      projectLinksHeading: "开源",
      projectLinks: [
        {
          id: "repository",
          href: "https://github.com/wenlan-app/wenlan",
          label: "GitHub 代码库",
        },
        {
          id: "license",
          href: "https://github.com/wenlan-app/wenlan/blob/main/LICENSE",
          label: "Apache-2.0 授权",
        },
        {
          id: "contributing",
          href: "https://github.com/wenlan-app/wenlan/blob/main/.github/CONTRIBUTING.md",
          label: "贡献指南",
        },
        {
          id: "security",
          href: "https://github.com/wenlan-app/wenlan/blob/main/.github/SECURITY.md",
          label: "安全政策",
        },
      ],
      help: {
        eyebrow: "帮助",
        bodyPrefix: "Bugs 和 feature requests 请使用 GitHub Issues。Vulnerabilities 请遵循",
        securityLink: {
          id: "security-reporting-guide",
          href: "/docs/security",
          label: "安全报告指南",
        },
        bodySuffix: "。",
      },
      cta: {
        primary: { id: "get-started", href: "/docs/get-started", label: "开始使用" },
        secondary: {
          id: "github",
          href: "https://github.com/wenlan-app/wenlan",
          label: "在 GitHub 查看",
        },
      },
      schema: {
        name: "关于 Wenlan",
        description:
          "让文档保持最新，把规则和技能同步到智能体读取的文件。把笔记和记忆整理成可追溯来源的页面，在下次对话中沿用之前的成果。",
      },
    },
  },
  links: {
    status: "translated",
    sourceHash: "4fd29a2bf2a7ee61a3edd2da63bd58ae2b3d4f5e209826512d8136aaba436075",
    content: {
      seo: {
        title: "文澜链接：安装、GitHub 与文档",
        description:
          "所有文澜官方链接都在这里：下载 App、阅读文档、查看指南，以及在 GitHub 和 npm 找到文澜。",
      },
      breadcrumbs: {
        home: "Wenlan",
        current: "链接",
      },
      hero: {
        eyebrow: "链接",
        title: "所有文澜官方链接。",
        description:
          "下载、文档、指南和代码都在这一个页面，bio 里的链接不会带你到过时的地方。",
      },
      links: [
        {
          id: "download",
          href: "/download",
          label: "下载 Wenlan",
          description: "macOS、Windows、Linux 的桌面版与 headless 版本。",
        },
        {
          id: "get-started",
          href: "/docs/get-started",
          label: "新手上路指南",
          description: "几分钟内完成安装、连接 AI 工具并验证。",
        },
        {
          id: "learn",
          href: "/learn",
          label: "学习指南：AI 知识库",
          description: "AI 工作与记忆的 source-backed LLM wiki 指南。",
        },
        {
          id: "docs",
          href: "/docs",
          label: "说明文档",
          description: "参考资料、设置与产品功能总览。",
        },
        {
          id: "about",
          href: "/about",
          label: "关于文澜",
          description: "文澜为什么存在，以及是谁在打造它。",
        },
        {
          id: "github",
          href: "https://github.com/wenlan-app/wenlan",
          label: "GitHub：wenlan-app/wenlan",
          description: "源代码、议题与版本发布。Apache-2.0。",
        },
        {
          id: "npm",
          href: "https://www.npmjs.com/package/wenlan",
          label: "npm：wenlan",
          description: "从 npm 安装 CLI 与 MCP server。",
        },
      ],
      footnote: "只收录官方链接。这里的每一站都在 wenlan.app、github.com/wenlan-app 或 npmjs.com 上。",
    },
  },
  docs: {
    status: "translated",
    sourceHash: "95ddbe61569edb335dc5b946b0c704a18310184a736db1bbf85fe02c36aa5db2",
    content: {
      seo: {
        title: "文澜 Wenlan 文档：安装、工作流程与参考",
        description:
          "安装 Wenlan，学习 AI 工作记忆循环：从安装、连接到 Claude Code、Codex、ChatGPT 等 MCP 客户端，再到理解有来源依据的笔记、引用、检索与更新机制如何配合，让 AI 记住你的工作。包含分步安装指南、客户端接入说明与常见问题解答。",
      },
      breadcrumbs: {
        home: "Wenlan",
        current: "文档",
      },
      hero: {
        eyebrow: "文档",
        title: "开始使用 Wenlan。",
        description:
          "连接 AI 工具，保持文档最新、同步规则和技能，并把笔记整理成可追溯来源的页面。先存下一个决定，再把它找回来。",
      },
      intro: {
        eyebrow: "从这里开始",
        body: "先看入门指南：安装 Wenlan、选好 AI 工具、存下一个决定，再把它找回来。接着读日常用法和核心概念。架构、API、配置、评估、版本和贡献等参考资料，需要时再查。部分进阶参考页面目前仅提供英文。",
      },
      sections: {
        items: [
          {
            id: "start-here",
            title: "从这里开始",
            description: "安装 Wenlan，保存一个决定，再把它找回来，确认配置完成。",
            items: [
              {
                id: "get-started",
                href: "/docs/get-started",
                label: "设置",
                title: "开始使用 Wenlan",
                description:
                  "选择 Claude Code、Codex、ChatGPT 或本地 MCP 工具，按步骤保存并找回第一个决定。",
                meta: "Wenlan 团队 · 更新于 2026 年 10 月 4 日 · 三个步骤",
              },
              {
                id: "product-matrix",
                href: "/docs/product-matrix",
                label: "矩阵",
                title: "选择 Wenlan 的使用方式",
                description:
                  "根据你的工作选择桌面 App、Claude Code／Codex 插件或 MCP 连接方式。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 10 月 26 日 · 2 分钟阅读",
              },
            ],
          },
          {
            id: "after-setup",
            title: "安装之后",
            description:
              "配置完成后，可以了解如何读取重要背景、保存有用信息、检查尚未确认的内容，以及整理工作交接。",
            items: [
              {
                id: "daily-workflow",
                href: "/docs/daily-workflow",
                label: "工作流",
                title: "保存决定，留给下次使用",
                description:
                  "保存决定和原因，再到新的 AI 对话找回，确认不必重新解释。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 10 月 27 日 · 3 分钟阅读",
              },
              {
                id: "capture-quality",
                href: "/docs/capture-quality",
                label: "捕捉",
                title: "捕捉质量",
                description:
                  "了解 Wenlan 中哪些内容值得保存：长期有效的事实、决定、经验、注意事项、修正和项目背景。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 6 月 24 日 · 5 分钟阅读",
              },
              {
                id: "review-and-trust",
                href: "/docs/review-and-trust",
                label: "信任",
                title: "检查与信任",
                description:
                  "查看 Wenlan 中待确认或彼此矛盾的内容，并了解如何确认、拒绝或让 Wenlan 忘记记录。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 6 月 24 日 · 5 分钟阅读",
              },
              {
                id: "core-concepts",
                href: "/docs/core-concepts",
                label: "概念",
                title: "理解记忆、Wiki 与 Brief",
                description:
                  "用一个项目例子，认识单条记忆、附来源的 Wiki 页面与接续工作的 Brief。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 10 月 26 日 · 3 分钟阅读",
              },
              {
                id: "rules-and-skills",
                href: "/docs/rules-and-skills",
                label: "规则和技能",
                title: "让规则和技能保持同步",
                description:
                  "在一个 AI 工具里改规则或加技能，Wenlan 会带到其他工具。了解哪些会自动同步、哪些会先问你，以及怎么撤销。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 12 月 23 日 · 4 分钟阅读",
              },
            ],
          },
          {
            id: "reference",
            title: "参考资料",
            description:
              "需要时再查阅的技术资料，包括命令、配置、API、架构、数据和故障排查。",
            items: [
              {
                id: "memory-types",
                href: "/docs/memory-types",
                label: "记忆",
                title: "Wenlan Memory 类型与 memory_type 值",
                description:
                  "根据内容日后的用途，选择 identity、preference、decision、lesson、gotcha 或 fact。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 7 月 10 日 · 5 分钟阅读",
              },
              {
                id: "glossary",
                href: "/docs/glossary",
                label: "术语表",
                title: "术语表",
                description:
                  "查询 Wenlan 常用词汇，包括记忆、交接、笔记、工作空间、daemon、MCP、本地索引和来源记录。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 10 月 27 日 · 5 分钟阅读",
              },
              {
                id: "architecture",
                href: "/docs/architecture",
                label: "架构",
                title: "架构",
                description:
                  "了解 Wenlan 如何通过一个本地服务连接各工具，并由 wenlan-core 负责搜索。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 10 月 27 日 · 7 分钟阅读",
              },

              {
                id: "commands",
                href: "/docs/commands",
                label: "命令参考",
                title: "Commands 与 Tools",
                description:
                  "查阅 Wenlan 在 Claude Code、Codex 中的 plugin 命令、CLI 命令和 MCP tools。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 12 月 23 日 · 5 分钟阅读",
              },
              {
                id: "claude-code-plugin",
                href: "/docs/claude-code-plugin",
                label: "插件",
                title: "安装 Claude Code 插件",
                description:
                  "安装 Wenlan 插件、检查连接，再通过一次保存与找回确认 Claude Code 能使用你的资料。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 10 月 27 日 · 2 分钟阅读",
              },
              {
                id: "cli-and-service",
                href: "/docs/cli-and-service",
                label: "CLI 管理",
                title: "Wenlan CLI 命令与 Service 管理",
                description:
                  "使用 CLI 配置 Wenlan、检查服务状态、运行诊断、搜索记忆或连接 MCP 工具。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 12 月 23 日 · 5 分钟阅读",
              },
              {
                id: "updates-and-uninstall",
                href: "/docs/updates-and-uninstall",
                label: "生命周期",
                title: "更新与卸载",
                description:
                  "更新 Wenlan、确认服务与 AI 工具仍能连接，并在保留数据的情况下移除程序。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 10 月 27 日 · 3 分钟阅读",
              },
              {
                id: "upgrade-notes",
                href: "/docs/upgrade-notes",
                label: "升级",
                title: "升级注意事项",
                description:
                  "查看 Wenlan 特定版本的命令与设置变更；常规更新步骤另见更新指南。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 12 月 23 日 · 2 分钟阅读",
              },
              {
                id: "packages-and-registries",
                href: "/docs/packages-and-registries",
                label: "Packages 包",
                title: "Packages 与 Registries",
                description:
                  "了解 Wenlan 各包名分别对应插件、运行环境、MCP connector、Rust crates 和下载文件。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 6 月 24 日 · 4 分钟阅读",
              },
              {
                id: "platforms",
                href: "/docs/platforms",
                label: "平台",
                title: "平台支持",
                description:
                  "了解 Wenlan 在 macOS、Linux 和 Windows 上的服务管理、数据位置、模型选项，以及 Docker/VM 限制。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 12 月 23 日 · 5 分钟阅读",
              },
              {
                id: "http-api",
                href: "/docs/http-api",
                label: "API 参考",
                title: "HTTP API 参考",
                description:
                  "了解 CLI、MCP connector、插件和本地工具如何调用本地 daemon 的 HTTP API。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 6 月 24 日 · 5 分钟阅读",
              },
              {
                id: "api-examples",
                href: "/docs/api-examples",
                label: "API 示例",
                title: "API 示例",
                description:
                  "需要从程序调用 Wenlan 时，参考本地 daemon HTTP API 示例。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 6 月 24 日 · 6 分钟阅读",
              },
              {
                id: "typed-clients",
                href: "/docs/typed-clients",
                label: "Types 参考",
                title: "Typed Clients 类型客户端",
                description:
                  "Rust 工具若要调用本地 daemon，可以使用 wenlan-types，避免手动处理 JSON 格式。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 6 月 24 日 · 4 分钟阅读",
              },
              {
                id: "spaces",
                href: "/docs/spaces",
                label: "Spaces 管理",
                title: "Spaces 空间",
                description:
                  "分开工作、个人、客户和项目的记忆，并了解 Wenlan 如何选择当前使用的空间。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 10 月 27 日 · 6 分钟阅读",
              },
              {
                id: "teams",
                href: "/docs/teams",
                label: "团队",
                title: "和团队共用 Wenlan",
                description:
                  "为团队开一个 Wenlan，选择要分享的页面、规则和技能，队友就能在 Wenlan 或自己的 AI 工具里阅读。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 12 月 23 日 · 4 分钟阅读",
              },
              {
                id: "knowledge-graph",
                href: "/docs/knowledge-graph",
                label: "Graph 图谱",
                title: "查看知识图谱",
                description:
                  "在 Wenlan 查看人物、项目与工具之间的关系，并分清图谱连接和 Wiki 的来源引用。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 10 月 27 日 · 2 分钟阅读",
              },
              {
                id: "source-backed-pages",
                href: "/docs/source-backed-pages",
                label: "笔记",
                title: "创建与更新 Wiki 页面",
                description:
                  "了解来源如何支持页面、哪些变更会自动更新，以及哪些需要你审核。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 10 月 27 日 · 4 分钟阅读",
              },
              {
                id: "import-and-portability",
                href: "/docs/import-and-portability",
                label: "可移植性",
                title: "Import 与 Portability",
                description:
                  "将选定的背景资料导入 Wenlan，并了解如何在 daemon 之外使用易读文件。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 6 月 24 日 · 5 分钟阅读",
              },
              {
                id: "local-git-history",
                href: "/docs/local-git-history",
                label: "版本",
                title: "页面修订与自管 Git 历史",
                description:
                  "查看文澜内置的页面修订；需要文件版本管理时，再自行管理 Markdown 的 Git 历史。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 10 月 27 日 · 2 分钟阅读",
              },
              {
                id: "models-and-keys",
                href: "/docs/models-and-keys",
                label: "模型",
                title: "Models 与 Keys",
                description:
                  "了解搜索模型与可选的语言模型，选择设备内、本地服务或云端供应商来整理知识。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 10 月 27 日 · 5 分钟阅读",
              },
              {
                id: "advanced-retrieval",
                href: "/docs/advanced-retrieval",
                label: "Retrieval 检索",
                title: "进阶搜索原理与评估",
                description:
                  "了解 Wenlan 如何搜索记忆、Wiki 页面与关联，以及如何核对结果与比较实验。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 10 月 27 日 · 2 分钟阅读",
              },
              {
                id: "experimental-flags",
                href: "/docs/experimental-flags",
                label: "Experiments 实验",
                title: "实验功能开关",
                description:
                  "查询 Wenlan 部分实验开关的默认值、作用与停用方式，并用隔离数据测试。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 12 月 23 日 · 2 分钟阅读",
              },
              {
                id: "data-and-privacy",
                href: "/docs/data-and-privacy",
                label: "本地控制",
                title: "Wenlan 本地数据与隐私",
                description:
                  "查看 Wenlan 将工作记忆存在哪里、哪些内容留在本地，以及使用云端模型时哪些提示可能发送给服务商。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 10 月 27 日 · 7 分钟阅读",
              },
              {
                id: "backup-and-migration",
                href: "/docs/backup-and-migration",
                label: "备份",
                title: "备份与迁移",
                description:
                  "一起备份 Wenlan 的可读文件与数据库；恢复后核对服务与已知资料，再继续使用。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 10 月 27 日 · 2 分钟阅读",
              },
              {
                id: "configuration",
                href: "/docs/configuration",
                label: "配置",
                title: "Wenlan 设置",
                description:
                  "分清 Wenlan 的 Space、AI 工具连接、后台服务与模型设置分别在哪里调整。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 10 月 27 日 · 2 分钟阅读",
              },
              {
                id: "environment-variables",
                href: "/docs/environment-variables",
                label: "Config 变量",
                title: "环境变量",
                description:
                  "查询 Wenlan 常用环境变量的用途、默认值，以及应将设置应用到哪个进程。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 10 月 27 日 · 2 分钟阅读",
              },
              {
                id: "mcp-clients",
                href: "/docs/mcp-clients",
                label: "MCP 连接",
                title: "连接 AI 工具",
                description:
                  "为 Claude Code、Codex 或其他 AI 工具选择 Wenlan 插件、本地 MCP 或网页连接，并核对能否读到指定资料。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 10 月 27 日 · 5 分钟阅读",
              },
              {
                id: "agent-profiles",
                href: "/docs/agent-profiles",
                label: "Agents 管理",
                title: "Wenlan Agent Profiles 与 Client Attribution",
                description:
                  "查看哪个 AI 工具写入了记忆，并管理工具名称、信任状态和启用状态。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 7 月 10 日 · 4 分钟阅读",
              },
              {
                id: "troubleshooting",
                href: "/docs/troubleshooting",
                label: "修复",
                title: "故障排查",
                description:
                  "根据 Wenlan 连接失败、命令消失或找不到记忆的症状，检查原因并确认修复结果。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 10 月 27 日 · 2 分钟阅读",
              },
              {
                id: "diagnostics-and-issue-reports",
                href: "/docs/diagnostics-and-issue-reports",
                label: "诊断",
                title: "收集诊断与反馈问题",
                description:
                  "收集 Wenlan 版本、复现步骤与诊断结果，隐去私人数据后再反馈问题。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 10 月 27 日 · 2 分钟阅读",
              },
              {
                id: "faq",
                href: "/docs/faq",
                label: "常见问题",
                title: "FAQ 常见问题",
                description:
                  "简短回答安装 Wenlan 前后常见的问题。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 6 月 24 日 · 4 分钟阅读",
              },
            ],
          },
          {
            id: "project",
            title: "项目",
            description:
              "提供给想了解、开发或参与 Wenlan 的项目信息。",
            items: [
              {
                id: "security",
                href: "/docs/security",
                label: "安全",
                title: "安全与报告",
                description:
                  "私下报告 Wenlan 安全漏洞、遮盖诊断信息，并了解本地 daemon 的安全范围。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 10 月 27 日 · 4 分钟阅读",
              },
              {
                id: "evaluation",
                href: "/docs/evaluation",
                label: "评估",
                title: "Evaluation 评估",
                description:
                  "了解 Wenlan 公开的搜索数据如何生成、代表什么，以及它们没有承诺什么。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 6 月 24 日 · 6 分钟阅读",
              },
              {
                id: "desktop-app",
                href: "/docs/desktop-app",
                label: "桌面版",
                title: "使用 Wenlan 桌面 App",
                description:
                  "在 Wenlan 桌面 App 添加资料、阅读与编辑 Wiki、查看来源，并审核更新。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 12 月 23 日 · 3 分钟阅读",
              },
              {
                id: "changelog",
                href: "/docs/changelog",
                label: "版本",
                title: "Wenlan Changelog 与版本记录",
                description:
                  "查看 Wenlan 当前版本、已发布的改动，以及正式版本和主分支未发布工作的区别。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 12 月 23 日 · 5 分钟阅读",
              },
              {
                id: "releases-and-versioning",
                href: "/docs/releases-and-versioning",
                label: "发布",
                title: "Releases 与 Versioning",
                description:
                  "了解 Wenlan 合并的代码如何成为正式版本、包版本、可执行文件、npm 包和 crates。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 6 月 24 日 · 5 分钟阅读",
              },
              {
                id: "roadmap",
                href: "/docs/roadmap",
                label: "路线图",
                title: "确认功能是否已发布",
                description:
                  "分清楚已发布、开发中与提案，确认功能是否在你安装的版本里。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 10 月 26 日 · 1 分钟阅读",
              },
              {
                id: "project-scope",
                href: "/docs/project-scope",
                label: "范围",
                title: "Project Scope 项目范围",
                description:
                  "了解 Wenlan 的用途与刻意不处理的范围，判断它是否适合你的 AI 工作。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 6 月 24 日 · 5 分钟阅读",
              },
              {
                id: "build-from-source",
                href: "/docs/build-from-source",
                label: "开发",
                title: "从 Source Build",
                description:
                  "从公开代码仓库构建 Wenlan daemon、CLI、MCP server、共享类型、核心程序库和插件。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 6 月 24 日 · 5 分钟阅读",
              },
              {
                id: "testing-and-ci",
                href: "/docs/testing-and-ci",
                label: "质量",
                title: "Testing 与 CI",
                description:
                  "了解 Wenlan 哪些检查在本地运行、哪些由 GitHub Actions 执行，以及哪些评估需要人工进行。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 6 月 24 日 · 5 分钟阅读",
              },
              {
                id: "development-conventions",
                href: "/docs/development-conventions",
                label: "开发惯例",
                title: "Development Conventions 开发惯例",
                description:
                  "查看维护 Wenlan daemon、CLI、MCP connector、共享类型和核心代码时遵循的规则。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 6 月 24 日 · 5 分钟阅读",
              },
              {
                id: "contributing",
                href: "/docs/contributing",
                label: "开源贡献",
                title: "Contributing 贡献",
                description:
                  "了解如何为 Wenlan 提交有用的错误报告、文档、评估案例和代码修改。",
                meta: "Qi-Xuan Lu · 更新于 2026 年 6 月 24 日 · 5 分钟阅读",
              },
            ],
          },
        ],
      },
      cta: {
        eyebrow: "已经安装了？",
        title: "把 memory loop 变成习惯。",
        body: "先从 daily workflow 开始；需要 commands、MCP setup 或 repair steps 时，再使用 reference docs。",
        primary: { id: "daily-workflow", href: "/docs/daily-workflow", label: "每日工作流程" },
        secondary: {
          id: "github",
          href: "https://github.com/wenlan-app/wenlan",
          label: "GitHub",
        },
      },
      schema: {
        name: "Wenlan 文档",
        description: "Wenlan 这套 source-backed AI 工作 LLM wiki 的产品文档。",
      },
    },
  },
  getStarted: {
    status: "translated",
    sourceHash: "4d542a3fdcb862374074f868e9c26b94c3b797bb7a3c6ae4a66440cb90f1765d",
    content: {
      seo: {
        title: "安装文澜 Wenlan：Claude Code、Codex、ChatGPT 与 MCP",
        description: "安装 Wenlan，连接你平时用的 AI，再试着保存并找回一个决定。选一种工具就好，不用全部设置。"
      },
      breadcrumbs: {
        home: "Wenlan",
        docs: "文档"
      },
      hero: {
        eyebrow: "开始使用",
        title: "先用 Wenlan 保存一个决定。",
        description: "安装 Wenlan，连接你平时用的 AI，再试着保存并找回一个决定。选一种工具就好，不用全部设置。",
        meta: [
          "Wenlan 团队",
          "更新于 2026 年 10 月 4 日",
          "三个步骤"
        ],
        setupPathLabel: "设置路径",
        setupPathItems: [
          "安装 Wenlan",
          "连接一个 AI 工具",
          "保存并找回决定"
        ]
      },
      steps: [
        {
          id: "install-runtime",
          number: "01",
          title: "安装并打开 Wenlan",
          paragraphs: [
            "下载 macOS Apple silicon、Windows x64 或 Linux x64 桌面版，按照首次设置引导完成安装。你的页面和来源会保存在本机的 Wenlan 知识库。",
            "新的知识库会先打开一份入门清单。选好你想从哪里开始，再按步骤做：写一个页面、连接 AI 工具、导入来源，最后问你的 AI 刚保存的内容。",
            "Steep 把来源整理成页面。默认“随叫”，由已连接的 AI 工具在工作时顺手完成，不必配置模型。如果要“自动”，请在设置中选择本地模型，或配置云端模型服务。使用云端处理时，相关内容会发送给该服务商。"
          ],
          commands: [
            "# macOS Apple silicon、Linux 或 Windows x64，需要 Node.js\nnpx -y wenlan setup",
            "# Linux x64 或 ARM64，没有 Node.js 时\ncurl -fsSL https://raw.githubusercontent.com/wenlan-app/wenlan/main/install.sh | bash\nwenlan setup --basic\nwenlan background on\nwenlan status",
            "# Windows x64，没有 Node.js 时：解压 ZIP 并加入 PATH 后\nwenlan setup --basic\nwenlan background on\nwenlan status"
          ],
          ctas: [
            {
              id: "windows-download",
              href: "https://github.com/wenlan-app/wenlan/releases/download/v0.24.10/wenlan-windows-x64.zip",
              label: "下载 Windows x64"
            },
            {
              id: "all-downloads",
              href: "https://github.com/wenlan-app/wenlan/releases/tag/v0.24.10",
              label: "全部 v0.24.10 下载"
            }
          ]
        },
        {
          id: "claude-code-plugin",
          number: "02",
          title: "Claude Code 插件",
          paragraphs: [
            "在 Claude Code 中运行下方前两行，安装 Wenlan 插件。它会加入保存与查找知识的命令，并连接 Wenlan。",
            "如果出现提示，请重启 Claude Code，再运行 /wenlan 检查连接。首次设置可能需要几分钟下载搜索模型。其他功能也都从 /wenlan 开始，后面直接写你想做的事，例如 /wenlan lint。"
          ],
          commands: [
            "/plugin marketplace add wenlan-app/wenlan",
            "/plugin install wenlan@7xuanlu-wenlan",
            "/wenlan"
          ],
          ctas: []
        },
        {
          id: "codex",
          number: "03",
          title: "Codex 设置",
          paragraphs: [
            "先使用上方的命令行方式安装 Wenlan，再在终端中运行这两行，添加 Codex 插件。",
            "安装后打开新的 Codex 对话，输入 $wenlan 检查连接。如果只需要 MCP 工具，也可以改用 wenlan connect codex；这种方式不会添加 Wenlan 的斜杠命令。"
          ],
          commands: [
            "codex plugin marketplace add wenlan-app/wenlan\ncodex plugin add wenlan@7xuanlu-wenlan"
          ],
          ctas: []
        },
        {
          id: "chatgpt-web",
          number: "04",
          title: "ChatGPT、Claude.ai 或 Muse（高级连接）",
          paragraphs: [
            "使用 Claude？在 Claude 的插件目录中就能找到 Wenlan。使用时，电脑上的 Wenlan 要保持打开，并开启“网页访问”。",
            "在 Wenlan 桌面版的设置中找到“网页访问”（Web access），打开开关。如果你有 Space，可以选择共享整个资料库或只共享一个 Space。接着点“添加到 Claude”或“添加到 ChatGPT”；Muse 等其他应用则把 https://relay.wenlan.app/mcp 添加为自定义的 OAuth MCP 连接器。",
            "回到 Wenlan 点“允许”，批准配对请求。如果只共享一个 Space，其他及之后新增的 Space 不会自动分享。使用时请保持 Wenlan 在线；不再需要时，可以在 App 中撤销访问。",
            "远程查询会经过中继服务和 AI 服务商，本机也会记录访问活动。ChatGPT 是自定义连接，并非公开 ChatGPT Apps Directory 上架项目。"
          ],
          commands: [],
          ctas: [
            {
              id: "remote-access",
              href: "/docs/mcp-clients",
              label: "网页访问指南（英文）"
            }
          ]
        },
        {
          id: "other-mcp-clients",
          number: "05",
          title: "Cursor、Claude Desktop 等本地工具",
          paragraphs: [
            "先使用上方的命令行方式安装 Wenlan，再运行对应的连接命令，最后重启你的 AI 工具。",
            "这种方式通过 MCP 连接 Wenlan，不会添加 Claude Code 或 Codex 插件的斜杠命令。",
            "使用桌面版时，在设置的“添加工具”中可以一键连接检测到的工具，包括 Muse Code。"
          ],
          commands: [
            "wenlan connect cursor\n# 或：claude-desktop, vscode, gemini"
          ],
          ctas: []
        },
        {
          id: "try-first",
          number: "03",
          title: "保存一个决定，再开新对话找回来",
          paragraphs: [
            "连接 Claude Code 或 Codex 插件后，试着保存下面这个虚构决定。Claude Code 使用 /wenlan:handoff 和 /wenlan:recall；Codex 使用 /handoff 和 /recall。",
            "保存后，开一段新对话查找这个决定。确认回答保留“只能起草”的限制，也能找到原来保存的记录。保存交接记录与整理成笔记，是两个不同步骤。",
            "本地 MCP 工具可以用普通文字保存再搜索；浏览器远程连接默认只搜索；在“网页访问”打开“搜索和写入”后也能保存。想试搜索，请先在桌面 App 添加笔记或文件，再从 AI 查找。"
          ],
          commands: [
            "1. 保存这个虚构决定：\n/handoff 演示项目：邮件助手可以起草回复，但发出前一定要我批准。",
            "2. 在新对话中查找：\n/recall 演示项目的邮件助手，不用我批准可以做什么？"
          ],
          ctas: [
            {
              id: "daily-workflow",
              href: "/docs/daily-workflow",
              label: "了解日常工作流程（英文）"
            },
            {
              id: "learn",
              href: "/learn",
              label: "看看使用示例"
            }
          ]
        }
      ],
      sidebar: {
        eyebrow: "你会得到",
        items: [
          {
            id: "source-backed-wiki",
            label: "有来源依据的 LLM wiki"
          },
          {
            id: "local-daemon",
            label: "本地 daemon"
          },
          {
            id: "agent-plugins",
            label: "Claude Code + Codex 插件"
          },
          {
            id: "mcp-server",
            label: "本地 + 远程 MCP"
          }
        ]
      },
      schema: {
        name: "开始使用 Wenlan",
        description: "安装 Wenlan，连接你平时用的 AI，再试着保存并找回一个决定。选一种工具就好，不用全部设置。"
      }
    }
  },
  notFound: {
    status: "translated",
    sourceHash: "58391d595516d6d5c9ccfe9b619b16eadab552459334ae9fefd950899b332dc5",
    content: {
      eyebrow: "404",
      title: "这个页面不存在。",
      description:
        "如果你是从链接进入，链接可能已经过期。如果你手动输入 URL，请检查是否有错字。下面是常用起点。",
      primaryCta: "回到首页",
      secondaryCta: "浏览文章",
      popularHeading: "常用目的地",
      popularDestinations: [
        {
          id: "get-started",
          href: "/docs/get-started",
          label: "开始使用",
          description: "安装 Wenlan，并验证第一次本地 memory loop。",
        },
        {
          id: "daily-workflow",
          href: "/docs/daily-workflow",
          label: "每日工作流程",
          description: "在 AI sessions 之间 capture、handoff、distill。",
        },
        {
          id: "ai-work-memory",
          href: "/learn/ai-work-memory",
          label: "AI 工作记忆",
          description: "当 AI sessions 能跨天带着 context，工作会有什么改变。",
        },
        {
          id: "mcp-memory-server",
          href: "/learn/mcp-memory-server",
          label: "MCP 记忆服务器",
          description: "Wenlan 如何通过 MCP 暴露 memory。",
        },
        {
          id: "basic-memory",
          href: "/learn/wenlan-vs-basic-memory",
          label: "Wenlan 与 Basic Memory 对比",
          description: "Markdown knowledge base 与 AI work-session memory layer 的差异。",
        },
        {
          id: "about",
          href: "/about",
          label: "关于",
          description: "项目背景、原则，以及 Wenlan 背后的人。",
        },
      ],
    },
  },
  footer: {
    status: "translated",
    sourceHash: "f9eb9df140ea2ab5d50663e14dedda311267c0cb3db9116bb46a1fba9fe0febb",
    content: {
      ariaLabel: "网站页脚",
      brand: "Wenlan",
      tagline: "免费、开源，在你的电脑上运行。",
      groups: [
        {
          id: "product",
          title: "产品",
          links: [
            { id: "get-started", href: "/docs/get-started", label: "开始使用" },
            { id: "daily-workflow", href: "/docs/daily-workflow", label: "每日工作流程" },
            { id: "capture-quality", href: "/docs/capture-quality", label: "捕捉质量" },
            { id: "core-concepts", href: "/docs/core-concepts", label: "核心概念" },
            { id: "data-and-privacy", href: "/docs/data-and-privacy", label: "数据与隐私" },
            { id: "configuration", href: "/docs/configuration", label: "配置" },
            { id: "updates", href: "/docs/updates-and-uninstall", label: "更新" },
            { id: "platforms", href: "/docs/platforms", label: "平台" },
            { id: "docs", href: "/docs", label: "文档" },
          ],
        },
        {
          id: "learn",
          title: "学习",
          links: [
            { id: "llm-wiki", href: "/learn/distilled-wiki-pages-ai-memory", label: "LLM wiki 导览" },
            { id: "ai-knowledge-base", href: "/learn/source-backed-wiki-pages-ai-work", label: "AI 知识库导览" },
            { id: "tool-selection", href: "/learn/choose-ai-knowledge-base-tool", label: "AI 知识库工具选择" },
            { id: "obsidian", href: "/learn/wenlan-vs-obsidian-ai-memory", label: "Obsidian 与 AI 工作" },
            { id: "claude-code-memory", href: "/learn/claude-code-memory", label: "Claude Code 记忆" },
            { id: "codex-memory", href: "/learn/how-to-give-codex-persistent-memory", label: "Codex 记忆" },
            { id: "shared-memory", href: "/learn/codex-claude-code-shared-memory", label: "Codex 与 Claude Code 共享记忆" },
            { id: "mcp-memory-server", href: "/learn/mcp-memory-server", label: "MCP 记忆服务器" },
          ],
        },
        {
          id: "project",
          title: "项目",
          links: [
            { id: "about", href: "/about", label: "关于" },
            { id: "architecture", href: "/docs/architecture", label: "架构" },
            { id: "evaluation", href: "/docs/evaluation", label: "评估" },
            { id: "changelog", href: "/docs/changelog", label: "更新日志" },
            { id: "roadmap", href: "/docs/roadmap", label: "路线图" },
            { id: "project-scope", href: "/docs/project-scope", label: "项目范围" },
            { id: "security", href: "/docs/security", label: "安全" },
            { id: "github", href: "https://github.com/wenlan-app/wenlan", label: "GitHub" },
            { id: "rss", href: "/feed.xml", label: "RSS 订阅" },
            {
              id: "license",
              href: "https://github.com/wenlan-app/wenlan/blob/main/LICENSE",
              label: "Apache-2.0",
            },
          ],
        },
      ],
      signature: {
        brand: "Wenlan",
        tagline: "LLM wiki",
        builtByPrefix: "作者",
        author: "Qi-Xuan Lu",
        authorUrl: "https://github.com/7xuanlu",
      },
    },
  },
} as const satisfies CoreContent;
