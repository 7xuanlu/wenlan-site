import type { CoreContent } from "./schema";

export const zhTWContent = {
  chrome: {
    status: "translated",
    sourceHash: "bda0fd8a846d006539eab9c685b3be1e51df3f019c837c06e79900eb774faa57",
    content: {
      skipLinkLabel: "跳到主要內容",
      breadcrumbAriaLabel: "麵包屑",
    },
  },
  home: {
    status: "translated",
    sourceHash: "e2279b6796aa89482c1647feb177c292cdc0a1ae3e224cf3851f5a4aa7a62bae",
    content: {
      seo: {
        title: "文瀾 Wenlan｜AI 記憶、技能和知識庫，開源，個人和團隊都能用",
        description:
          "文瀾 Wenlan · 告訴一個 AI 代理，其他的也都知道。Wenlan 記得你的決定，讓文件保持最新、附上出處，並把規則和技能同步給你的 AI 代理。",
      },
      nav: {
        schemaName: "Wenlan 文瀾網站導覽",
        brand: "Wenlan 文瀾",
        githubAriaLabel: "在 GitHub 查看 Wenlan",
        themeToggle: {
          lightLabel: "切換到淺色主題",
          darkLabel: "切換到深色主題",
        },
        links: [
          { id: "download", href: "/download", label: "下載" },
          { id: "docs", href: "/docs", label: "文件" },
          { id: "learn", href: "/learn", label: "學習" },
          { id: "about", href: "/about", label: "關於" },
          { id: "github", href: "https://github.com/wenlan-app/wenlan", label: "GitHub" },
        ],
      },
      hero: {
        title: "Wenlan 文瀾",
        description:
          "保存有用決策，整理出有來源的筆記，再透過已連接的 AI 工具找回。",
        primaryCta: { id: "download", href: "/download", label: "下載" },
        secondaryCta: {
          id: "github",
          href: "https://github.com/wenlan-app/wenlan",
          label: "在 GitHub 查看",
        },
        metaText: [
          { id: "agent-plugins", label: "Claude Code + Codex 外掛" },
          { id: "chatgpt-mcp", label: "ChatGPT 透過遠端 MCP" },
          { id: "local-daemon", label: "本地 daemon" },
        ],
        metaLinks: [
          {
            id: "llm-wiki",
            href: "/learn/distilled-wiki-pages-ai-memory",
            label: "LLM Wiki 是什麼？",
          },
          {
            id: "ai-knowledge-base",
            href: "/learn/source-backed-wiki-pages-ai-work",
            label: "如何建立有來源的 AI 知識庫？",
          },
          {
            id: "ai-knowledge-base-tool",
            href: "/learn/choose-ai-knowledge-base-tool",
            label: "如何挑選 AI 知識庫工具？",
          },
        ],
      },
      demo: {
        title: "Wenlan 產品介紹",
        playLabel: "播放 Wenlan 產品介紹",
      },
      download: {
        eyebrow: "下載",
        title:
          "下\u2060載\u2060適\u2060合\u2060你\u2060系\u2060統\u2060的 Wenlan。",
        description:
          "Wenlan v0.24.10 提供 Windows x64、macOS Apple silicon 與 Linux x64 桌面版，以及 Windows、macOS、Linux 的 headless runtime 套件。",
        stableLabel: "穩定版",
        releaseNotesLabel: "版本說明",
        packageIncludesLabel: "內含 CLI、daemon 與 MCP connector",
        recommendation: {
          label: "推薦給這台裝置",
          fallbackTitle: "選擇正確版本",
          fallbackDescription: "瀏覽器無法辨識這台裝置支援的桌面版本。",
          fallbackActionLabel: "查看全部下載",
          allDownloadsLabel: "全部下載與安裝步驟",
          architectureNote: "下載前請確認作業系統與處理器架構。",
        },
        platforms: [
          {
            id: "windows-desktop-x64",
            name: "Wenlan 桌面版",
            architecture: "Windows · x64",
            description:
              "在桌面 App 閱讀、整理筆記與文件。",
            actionLabel: "下載 Windows 版",
            packageIncludesLabel: "桌面 App · 內建 runtime",
            guideLabel: "開啟桌面版安裝指南",
            setupSteps: [
              "下載並執行 x64 setup 安裝檔。",
              "如果出現 SmartScreen，依次選擇更多資訊與仍要執行。",
              "開啟 Wenlan；App 會啟動內建 daemon，並提供連接偵測到的 AI 用戶端。",
              "查看 App 狀態，或執行 wenlan doctor 驗證本地 runtime。",
            ],
          },
          {
            id: "windows-x64",
            name: "Windows 執行環境",
            architecture: "x64 · 無介面",
            description:
              "完整原生套件，包含 ONNX Runtime 與供支援 GPU 使用的 Vulkan loader。不\u2060需\u2060要 WSL 或 Rust toolchain。",
            actionLabel: "下載 Windows runtime",
            setupSteps: [
              "下載並解壓縮 ZIP，保留所有檔案在同一個目錄。",
              "把解壓縮後的目錄加入 PATH。",
              "開啟新的終端機並執行 wenlan doctor。",
            ],
          },
          {
            id: "macos-arm64",
            name: "Wenlan 桌面版",
            architecture: "macOS · Apple silicon 桌面版",
            description: "在桌面 App 閱讀、整理筆記與文件。",
            actionLabel: "下載 macOS 版",
            packageIncludesLabel: "桌面 App · 內含本地 runtime",
            guideLabel: "開啟安全安裝指南",
            setupSteps: [
              "下載 DMG，並將 Wenlan 拖入 Applications。",
              "從 Applications 開啟 Wenlan，並確認它能連接本地 daemon。",
              "若安裝失敗，請使用可檢查的安全安裝指南驗證確切 GitHub release。",
            ],
          },
          {
            id: "macos-runtime-arm64",
            name: "macOS 執行環境",
            architecture: "Apple silicon · 無介面",
            description: "CLI、daemon 與 MCP connector；本地 model 路徑支援 Metal。",
            actionLabel: "下載 macOS runtime",
            setupSteps: [
              "下載並解壓縮 TAR.GZ。",
              "把執行檔移到 PATH 內的目錄。",
              "執行 wenlan doctor 驗證本地 runtime。",
            ],
          },
          {
            id: "linux-appimage-x64",
            name: "Wenlan 桌面版",
            architecture: "Linux · x64 · AppImage 版",
            description:
              "在桌面 App 閱讀、整理筆記與文件。需要 glibc 2.39 以上，例如 Ubuntu 24.04 或 Fedora 40。",
            actionLabel: "下載 Linux 版",
            packageIncludesLabel: "桌面 App · 內建 runtime",
            guideLabel: "開啟 Linux 安裝指南",
            setupSteps: [
              "下載 AppImage，並讓它可以執行：chmod +x Wenlan_*.AppImage",
              "開啟它；App 會啟動內建 daemon，並提供連接偵測到的 AI 用戶端。",
              "如果打不開，請確認系統有 glibc 2.39 以上與 WebKitGTK 4.1。",
            ],
          },
          {
            id: "linux-deb-x64",
            name: "Wenlan 桌面版",
            architecture: "Linux · x64 · .deb 套件",
            description:
              "同一個桌面 App 的 .deb 套件，適用 Debian 13 與 Ubuntu 24.04 以上。",
            actionLabel: "下載 .deb",
            packageIncludesLabel: "桌面 App · 內建 runtime",
            guideLabel: "開啟 Linux 安裝指南",
            setupSteps: [
              "下載 .deb 套件。",
              "安裝：sudo apt install ./Wenlan_*_amd64.deb",
              "從應用程式選單開啟 Wenlan；App 會啟動內建 daemon，並提供連接偵測到的 AI 用戶端。",
            ],
          },
          {
            id: "linux-x64",
            name: "Linux 執行環境",
            architecture: "x64 · glibc",
            description: "適用於常見 x86_64 Linux 系統的預編譯 runtime。",
            actionLabel: "下載 Linux x64",
            setupSteps: [
              "下載並解壓縮 TAR.GZ。",
              "把執行檔移到 PATH 內的目錄。",
              "執行 wenlan doctor 驗證本地 runtime。",
            ],
          },
          {
            id: "linux-arm64",
            name: "Linux 執行環境",
            architecture: "ARM64 · glibc",
            description: "適用於 aarch64 Linux 系統的預編譯 runtime。",
            actionLabel: "下載 Linux ARM64",
            setupSteps: [
              "下載並解壓縮 TAR.GZ。",
              "把執行檔移到 PATH 內的目錄。",
              "執行 wenlan doctor 驗證本地 runtime。",
            ],
          },
        ],
        setup: {
          title: "安裝並驗證",
          description: "使用引導式安裝，或依照平台的完整步驟操作。",
          command: "npx -y wenlan setup",
          guideLabel: "開啟安裝指南",
        },
        page: {
          seo: {
            title: "下載文瀾 Wenlan：Windows、macOS 與 Linux 版",
            description:
              "下載 Wenlan 桌面 App（Windows x64、macOS Apple silicon、Linux x64），或安裝支援 Windows、macOS 與 Linux 的 headless CLI、本地 daemon 與 MCP connector：從 GitHub 正式發布頁取得版本，驗證後連接你的 AI 工具。",
          },
          breadcrumbs: {
            home: "首頁",
            current: "下載",
          },
          eyebrow: "Wenlan 本地執行環境",
          title: "下載 Wenlan",
          description:
            "下載桌面版，開啟 Wenlan，開始加入筆記與文件。",
          buildsTitle: "選擇你的版本",
          buildsDescription: "桌面版支援 Windows x64、macOS Apple silicon 與 Linux x64。指令列版本見下方。",
          verifyTitle: "安裝或連線遇到問題？",
          verifyDescription:
            "使用診斷指令檢查本機服務，查看結果與建議的處理步驟。",
          releaseSourceLabel: "版本說明",
          setupGuideLabel: "閱讀完整安裝指南",
          getStartedLabel: "查看開始使用指南",
          nextTitle: "安裝後，從這裡開始",
          nextDescription:
            "開啟 Wenlan，完成首次設定，接著加入一則筆記或一份文件。",
        },
      },
      useCases: {
        eyebrow: "使用場景",
        title: "給 code、客戶工作、研究用的\nLLM wiki。",
        description:
          "Wenlan 把 repo 事實、客戶限制、source trails 和學習資料變成 agent 能簡報、召回、交接的 source-cited 筆記。",
        evidenceLabel: "Agent 可引用的筆記",
        outcomeLabel: "可引用筆記",
        actionsLabel: "Agent 動作",
        index: {
          title: "Wenlan Wiki 索引",
          activeViewLabel: "目前視圖",
          pagesTitle: "Agent 可引用的筆記",
          pagesLabel: "筆記",
          sourcesLabel: "來源",
          statusLabel: "狀態",
          sourceBackedLabel: "有來源",
          citationLabel: "Agent 引用",
          citingLabel: "引用中的筆記",
        },
        scenarios: [
          {
            id: "dev-codebase",
            label: "Dev / codebase 工作",
            railLabel: "程式",
            summary: "會持續更新的工程文件",
            lead: "維護工程師真的會更新的 codebase 文件。",
            body: "Wenlan 可以把 repo 事實整理成有來源的工程筆記：架構地圖、runbook、migration plan、integration note、debugging log。更新情況取決於已設定的處理流程與來源變更。",
            evidence: [
              {
                id: "architecture",
                label: "架構地圖",
                detail: "服務邊界、資料流、owner、runtime constraints，以及會隨程式碼改變的 diagrams。",
              },
              {
                id: "failed-paths",
                label: "操作手冊",
                detail: "如何重現、release、rollback、監控或操作系統，不必再問上一位工程師。",
              },
              {
                id: "dependency-research",
                label: "Migration 計畫",
                detail: "Schema 變更、API migration、rollout 階段、blocked paths，以及跨 session 的 cleanup tasks。",
              },
              {
                id: "open-threads",
                label: "整合筆記",
                detail: "Dependency quirks、版本限制、adapter decisions，以及連到 source docs 的 upstream issues。",
              },
            ],
            outcome: "下一個 agent 可以開啟工程筆記，檢查它的來源。",
          },
          {
            id: "product-customers",
            label: "Product / 客戶工作",
            railLabel: "客戶工作",
            summary: "通話、限制、proposal",
            lead: "讓下一份 proposal 帶著客戶 context 開始。",
            body:
              "下一份 proposal 前，產品團隊、顧問與自由工作者可以召回客戶反對點、client constraint，以及真正改變方案的取捨。",
            evidence: [
              {
                id: "customer-voice",
                label: "客戶反對點",
                detail: "訪談、support、業務溝通中反覆出現的需求和反對理由。",
              },
              {
                id: "client-constraints",
                label: "Client 限制",
                detail: "每個 client space 的品牌、預算、審批、法務或交付限制。",
              },
              {
                id: "decision-rationale",
                label: "Proposal 取捨",
                detail: "為什麼某個 roadmap、proposal 或 pricing 取捨勝過其他選項。",
              },
              {
                id: "follow-up-threads",
                label: "後續 owner",
                detail: "下一次會議前要追的問題、承諾的下一步，以及負責人。",
              },
            ],
            outcome: "下一份 proposal 從客戶反對點、限制、取捨和 owner 開始。",
          },
          {
            id: "research-writing",
            label: "Research / 寫作",
            railLabel: "研究",
            summary: "sources、有引用的筆記、下一版 outline",
            lead: "把研究脈絡變成可引用的筆記。",
            body: "Papers、docs、transcripts 和 links 堆起來後，下一稿可以從可信 quote、待重查 claim，以及有引用的 outline 接續。",
            evidence: [
              {
                id: "trusted-sources",
                label: "可信 quote",
                detail: "你已經決定信任的 papers、docs、transcripts 和 links。",
              },
              {
                id: "comparison-notes",
                label: "比較 note",
                detail: "工具、主張或標準之間哪裡改變，並保留完整 source trail。",
              },
              {
                id: "outline-decisions",
                label: "下一稿 outline",
                detail: "下一稿要延續的論點、段落順序和開放問題。",
              },
              {
                id: "stale-claims",
                label: "待重查 claim",
                detail: "放進公開文案前，需要重新確認的事實。",
              },
            ],
            outcome: "寫作從有引用的 working page 接續，而不是從一堆 tabs 重開。",
          },
          {
            id: "learning-study",
            label: "學習與讀書",
            railLabel: "學習",
            summary: "概念、前置知識、複習",
            lead: "把讀書 session 變成能教下一次的筆記。",
            body: "終於想通的解釋會變成概念筆記，前置知識也連結好，下一次 session 是在複習理解，而不是回頭滑聊天記錄。",
            evidence: [
              {
                id: "concept-pages",
                label: "概念筆記",
                detail: "那個終於說通的解釋，連同讓它成立的來源一起留下。",
              },
              {
                id: "prerequisite-links",
                label: "前置連結",
                detail: "每個概念建立在什麼之上，先連好，讓知識缺口在造成代價前現形。",
              },
              {
                id: "review-notes",
                label: "複習筆記",
                detail: "上次哪裡想錯，以及修正它的那個更正。",
              },
              {
                id: "study-plan",
                label: "讀書計畫",
                detail: "接下來該讀什麼，依你已掌握的前置知識排序。",
              },
            ],
            outcome: "下一次讀書 session 打開的是概念筆記，不是上週的聊天捲動。",
          },
        ],
      },
      sections: {
        problem: {
          eyebrow: "問題",
          title: "新的 AI session 可能從冷啟動開始。",
          body: "工作已經發生，但 context 可能沒有留下來。決策、修 bug 的教訓和專案直覺可能困在舊聊天裡，沒有幫到下一個 agent。",
          note: "少了一次 handoff，下一段對話可能就會重跑上一段工作。",
        },
        solution: {
          eyebrow: "Wenlan 帶來什麼",
          title: "讓這次的工作，下次接得上。",
          body: "完成設定後，Wenlan 可以在工作發生時捕捉決策、教訓和下一步，並在下一個 agent 開始時提供 handoff。",
          note: "下一段對話可以先讀交接紀錄，再決定要查哪些來源，不必只靠回想之前聊過什麼。",
          visualLabels: {
            start: "開始",
            capture: "捕捉",
            handoff: "交接",
            resume: "接續",
          },
        },
        memoryDistillery: {
          eyebrow: "刻意蒸餾",
          title: "Wenlan 把重複出現的 context 變成 LLM wiki。",
          body: "當重複捕捉的內容值得變成可讀的筆記時，執行 /wenlan distill。可選的本地模型或 API key 路徑可以加入背景擷取與筆記更新。",
          note: "已設定的下一次執行可以從有引用的 context 開始，而不是從 transcript 殘留開始。",
          visualLabels: {
            merged: "合併",
            linked: "連結",
            refined: "精煉",
          },
        },
        features: {
          eyebrow: "知識頁面",
          title: "你的 AI 工具共用的地方。",
          body: "整理過的決策與教訓會成為耐用頁面，而不是被埋在聊天記錄裡。它們足夠有組織，agent 能使用；也足夠具體，人可以閱讀。",
          note: "你的工作不再只是 transcript 歷史，而是開始變成專案知識。",
        },
        humanControl: {
          eyebrow: "混合儲存",
          title: "daemon 負責 recall，可讀 artifacts 仍然可檢查。",
          body: "Wenlan 把原始 captures 保存在本地 daemon store 供 retrieval 使用，再投射出你可以開啟、diff、移動的 pages、handoffs 和 status files。",
          note: "Agents 從 daemon recall。你檢查可讀檔案。",
        },
        openSourceCta: {
          eyebrow: "開源",
          title: "拿你自己的專案試試。",
          body: "用桌面版，或只用命令列，再接上你常用的 AI 工具，像 Claude Code、Codex 或 ChatGPT。",
          note: "執行核心與 plugins：Apache-2.0。桌面 App：AGPL-3.0-only。",
          primaryCta: { id: "download", href: "/download", label: "下載" },
          secondaryCta: {
            id: "github",
            href: "https://github.com/wenlan-app/wenlan",
            label: "在 GitHub 查看",
          },
          waitlistHeading: "訂閱 Wenlan 的版本更新。",
          waitlist: {
            successMessage: "訂閱資料已儲存。",
            pendingLabel: "儲存中…",
            submitLabel: "訂閱更新",
            emailLabel: "電子郵件地址",
            purpose: "僅用於 Wenlan 版本更新。",
            emailPlaceholder: "you@example.com",
            fallbackError: "發生錯誤，請再試一次。",
            errors: {
              required: "請輸入電子郵件地址。",
              invalid: "請輸入有效的電子郵件地址。",
              notConfigured: "訂閱功能尚未開放。",
              unknown: "發生錯誤，請再試一次。",
            },
          },
        },
      },
      metrics: {
        eyebrow: "Hybrid retrieval，實測",
        title: "檢索表現，怎麼衡量？",
        description: "兩組獨立測試，分別衡量 Wenlan 的背景內容量與資料找回程度。",
        headers: {
          surface: "表面",
          scope: "範圍",
          result: "結果",
        },
        rows: [
          {
            id: "full-replay",
            surface: "完整重播",
            scope: "LoCoMo · 不使用檢索",
            result: "每次查詢 4,505 tokens / query",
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
          "4,505 與 168 是早期 LoCoMo 的背景內容 token 數，與 LongMemEval 檢索品質分開測量。LME_Oracle 的 MRR 為 0.857；LME_S 的 MRR 為 0.815，來自 N=90 deep-S 測試中 84 筆可評分資料。這些結果不代表回答正確率、通用的 token 節省比例，或與其他產品的比較。",
        link: {
          id: "harness",
          href: "https://github.com/wenlan-app/wenlan/tree/main/crates/wenlan-core/src/eval",
          label: "自己執行 harness。",
        },
      },
      faqs: {
        eyebrow: "常見問題",
        title: "常見問題。",
        items: [
          {
            id: "what-is-wenlan",
            q: "Wenlan 是什麼？",
            a: "Wenlan 是本地 AI 知識庫與 LLM wiki。連接 AI 工具後，可以保存決策並再次找回；整理筆記需要已設定的模型或 AI 工具。使用答案前，仍要核對它引用的來源。",
          },
          {
            id: "built-in-memory",
            q: "Wenlan 和 AI 工具內建的記憶有什麼不同？",
            a: "內建記憶的行為因工具而異，請實際比較匯出、來源、編輯及跨工具存取。Wenlan 把知識留在本地，提供可檢查的筆記，並保留整理筆記時使用的來源紀錄 ID。",
          },
          {
            id: "retrieval-quality",
            q: "怎麼看 Wenlan 的檢索評測？",
            a: "Hybrid retrieval 結合 vector search (BGE-Base-EN-v1.5-Q, 768-dim)、FTS5、reciprocal-rank fusion、knowledge-graph context 和本地 BGE reranker。LME_Oracle 在 500-question snapshot 上是 93.6% Recall@5、0.857 MRR、0.883 NDCG@10。LME_S 在 stratified N=90 deep-S snapshot 上是 87.7% Recall@5、0.815 MRR、0.822 NDCG@10。這些 fixture-specific 分數不代表正確性，也不能證明每個 claim。Eval harness 放在 repo 的 crates/wenlan-core/src/eval/。",
          },
          {
            id: "privacy",
            q: "我的資料是私密的嗎？",
            a: "是。Wenlan 在你的機器上執行，資料庫也存放在本地。預設沒有 cloud sync 或 telemetry。本地 memory setup 不需要模型或 API key。On-device models 或 Anthropic key 只有在你選擇啟用 automatic page distillation、recaps 和更豐富 graph work 時才會使用。",
          },
          {
            id: "memory-mcp",
            q: "Wenlan 只是另一個 memory MCP 嗎？",
            a: "MCP 負責連接 AI 工具。Wenlan 也提供本機知識庫、有來源的筆記、可選的背景整理，以及可查看的知識頁修訂與記憶取代歷程。",
          },
          {
            id: "tools",
            q: "哪些 AI 工具可以搭配 Wenlan？",
            a: "Claude Code 和 Codex 有 Wenlan 外掛；Cursor、Claude Desktop、VS Code、GitHub Copilot、Windsurf、Kimi Code、Muse Code 等本地工具透過 MCP 連接。ChatGPT、Claude.ai、Muse 等瀏覽器工具使用 OAuth 遠端連線：先選擇分享整個資料庫或一個 Space，批准配對時決定只能搜尋或可搜尋和寫入，使用時保持 Wenlan 在線，也能在 App 中撤銷存取。Obsidian 筆記庫則作為來源接入，你原有的筆記只有在你同意後才會被修改。",
          },
          {
            id: "not-notes",
            q: "Wenlan 能取代 Notion 或 Obsidian 嗎？",
            a: "不能。Wenlan 不取代你用來寫作的 App。它可以把 Markdown 檔案、text、可抽取文字的 PDF、資料夾、Obsidian 庫和 Logseq 圖譜登錄為來源。資料夾、筆記庫和圖譜可持續同步，也可只匯入一次。沒有你同意，Wenlan 不會改動你原有的 Obsidian 與 Logseq 筆記；持續同步時會在背景跟進，約每 30 秒檢查一次；Wenlan 自己的筆記仍是 ~/.wenlan/ 底下可讀的 Markdown。",
          },
          {
            id: "setup",
            q: "我要怎麼設定？",
            a: "先安裝 Wenlan，再連接一個 AI 工具。Claude Code 和 Codex 外掛提供 handoff、recall 等指令，其他本地工具則透過 MCP 連接。保存與搜尋紀錄不需要模型 API 金鑰。Steep 把素材整理成頁面：預設「隨叫」，由已連接的 AI 工具整理；也可改用「自動」，由你設定的本地或雲端模型整理。入門指南會帶你完成所選工具的設定。 瀏覽器工具使用 OAuth 網頁存取，需由你批准連線，並選擇分享整個資料庫或一個 Space，也能在 App 中撤銷存取。",
          },
          {
            id: "platforms",
            q: "Wenlan 支援 Windows 或 Linux 嗎？",
            a: "支援。當前預編譯 daemon release 覆蓋 macOS Apple Silicon、Linux (x86_64, aarch64; glibc) 和 Windows (x86_64)。macOS Intel 仍可走 source/dev 路徑，但目前沒有 macOS Intel 預編譯執行環境。Service registration 在 macOS 使用 launchd、Linux 使用 systemd-user、Windows 使用 Task Scheduler (schtasks)。",
          },
          {
            id: "spaces",
            q: "我可以把工作和個人 memory 分開嗎？",
            a: "可以。Memories、pages 和 recalls 都屬於一個 space，例如 work、personal 或 client-X。你可以用 WENLAN_SPACE 在每個 shell 設定 active space，或在 ~/.wenlan/spaces.toml 宣告。Auto-detector 也會從目前 repo 或 workspace 選擇 space。",
          },
          {
            id: "free",
            q: "Wenlan 免費嗎？",
            a: "是。Wenlan 是 open-source。Wenlan repo 裡的本地 runtime、CLI、MCP server、Claude Code plugin 和 Codex plugin files 都是 Apache-2.0。",
          },
        ],
      },
      redesign: {
        hero: {
          eyebrow: "",
          headline: { pre: "你、團隊與 AI 代理", emphasis: "共用一個大腦。", post: "" },
          description: "它記得你的決定，讓文件保持最新、附上出處，並把規則和技能同步給你的 AI 代理。",
          worksWithLabel: "可搭配",
        },
        fit: {
          "title": "Wenlan 適合你嗎？",
          "needs": [
            {
              "title": "聊過、讀過的，下次用得上",
              "body": "把 Markdown 檔案、文件與保存的對話整理成筆記，需要時找得到，也查得到來源。"
            },
            {
              "title": "專案有變，知識也跟著更新",
              "body": "已連接的文件更新後，Wenlan 協助更新相關筆記，減少反覆整理。"
            },
            {
              "title": "換個 AI，也能用同一份知識",
              "body": "讓已連接的 AI 工具查閱你累積的知識，不必各自整理一份。"
            }
          ],
          "comparisonPrompt": "已經在用 Obsidian、Notion 或 AI 工具？",
          "comparisonLabel": "看看差異"
        },
        pains: {
          "title": "比較 Wenlan 與你目前的工具",
          "intro": "選擇你目前使用的工具，看看 Wenlan 能補上什麼。",
          "expandDetailsLabel": "顯示詳細說明",
          "setupSummary": "使用前需連接來源與模型，並建立首批知識頁。",
          "scopeNote": "Wenlan 也是 LLM Wiki 的一種實作；不同方式可以搭配使用。",
          "dimensions": [
            "平常怎麼用？",
            "哪些整理會自動做？",
            "什麼時候要我決定？"
          ],
          "detailsLabel": "工作方式與來源",
          "helpLabel": "更多背景",
          "accessNote": "Wenlan 需先連接來源，再由模型或你的 AI 工具建立首批頁面。之後可用桌面 App，或 plugin／CLI 與本機 daemon 接著使用。",
          "generations": [
            {
              "id": "wiki-graveyard",
              "name": "AI 工具＋文件",
              "eyebrow": "Word · PDF · PPT · Markdown",
              "summary": "AI 能替你讀寫文件；Wenlan 再把來源追蹤、知識頁更新與修訂審核整合好，讓工作留下的不只是回答，而是一份持續維護的知識庫。",
              "profileLabels": [
                "直接讀寫文件，完成交辦任務",
                "更新相關知識，需另建機制",
                "檔案有控管，知識審核另建"
              ],
              "profile": [
                "AI 讀檔、問答或改稿，產出可保存再用；跨來源 Wiki 與維護流程需另外建立。",
                "可讀新版、保留記憶；追蹤來源變更、找出過時頁面並刷新，需另外建置機制。",
                "用權限與差異檢視控管改檔；哪些知識頁可自動更新、哪些需審核，仍需另建規則。"
              ],
              "body": "這裡比較原生 AI 直接處理文件、尚未另外建置 Wiki 維護系統的做法，不代表每種 AI 產品。Claude Code 有跨對話的 auto memory；官方將記憶上下文與強制執行機制分開。hooks 可執行自訂自動化，但來源與頁面的關聯、過期判定及修訂分流，仍需實作與驗證，不是一段提示詞就提供的系統。Wenlan 已整合這些機制；產出仍需核對依據與內容版本。直接目錄來源支援 Markdown、text（純文字）與 text-extractable PDF；Word 與 PowerPoint 先匯出為 text/Markdown 或 text-extractable PDF，scanned PDF 另做 OCR。新主題不保證自動建頁；背景刷新需要已設定且可用的模型。",
              "sources": [
                {
                  "label": "Markdown 格式",
                  "href": "https://commonmark.org/help/"
                },
                {
                  "label": "Claude Code 文件脈絡",
                  "href": "https://code.claude.com/docs/en/memory"
                },
                {
                  "label": "Claude Code 自動化 hooks",
                  "href": "https://code.claude.com/docs/en/hooks-guide"
                },
                {
                  "label": "從文件建立本機 AI 知識庫",
                  "href": "https://wenlan.app/learn/build-local-ai-knowledge-base-from-documents"
                }
              ],
              "wenlan": {
                "labels": [
                  "內建維護流程的 AI 知識庫",
                  "相關知識，隨來源一起維護",
                  "原檔保留，你寫的內容先審再改"
                ],
                "profile": [
                  "文件與保存的決策編成附引用的 Wiki；從已連接的 AI 工具找回前次結論與依據，接著工作。",
                  "新決策可補入既有頁面；已連接檔案或記憶內容修改後，Steep 會刷新符合條件的受影響頁面，可在背景進行，也可交給你的 AI 工具。",
                  "來源檔不回寫；你寫過或改過的知識頁預設上鎖，AI 要改先提出修訂，由你接受或拒絕，變更歷程可查。"
                ],
                "emphasis": []
              }
            },
            {
              "id": "llm-wiki-workflow",
              "name": "LLM Wiki · nashsu",
              "tabLabel": "LLM Wiki",
              "eyebrow": "nashsu/llm_wiki · 開源專案",
              "summary": "兩者都有資料夾監看，也不只處理文件。Wenlan 還追蹤每則知識與引用它的頁面；LLM Wiki 則以來源與 Wiki 頁面的編整為主。",
              "profileLabels": [
                "以桌面 Wiki 專案為中心",
                "以來源與 Wiki 頁面為單位",
                "編整繼續，審核待辦另列"
              ],
              "profile": [
                "在 App 匯入文件、提問與保存回答；外部 AI 工具也能透過 MCP 連接，但 App 需保持運作。",
                "來源檔變更或回答存回 Wiki 後，可自動編整頁面；研究結果也直接存成頁面。",
                "匯入會先寫頁面；Review 另列補充研究或新增頁面等事項，不會卡住匯入。"
              ],
              "body": "此處比較 nashsu/llm_wiki，不是 Karpathy 的方法或整個 LLM Wiki 類別。它已有引用、Review、MCP 與 skills。設定匯入模型後，把回答「存回 Wiki」也能自動編整；DeepResearch 直接寫入附引用的問答頁，不再進入來源匯入流程。刪除來源時，也會清理受影響的頁面與連結。Business 範本則在決策頁記錄狀態與 supersedes。Wenlan 把決策存成獨立紀錄：修改、刪除或接受取代修訂後，標記引用該紀錄的頁面待更新；接受修訂時，也把頁面的依據接到新記憶。新紀錄還可補入匹配的既有頁面。背景刷新需要可用模型與符合條件的頁面；人改過的頁面先提出修訂，批准才改原文。nashsu 的匯入則先寫頁面，再列 Review 待辦。這些是實作差異，不等於易用性或內容正確性的保證。",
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
                  "label": "llm_wiki MCP 伺服器",
                  "href": "https://github.com/nashsu/llm_wiki/blob/main/mcp-server/README.md"
                },
                {
                  "label": "llm_wiki 頁面範本",
                  "href": "https://github.com/nashsu/llm_wiki/blob/main/src/lib/templates.ts"
                },
                {
                  "label": "llm_wiki 回答存回後的編整",
                  "href": "https://github.com/nashsu/llm_wiki/blob/e8082119649e6a8e1cf85eaf289adcabfdf39d4e/src/components/chat/chat-message.tsx#L547-L626"
                },
                {
                  "label": "llm_wiki DeepResearch 輸出",
                  "href": "https://github.com/nashsu/llm_wiki/blob/e8082119649e6a8e1cf85eaf289adcabfdf39d4e/src/lib/deep-research.ts#L505-L545"
                },
                {
                  "label": "llm_wiki 刪除來源後的清理",
                  "href": "https://github.com/nashsu/llm_wiki/blob/e8082119649e6a8e1cf85eaf289adcabfdf39d4e/src/lib/source-lifecycle.ts#L457-L574"
                },
                {
                  "label": "Wenlan 單元記憶與頁面依據",
                  "href": "https://github.com/wenlan-app/wenlan/blob/af646ddcf705ee7450335a8772a8cb196f89a3a1/crates/wenlan-core/src/db.rs#L31034-L31143"
                }
              ],
              "wenlan": {
                "labels": [
                  "沿用 AI 工具，不必另開 App",
                  "改一則知識，找出受影響的頁面",
                  "你寫的頁面，先審再改"
                ],
                "profile": [
                  "設定完成後，在已連接的 AI 工具保存、查找知識；本機背景服務運作，不必開桌面 App。",
                  "修改、刪除記憶或接受取代修訂後，自動標記引用它的既有頁面；Steep 再刷新符合條件的頁面，可在背景進行，也可交給你的 AI 工具。",
                  "AI 想更新你親自寫過的頁面時，先提出修訂，原文等你批准才改。"
                ],
                "emphasis": []
              }
            },
            {
              "id": "llm-wiki-1",
              "name": "Obsidian",
              "eyebrow": "Obsidian · 本機 Markdown vault",
              "summary": "你可以繼續用 Obsidian 寫筆記，再讓 Wenlan 讀取原文，另外建立並維護一份給你和 AI 共用的 Wiki。",
              "profileLabels": [
                "直接寫自己的 Markdown 筆記",
                "由選用的外掛接手",
                "你決定工具能怎麼改"
              ],
              "profile": [
                "在 vault 裡寫筆記、連結想法；需要 AI 時，再接外掛或外部工具。",
                "AI 搜尋、改寫或整理可交給外掛；你選擇功能、設定規則並維護外掛。",
                "vault 由你保管；選擇外掛與備份方式，確認 AI 是否能寫入原筆記。"
              ],
              "body": "適合想自己撰寫、整理與連結筆記的人，Markdown 檔案存放在自己的裝置。需要 AI 搜尋、摘要或改寫時，可以另外安裝外掛或接上 AI 工具。外掛與同步服務可能把資料傳到其他服務；筆記存在本機，不代表所有 AI 處理都在本機。",
              "sources": [
                {
                  "label": "Obsidian 如何儲存資料",
                  "href": "https://obsidian.md/help/data-storage"
                },
                {
                  "label": "社群外掛",
                  "href": "https://obsidian.md/help/community-plugins"
                },
                {
                  "label": "外掛安全與資料存取",
                  "href": "https://obsidian.md/help/plugin-security"
                }
              ],
              "wenlan": {
                "labels": [
                  "保留 vault，另外維護 Wiki",
                  "筆記變更，知識頁跟著更新",
                  "原筆記不動，改稿先看"
                ],
                "profile": [
                  "把 vault 接成唯讀來源；原筆記照寫，Wenlan 另建給你和 AI 使用的知識頁。",
                  "完成 Wenlan 設定後，背景追蹤已連接來源，再由 Steep 刷新符合條件的頁面，不改寫原本的 vault。",
                  "Wenlan 不回寫 vault；你親自改過的文瀾頁面，也先提出修訂再決定。"
                ],
                "emphasis": []
              }
            },
            {
              "id": "vault-agents",
              "name": "Notion",
              "eyebrow": "Notion · 雲端工作區",
              "summary": "Notion 讓你設定 Agent 處理工作區任務；Wenlan 把來源追蹤、知識頁更新與修改審核做成內建流程。兩者都能自動執行。",
              "profileLabels": [
                "在共享工作區裡安排工作",
                "你定任務，Agent 自動跑",
                "你管規則與工作區權限"
              ],
              "profile": [
                "用頁面、資料庫與權限組織個人或團隊工作，也能讓 Notion Agent 建立與編輯。",
                "Custom Agents 可依排程或事件執行；你先設定指示、觸發條件與存取權限。",
                "設定 Agent 的存取範圍、查看活動紀錄，再使用 Notion 的歷史與還原功能。"
              ],
              "body": "Notion 是個人與團隊共用的雲端工作區，不只是資料庫或被動筆記。Notion Agent 可搜尋、建立與編輯；Custom Agents 更能按事件或排程在背景執行，包括知識維護。你可用範本或自行設定指示、觸發條件與存取權限，再查看活動紀錄，使用 Notion 的歷史與還原功能。官方文件列 Custom Agents 需 Business 或 Enterprise 方案。雲端內容可下載指定頁面離線使用，也能匯出備份。差異在通用工作區自動化與 Wenlan 內建的知識維護流程，不是 Notion 沒有自動化或不能接外部工具。",
              "sources": [
                {
                  "label": "Notion Agent 說明",
                  "href": "https://www.notion.com/help/notion-agent"
                },
                {
                  "label": "Custom Agents：觸發、權限與審核",
                  "href": "https://www.notion.com/help/custom-agents"
                },
                {
                  "label": "離線頁面",
                  "href": "https://www.notion.com/help/use-pages-offline"
                },
                {
                  "label": "匯出備份",
                  "href": "https://www.notion.com/help/back-up-your-data"
                }
              ],
              "wenlan": {
                "labels": [
                  "不必先搬進新工作區",
                  "知識維護是內建流程",
                  "親筆內容，改之前先問"
                ],
                "profile": [
                  "在已連接的 AI 工具保存、取用知識；文件與決策留在本機，不必換編輯器。",
                  "來源變更後，Wenlan 在背景標記受影響頁面，再由 Steep 刷新；你寫過的頁面轉成待審修訂。",
                  "你判斷是否接受頁面修訂；機器維護頁面照設定更新，保留變更歷程。"
                ],
                "emphasis": []
              }
            },
            {
              "id": "notebooklm",
              "name": "NotebookLM",
              "eyebrow": "Google · Gemini Notebook",
              "summary": "NotebookLM 幫你讀懂一組來源；Wenlan 把資料與工作決策累積成 Wiki，讓已連接的 AI 工具在後續工作取用。",
              "profileLabels": [
                "帶著來源提問、做學習材料",
                "Drive 更新，來源自動同步",
                "你挑來源與分享對象"
              ],
              "profile": [
                "選定來源後提問、摘要或製作學習材料；也能在 Gemini 對話中使用筆記本。",
                "支援的 Google Drive 來源會在開啟筆記本時同步；上傳檔案則是匯入時的副本。",
                "選擇這次要引用哪些來源、誰能存取筆記本；不會回寫原始 Drive 文件。"
              ],
              "body": "NotebookLM 是大家熟悉的產品；Google 官方文件現在將它標為 Gemini Notebook。它提供來源問答、摘要與學習材料，筆記本也可用在 Gemini 對話，不能說只能待在一個獨立 App。支援的 Google Drive 來源會在開啟筆記本時同步；本機上傳檔是匯入副本。你選擇提問引用的來源與雲端分享權限，它不會改寫原始 Drive 文件。來源同步不等於保證先前產生的每份學習材料都會重新生成。",
              "sources": [
                {
                  "label": "Gemini Notebook 說明",
                  "href": "https://support.google.com/gemininotebook/answer/16215270?hl=en"
                },
                {
                  "label": "Drive 自動同步",
                  "href": "https://workspaceupdates.googleblog.com/2026/05/keep-your-sources-up-to-date-with-automatic-Drive-syncing-in-NotebookLM.html"
                }
              ],
              "wenlan": {
                "labels": [
                  "把閱讀結果接回工作",
                  "不只同步，還更新知識頁",
                  "你決定是否採用重要修改"
                ],
                "profile": [
                  "將結論與決策存進本機知識庫，再由已連接的 AI 工具找回，用於下一次工作。",
                  "Wenlan 在背景追蹤來源變化，再由 Steep 刷新符合條件的既有 Wiki 頁，而不只是換一份來源副本。",
                  "你親自寫過的頁面先保留原文，AI 提出修訂，由你選擇接受或保留。"
                ],
                "emphasis": []
              }
            }
          ],
          "current": {
            "name": "Wenlan",
            "tagline": "AI 原生知識庫",
            "summary": "讓你和 AI，共用隨工作累積的知識。",
              "body": "Wenlan 把來源文件與工作中保存的決策、經驗，編成有來源的 Living Wiki。Sources、Memories、Pages 模型把決策、經驗與修正存成獨立的知識紀錄；需要修正舊知識時，可記錄明確的取代關係，再與文件共同支撐知識頁。這個知識生命週期延伸自社群 Rohitg00 LLM Wiki v2 提案所討論的方向，但不是官方版本認證。先連接來源、指定背景模型並建立首批頁面；之後本機 daemon 同步已連接資料夾的變更，刷新符合條件的既有頁面，保留變更歷程。新主題不保證自動建頁；模型不可用、來源或引用檢查未通過時，更新會暫停。你親自撰寫或修改的頁面先提出修訂，審核通過才改原文；不是每一筆 AI 寫入都需要批准。人與已連接工具可透過 plugin／CLI／MCP 共用所選 Space 的知識，不必開桌面 App。資料儲存在本機，模型處理可依設定使用本機或雲端服務。",
            "highlights": [
              {
                "label": "文件＋獨立決策",
                "body": "來源文件與獨立保存的決策、經驗、修正，共同支撐知識頁面。"
              },
              {
                "label": "持續維護的 Wiki",
                "body": "機器維護的頁面，能依目前支持它的來源重建。"
              },
              {
                "label": "審核＋變更歷程",
                "body": "你寫的內容先審再改，頁面版本始終可查。"
              },
              {
                "label": "跨 AI 工具共用",
                "body": "接好 MCP 的工具共用本機知識，不必各留一份。"
              }
            ],
            "sources": [
              {
                "label": "有來源的頁面",
                "href": "https://wenlan.app/docs/source-backed-pages"
              },
              {
                "label": "審核與信任",
                "href": "https://wenlan.app/docs/review-and-trust"
              },
              {
                "label": "模型與金鑰",
                "href": "https://wenlan.app/docs/models-and-keys"
              },
              {
                "label": "知識頁與記憶歷史",
                "href": "https://github.com/wenlan-app/wenlan/blob/main/docs/knowledge-guide.md#updates-and-history"
              },
              {
                "label": "Rohitg00 LLM Wiki v2 社群提案",
                "href": "https://gist.github.com/rohitg00/2067ab416f7bbe447c1977edaaa681e2"
              },
              {
                "label": "Wenlan 儲存庫：這是什麼？",
                "href": "https://github.com/wenlan-app/wenlan#what-is-this"
              }
            ]
          },
          "closer": {
            "pre": "讓重要內容留下，並把",
            "emphasis": "審核",
            "post": "放進流程。"
          },
          "selectorLabel": "你現在怎麼管理知識？",
          "sourcesChecked": "來源核對：2026-09-07 · 依官方文件與原始碼整理，並非實機效能評比。"
        },
        pipeline: {
          intro:
            "連接 AI 工具後，用 Wenlan 保存有用決策，再用已設定的模型整理出有來源的筆記；下次遇到相關問題，再查回已保存的紀錄。",
          stages: [
            { id: "capture", step: "/handoff · 工作收尾", title: "保存有用決策" },
            { id: "distill", step: "/wenlan distill · 整理來源", title: "整理出有來源的筆記" },
            { id: "brief", step: "/recall · 遇到相關問題", title: "下次把它找回來" },
          ],
          distillNote: "AI 代理也能直接建立主題頁；請先連接工具，確認產生內容所需的模型設定，並檢查實際結果。",
          arcLabel: "留下的知識，接著用",
        },
        bento: {
          cells: [
            {
              id: "steep",
              title: "你的 AI 工具來寫頁面",
              body: "AI 工具一邊工作，一邊把素材、檔案和對話寫成附出處的頁面。剩下的用 /wenlan steep 完成。",
            },
            {
              id: "lock",
              title: "每個改動你都看得到",
              body: "改動都能復原，哪些頁面讓 AI 改，由你決定。你寫的頁面預設為「先問我」。",
            },
            {
              id: "repo-wiki",
              title: "文件跟著程式碼走",
              body: "AI 工具為程式庫寫頁面，每篇都連到它依據的程式碼行。程式碼一改，一個 pull request 就能更新頁面，並修正現有文件中和程式碼不再相符的句子。",
            },
            {
              id: "sources",
              title: "檔案、筆記和對話",
              body: "每個來源都保留連結，頁面才能引用。",
            },
            {
              id: "obsidian",
              title: "接上你的 Obsidian 筆記庫",
              body: "你在 Wenlan 做的修改會寫回原來的 .md 檔。筆記庫有變動，Wenlan 會在背景跟上。",
            },
            {
              id: "tools",
              title: "你的 AI 工具共用同一處",
              body: "Claude Code、Codex、ChatGPT 等用同一批頁面和記憶。隨時換工具。團隊成員用邀請連結加入。",
            },
            {
              id: "web-access",
              title: "Web Access 網頁存取",
              body: "讓支援的網頁 AI 搜尋你電腦上的 Wenlan，經你允許也能寫入；使用時讓 Wenlan 保持在線。",
            },
            {
              id: "spaces",
              title: "每個專案或團隊，一個空間",
              body: "用 Spaces 分開專案、研究與個人頁面。團隊可以共用一個 Wenlan，每個人有自己的身分。",
            },
            {
              id: "topics",
              title: "主題總覽",
              body: "聚合相關頁面，沿著主題之間的關聯繼續探索。",
            },
            {
              id: "history",
              title: "頁面怎麼改的，看得到",
              body: "回看頁面的舊版本和背後的記憶。不想要的改動可以復原。",
            },
          ],
        },
        storage: {
          title: "記得意思，\n卻忘了當時怎麼寫？",
          intro:
            "Hybrid Retrieval 結合關鍵字、語意與關聯脈絡，協助找回相關知識。設定好後，Wenlan 會把來源整理成筆記：能閱讀、核對與保存的 Markdown。",
          indexLabel: "索引 · agents 的工作記憶",
          filesLabel: "Markdown · 屬於你的長期紀錄",
          fusionNote: "索引幫你找回資料，筆記讓你閱讀與核對；兩者各有用途。",
          distillCaption: "整理成筆記",
          ingestCaption: "索引筆記",
          tradeoffs: [
            {
              id: "files-alone",
              title: "純檔案",
              body: "適合你或 agent 能直接搜尋的小型、穩定集合。集合變大或變動後，可能需要明確的 retrieval 和審核。",
            },
            {
              id: "db-alone",
              title: "索引",
              body: "適合對已設定來源快速查找；若人需要檢查變更，應搭配可讀 artifacts 和審核路徑。",
            },
            {
              id: "index-files",
              title: "索引加檔案",
              body: "把查找與可讀、有版本的 artifacts 放在一起。合適與否取決於來源邊界和維護流程。",
            },
          ],
        },
        metrics: {
          title: "檢索與背景內容量",
          bars: [
            {
              id: "full-replay",
              label: "把整份對話交給 AI",
              value: "4,505 tokens / query",
              sub: "完整重送：把全部對話文字當作背景。",
            },
            {
              id: "wenlan",
              label: "先找出相關片段",
              value: "168 tokens / query",
              sub: "Wenlan 檢索：只帶回搜尋到的相關內容。",
            },
          ],
          footnote:
            "4,505 與 168 是早期 LoCoMo 的背景內容 token 數，與 LongMemEval 檢索品質分開測量。LME_Oracle 的 MRR 為 0.857；LME_S 的 MRR 為 0.815，來自 N=90 deep-S 測試中 84 筆可評分資料。這些結果不代表回答正確率、通用的 token 節省比例，或與其他產品的比較。",
        },
      },
    },
  },
  about: {
    status: "translated",
    sourceHash: "bc731bdbf2ce0436f9a0090efd8d4f58e81949d7fd3a95904f2ac585e34457c3",
    content: {
      seo: {
        title: "關於文瀾 Wenlan：開源的 AI 記憶、技能和知識庫",
        description:
          "讓文件保持最新，把規則和技能同步到 AI 代理讀取的檔案。把筆記和記憶整理成可追溯來源的頁面，在下次對話中沿用先前的成果。",
      },
      breadcrumbs: {
        home: "Wenlan",
        current: "關於",
      },
      hero: {
        eyebrow: "關於",
        title: "你、團隊與 AI 代理共用一個大腦。",
        description:
          "讓文件保持最新，把規則和技能同步到 AI 代理讀取的檔案。把筆記和記憶整理成可追溯來源的頁面，在下次對話中沿用先前的成果。",
        statusLabel: "專案狀態",
        statusItems: ["版本 {release}", "支援 macOS、Linux、Windows", "開源授權：Apache-2.0 + AGPL-3.0", "Qi-Xuan Lu 建置"],
      },
      sections: [
        {
          id: "why",
          number: "01",
          title: "為什麼 Wenlan 存在",
          paragraphs: [
            "AI 工作常把重要決定、經驗和做法留在舊對話裡，換一個工具就得從頭來。",
            "Wenlan 是你的 AI 工具共用的地方：它們把內容存進來、保持更新，也從這裡做事。你留在原本用的工具就好。來源變更時，Wenlan 會提醒你檢查引用它的頁面。每個改動你都看得到、能復原。",
            "文瀾 Wenlan 是 Notion 文件與 Wiki 的免費開源替代方案，在你的電腦上執行。團隊和 AI 代理共用同一個知識庫。",
          ],
        },
        {
          id: "builder",
          number: "02",
          title: "由 Qi-Xuan Lu 建置",
          paragraphs: [
            "Wenlan 由 Qi-Xuan Lu (GitHub @7xuanlu) 建置與維護。背景涵蓋 AI infrastructure、knowledge graphs 和 local-first systems。",
            "Wenlan 最先為小團隊設計：工程師和非工程師一起工作。工程師接上 AI 工具，隊友閱讀團隊分享的內容，也能提議修改。個人也一樣好用。",
            "專案渠道：bugs 和 feature requests 用 GitHub Issues，vulnerabilities 看 SECURITY.md，變更則看 Wenlan release notes。",
          ],
        },
        {
          id: "status",
          number: "03",
          title: "目前狀態",
          paragraphs: [
            "Wenlan {release} 提供已公證的 macOS Apple Silicon DMG、Windows x64 桌面安裝檔、Linux x64 AppImage 和 .deb，以及 macOS、Linux（x86_64、aarch64；glibc）和 Windows（x86_64）的 headless 執行套件。daemon、CLI、MCP server、Claude Code plugin 與 Codex plugin 採 Apache-2.0；桌面 App crate 僅採 AGPL-3.0。",
          ],
        },
      ],
      principles: {
        title: "設計原則",
        items: [
          {
            id: "local-first",
            title: "本地優先",
            body: "Wenlan 預設把知識保存在你的電腦。本機或雲端模型都可以作為你設定的模型；雲端同步與遙測功能則由你選擇是否開啟。",
          },
          {
            id: "human-readable",
            title: "人可閱讀",
            body: "Wenlan 會在本機 git 留下易讀的 Markdown 檔案。本機資料庫負責搜尋，你也可以直接檢查有來源連結的檔案。",
          },
          {
            id: "session-rhythm",
            title: "Session 節奏",
            body: "Wenlan 協助你把有用資訊帶到下一次 AI 工作：先讀取已有頁面、保存重要決定，結束時整理交接內容。",
          },
          {
            id: "deliberate-distillation",
            title: "需要時整理成頁面",
            body: "在 Wenlan 中，主題累積到足以寫成一個頁面時，可執行 /wenlan distill 建立有來源的頁面。完成模型設定後，也可以選擇自動整理頁面，並補上更多想法之間的連結。",
          },
        ],
      },
      projectLinksHeading: "開源",
      projectLinks: [
        {
          id: "repository",
          href: "https://github.com/wenlan-app/wenlan",
          label: "GitHub 程式碼庫",
        },
        {
          id: "license",
          href: "https://github.com/wenlan-app/wenlan/blob/main/LICENSE",
          label: "Apache-2.0 授權",
        },
        {
          id: "contributing",
          href: "https://github.com/wenlan-app/wenlan/blob/main/.github/CONTRIBUTING.md",
          label: "貢獻指南",
        },
        {
          id: "security",
          href: "https://github.com/wenlan-app/wenlan/blob/main/.github/SECURITY.md",
          label: "安全政策",
        },
      ],
      help: {
        eyebrow: "協助",
        bodyPrefix: "Bugs 和 feature requests 請使用 GitHub Issues。Vulnerabilities 請遵循",
        securityLink: {
          id: "security-reporting-guide",
          href: "/docs/security",
          label: "安全回報指南",
        },
        bodySuffix: "。",
      },
      cta: {
        primary: { id: "get-started", href: "/docs/get-started", label: "開始使用" },
        secondary: {
          id: "github",
          href: "https://github.com/wenlan-app/wenlan",
          label: "在 GitHub 查看",
        },
      },
      schema: {
        name: "關於 Wenlan",
        description:
          "讓文件保持最新，把規則和技能同步到 AI 代理讀取的檔案。把筆記和記憶整理成可追溯來源的頁面，在下次對話中沿用先前的成果。",
      },
    },
  },
  links: {
    status: "translated",
    sourceHash: "4fd29a2bf2a7ee61a3edd2da63bd58ae2b3d4f5e209826512d8136aaba436075",
    content: {
      seo: {
        title: "文瀾連結：安裝、GitHub 與文件",
        description:
          "所有文瀾官方連結都在這裡：下載 App、閱讀文件、查看指南，以及在 GitHub 和 npm 找到文瀾。",
      },
      breadcrumbs: {
        home: "Wenlan",
        current: "連結",
      },
      hero: {
        eyebrow: "連結",
        title: "所有文瀾官方連結。",
        description:
          "下載、文件、指南和程式碼都在這一個頁面，bio 裡的連結不會帶你到過時的地方。",
      },
      links: [
        {
          id: "download",
          href: "/download",
          label: "下載 Wenlan",
          description: "macOS、Windows、Linux 的桌面版與 headless 版本。",
        },
        {
          id: "get-started",
          href: "/docs/get-started",
          label: "新手上路指南",
          description: "幾分鐘內完成安裝、連接 AI 工具並驗證。",
        },
        {
          id: "learn",
          href: "/learn",
          label: "學習指南：AI 知識庫",
          description: "AI 工作與記憶的 source-backed LLM wiki 指南。",
        },
        {
          id: "docs",
          href: "/docs",
          label: "說明文件",
          description: "參考資料、設定與產品功能總覽。",
        },
        {
          id: "about",
          href: "/about",
          label: "關於文瀾",
          description: "文瀾為什麼存在，以及是誰在打造它。",
        },
        {
          id: "github",
          href: "https://github.com/wenlan-app/wenlan",
          label: "GitHub：wenlan-app/wenlan",
          description: "原始碼、議題與版本發佈。Apache-2.0。",
        },
        {
          id: "npm",
          href: "https://www.npmjs.com/package/wenlan",
          label: "npm：wenlan",
          description: "從 npm 安裝 CLI 與 MCP server。",
        },
      ],
      footnote: "只收錄官方連結。這裡的每一站都在 wenlan.app、github.com/wenlan-app 或 npmjs.com 上。",
    },
  },
  docs: {
    status: "translated",
    sourceHash: "95ddbe61569edb335dc5b946b0c704a18310184a736db1bbf85fe02c36aa5db2",
    content: {
      seo: {
        title: "文瀾 Wenlan 文件：安裝、工作流程與參考",
        description:
          "安裝 Wenlan，學習 AI 工作記憶循環：從安裝、連接到 Claude Code、Codex、ChatGPT 等 MCP 客戶端，再到理解有來源依據的筆記、引用、檢索與更新機制如何配合，讓 AI 記住你的工作。包含逐步安裝指南、客戶端接入說明與常見問題解答。",
      },
      breadcrumbs: {
        home: "Wenlan",
        current: "文件",
      },
      hero: {
        eyebrow: "文件",
        title: "開始使用 Wenlan。",
        description:
          "連接 AI 工具，保持文件最新、同步規則和技能，並把筆記整理成可追溯來源的頁面。先存下一個決定，再把它找回來。",
      },
      intro: {
        eyebrow: "從這裡開始",
        body: "先看入門指南：安裝 Wenlan、選好 AI 工具、存下一個決定，再把它找回來。接著讀日常用法與核心概念。架構、API、設定、評估、版本和貢獻等參考資料，需要時再查。部分進階參考頁目前僅提供英文。",
      },
      sections: {
        items: [
          {
            id: "start-here",
            title: "從這裡開始",
            description: "安裝 Wenlan，保存一個決定，再把它找回來，確認設定完成。",
            items: [
              {
                id: "get-started",
                href: "/docs/get-started",
                label: "設定",
                title: "開始使用 Wenlan",
                description:
                  "選擇 Claude Code、Codex、ChatGPT 或本機 MCP 工具，依照步驟保存並找回第一個決定。",
                meta: "Wenlan 團隊 · 更新於 2026 年 10 月 4 日 · 三個步驟",
              },
              {
                id: "product-matrix",
                href: "/docs/product-matrix",
                label: "矩陣",
                title: "選擇 Wenlan 的使用方式",
                description:
                  "依你的工作選擇桌面 App、Claude Code／Codex 插件或 MCP 連接方式。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 10 月 26 日 · 2 分鐘閱讀",
              },
            ],
          },
          {
            id: "after-setup",
            title: "安裝之後",
            description:
              "設定完成後，可了解如何讀取重要背景、保存有用資訊、檢查尚未確認的內容，以及整理工作交接。",
            items: [
              {
                id: "daily-workflow",
                href: "/docs/daily-workflow",
                label: "工作流程",
                title: "儲存決定，留給下次使用",
                description:
                  "儲存決定和原因，再到新的 AI 對話找回，確認不必重新解釋。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 10 月 27 日 · 3 分鐘閱讀",
              },
              {
                id: "capture-quality",
                href: "/docs/capture-quality",
                label: "捕捉",
                title: "捕捉品質",
                description:
                  "了解 Wenlan 中哪些內容值得保存：長期有效的事實、決定、經驗、注意事項、修正和專案背景。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 6 月 24 日 · 5 分鐘閱讀",
              },
              {
                id: "review-and-trust",
                href: "/docs/review-and-trust",
                label: "信任",
                title: "檢視與信任",
                description:
                  "查看 Wenlan 中待確認或彼此矛盾的內容，並了解如何確認、拒絕或請 Wenlan 忘記記錄。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 6 月 24 日 · 5 分鐘閱讀",
              },
              {
                id: "core-concepts",
                href: "/docs/core-concepts",
                label: "概念",
                title: "理解記憶、Wiki 與 Brief",
                description:
                  "用一個專案例子，認識個別記憶、附來源的 Wiki 頁面與接續工作的 Brief。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 10 月 26 日 · 3 分鐘閱讀",
              },
              {
                id: "rules-and-skills",
                href: "/docs/rules-and-skills",
                label: "規則和技能",
                title: "讓規則和技能保持同步",
                description:
                  "在一個 AI 工具裡改規則或加技能，Wenlan 會帶到其他工具。了解哪些會自動同步、哪些會先問你，以及怎麼復原。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 12 月 23 日 · 4 分鐘閱讀",
              },
            ],
          },
          {
            id: "reference",
            title: "參考資料",
            description:
              "需要時再查閱的技術資料，包括指令、設定、API、架構、資料與疑難排解。",
            items: [
              {
                id: "memory-types",
                href: "/docs/memory-types",
                label: "記憶",
                title: "Wenlan Memory 類型與 memory_type 值",
                description:
                  "依照內容日後的用途，選擇 identity、preference、decision、lesson、gotcha 或 fact。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 7 月 10 日 · 5 分鐘閱讀",
              },
              {
                id: "glossary",
                href: "/docs/glossary",
                label: "詞彙表",
                title: "詞彙表",
                description:
                  "查詢 Wenlan 常用詞彙，包括記憶、交接、筆記、工作空間、daemon、MCP、本機索引與來源記錄。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 10 月 27 日 · 5 分鐘閱讀",
              },
              {
                id: "architecture",
                href: "/docs/architecture",
                label: "架構",
                title: "架構",
                description:
                  "了解 Wenlan 如何以一個本機服務連接各工具，並由 wenlan-core 負責搜尋。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 10 月 27 日 · 7 分鐘閱讀",
              },

              {
                id: "commands",
                href: "/docs/commands",
                label: "指令參考",
                title: "Commands 與 Tools",
                description:
                  "查閱 Wenlan 在 Claude Code、Codex 中的 plugin 指令、CLI 指令和 MCP tools。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 12 月 23 日 · 5 分鐘閱讀",
              },
              {
                id: "claude-code-plugin",
                href: "/docs/claude-code-plugin",
                label: "外掛",
                title: "安裝 Claude Code 外掛",
                description:
                  "安裝 Wenlan 外掛、檢查連線，再用一次保存與找回確認 Claude Code 能使用你的資料。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 10 月 27 日 · 2 分鐘閱讀",
              },
              {
                id: "cli-and-service",
                href: "/docs/cli-and-service",
                label: "CLI 管理",
                title: "Wenlan CLI 指令與 Service 管理",
                description:
                  "使用 CLI 設定 Wenlan、檢查服務狀態、執行診斷、搜尋記憶或連接 MCP 工具。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 12 月 23 日 · 5 分鐘閱讀",
              },
              {
                id: "updates-and-uninstall",
                href: "/docs/updates-and-uninstall",
                label: "生命週期",
                title: "更新與解除安裝",
                description:
                  "更新 Wenlan、確認服務與 AI 工具仍能連線，並在保留資料的情況下移除程式。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 10 月 27 日 · 3 分鐘閱讀",
              },
              {
                id: "upgrade-notes",
                href: "/docs/upgrade-notes",
                label: "升級",
                title: "升級注意事項",
                description:
                  "查看 Wenlan 特定版本的指令與設定變更；一般更新步驟另見更新指南。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 12 月 23 日 · 2 分鐘閱讀",
              },
              {
                id: "packages-and-registries",
                href: "/docs/packages-and-registries",
                label: "Packages 套件",
                title: "Packages 與 Registries",
                description:
                  "了解 Wenlan 各套件名稱分別對應外掛、執行環境、MCP connector、Rust crates 和下載檔。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 6 月 24 日 · 4 分鐘閱讀",
              },
              {
                id: "platforms",
                href: "/docs/platforms",
                label: "平台",
                title: "平台支援",
                description:
                  "了解 Wenlan 在 macOS、Linux 和 Windows 上的服務管理、資料位置、模型選項，以及 Docker/VM 限制。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 12 月 23 日 · 5 分鐘閱讀",
              },
              {
                id: "http-api",
                href: "/docs/http-api",
                label: "API 參考",
                title: "HTTP API 參考",
                description:
                  "了解 CLI、MCP connector、外掛和本機工具如何呼叫本機 daemon 的 HTTP API。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 6 月 24 日 · 5 分鐘閱讀",
              },
              {
                id: "api-examples",
                href: "/docs/api-examples",
                label: "API 範例",
                title: "API 範例",
                description:
                  "需要從程式呼叫 Wenlan 時，參考本機 daemon HTTP API 範例。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 6 月 24 日 · 6 分鐘閱讀",
              },
              {
                id: "typed-clients",
                href: "/docs/typed-clients",
                label: "Types 參考",
                title: "Typed Clients 型別客戶端",
                description:
                  "Rust 工具若要呼叫本機 daemon，可使用 wenlan-types 避免手動處理 JSON 格式。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 6 月 24 日 · 4 分鐘閱讀",
              },
              {
                id: "spaces",
                href: "/docs/spaces",
                label: "Spaces 管理",
                title: "Spaces 空間",
                description:
                  "分開工作、個人、客戶和專案的記憶，並了解 Wenlan 如何選擇目前使用的空間。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 10 月 27 日 · 6 分鐘閱讀",
              },
              {
                id: "teams",
                href: "/docs/teams",
                label: "團隊",
                title: "和團隊共用 Wenlan",
                description:
                  "為團隊開一個 Wenlan，選擇要分享的頁面、規則和技能，隊友就能在 Wenlan 或自己的 AI 工具裡閱讀。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 12 月 23 日 · 4 分鐘閱讀",
              },
              {
                id: "knowledge-graph",
                href: "/docs/knowledge-graph",
                label: "Graph 圖譜",
                title: "查看知識圖譜",
                description:
                  "在 Wenlan 查看人物、專案與工具之間的關係，並分清圖譜連線和 Wiki 的來源引用。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 10 月 27 日 · 2 分鐘閱讀",
              },
              {
                id: "source-backed-pages",
                href: "/docs/source-backed-pages",
                label: "筆記",
                title: "建立與更新 Wiki 頁面",
                description:
                  "了解來源如何支持頁面、哪些變更會自動更新，以及哪些需要你審核。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 10 月 27 日 · 4 分鐘閱讀",
              },
              {
                id: "import-and-portability",
                href: "/docs/import-and-portability",
                label: "可攜性",
                title: "Import 與 Portability",
                description:
                  "將選定的背景資料匯入 Wenlan，並了解如何在 daemon 之外使用可讀檔案。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 6 月 24 日 · 5 分鐘閱讀",
              },
              {
                id: "local-git-history",
                href: "/docs/local-git-history",
                label: "版本",
                title: "頁面修訂與自管 Git 歷史",
                description:
                  "查看文瀾內建的頁面修訂；需要檔案版控時，再自行管理 Markdown 的 Git 歷史。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 10 月 27 日 · 2 分鐘閱讀",
              },
              {
                id: "models-and-keys",
                href: "/docs/models-and-keys",
                label: "模型",
                title: "Models 與 Keys",
                description:
                  "了解搜尋模型與可選的語言模型，選擇裝置內、本機服務或雲端供應商來整理知識。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 10 月 27 日 · 5 分鐘閱讀",
              },
              {
                id: "advanced-retrieval",
                href: "/docs/advanced-retrieval",
                label: "Retrieval 檢索",
                title: "進階搜尋原理與評估",
                description:
                  "了解 Wenlan 如何搜尋記憶、Wiki 頁面與關聯，以及如何核對結果與比較實驗。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 10 月 27 日 · 2 分鐘閱讀",
              },
              {
                id: "experimental-flags",
                href: "/docs/experimental-flags",
                label: "Experiments 實驗",
                title: "實驗功能開關",
                description:
                  "查詢 Wenlan 部分實驗開關的預設值、作用與停用方式，並用隔離資料測試。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 12 月 23 日 · 2 分鐘閱讀",
              },
              {
                id: "data-and-privacy",
                href: "/docs/data-and-privacy",
                label: "本地控制",
                title: "Wenlan 本地資料與隱私",
                description:
                  "查看 Wenlan 將工作記憶存在哪裡、哪些內容留在本機，以及使用雲端模型時哪些提示可能送至服務商。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 10 月 27 日 · 7 分鐘閱讀",
              },
              {
                id: "backup-and-migration",
                href: "/docs/backup-and-migration",
                label: "備份",
                title: "備份與遷移",
                description:
                  "一起備份 Wenlan 的可讀檔案與資料庫；還原後核對服務與已知資料，再繼續使用。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 10 月 27 日 · 2 分鐘閱讀",
              },
              {
                id: "configuration",
                href: "/docs/configuration",
                label: "設定",
                title: "Wenlan 設定",
                description:
                  "分清 Wenlan 的 Space、AI 工具連線、背景服務與模型設定分別在哪裡調整。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 10 月 27 日 · 2 分鐘閱讀",
              },
              {
                id: "environment-variables",
                href: "/docs/environment-variables",
                label: "Config 變數",
                title: "環境變數",
                description:
                  "查詢 Wenlan 常用環境變數的用途、預設值，以及該將設定套用到哪個程序。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 10 月 27 日 · 2 分鐘閱讀",
              },
              {
                id: "mcp-clients",
                href: "/docs/mcp-clients",
                label: "MCP 連接",
                title: "連接 AI 工具",
                description:
                  "為 Claude Code、Codex 或其他 AI 工具選擇 Wenlan 外掛、本機 MCP 或網頁連線，並核對能否讀到指定資料。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 10 月 27 日 · 5 分鐘閱讀",
              },
              {
                id: "agent-profiles",
                href: "/docs/agent-profiles",
                label: "Agents 管理",
                title: "Wenlan Agent Profiles 與 Client Attribution",
                description:
                  "查看哪個 AI 工具寫入記憶，並管理工具名稱、信任狀態和啟用狀態。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 7 月 10 日 · 4 分鐘閱讀",
              },
              {
                id: "troubleshooting",
                href: "/docs/troubleshooting",
                label: "修復",
                title: "疑難排解",
                description:
                  "依照 Wenlan 連線失敗、指令消失或找不到記憶的症狀，檢查原因並確認修復結果。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 10 月 27 日 · 2 分鐘閱讀",
              },
              {
                id: "diagnostics-and-issue-reports",
                href: "/docs/diagnostics-and-issue-reports",
                label: "診斷",
                title: "收集診斷與回報問題",
                description:
                  "收集 Wenlan 版本、重現步驟與診斷結果，遮蔽私人資料後再回報問題。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 10 月 27 日 · 2 分鐘閱讀",
              },
              {
                id: "faq",
                href: "/docs/faq",
                label: "常見問題",
                title: "FAQ 常見問題",
                description:
                  "簡短回答安裝 Wenlan 前後常見的問題。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 6 月 24 日 · 4 分鐘閱讀",
              },
            ],
          },
          {
            id: "project",
            title: "專案",
            description:
              "提供給想了解、開發或參與 Wenlan 的專案資訊。",
            items: [
              {
                id: "security",
                href: "/docs/security",
                label: "安全",
                title: "安全與回報",
                description:
                  "私下回報 Wenlan 安全漏洞、遮蔽診斷資訊，並了解本機 daemon 的安全範圍。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 10 月 27 日 · 4 分鐘閱讀",
              },
              {
                id: "evaluation",
                href: "/docs/evaluation",
                label: "評估",
                title: "Evaluation 評估",
                description:
                  "了解 Wenlan 公開的搜尋數據如何產生、代表什麼，以及它們沒有承諾什麼。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 6 月 24 日 · 6 分鐘閱讀",
              },
              {
                id: "desktop-app",
                href: "/docs/desktop-app",
                label: "桌面版",
                title: "使用 Wenlan 桌面 App",
                description:
                  "在 Wenlan 桌面 App 加入資料、閱讀與編輯 Wiki、查看來源，並審核更新。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 12 月 23 日 · 3 分鐘閱讀",
              },
              {
                id: "changelog",
                href: "/docs/changelog",
                label: "版本",
                title: "Wenlan Changelog 與版本記錄",
                description:
                  "查看 Wenlan 目前版本、已發布的改動，以及正式版本和主分支未發布工作的差異。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 12 月 23 日 · 5 分鐘閱讀",
              },
              {
                id: "releases-and-versioning",
                href: "/docs/releases-and-versioning",
                label: "發布",
                title: "Releases 與 Versioning",
                description:
                  "了解 Wenlan 合併的程式碼如何成為正式版本、套件版本、執行檔、npm 套件和 crates。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 6 月 24 日 · 5 分鐘閱讀",
              },
              {
                id: "roadmap",
                href: "/docs/roadmap",
                label: "路線圖",
                title: "確認功能是否已發布",
                description:
                  "分清楚已發布、開發中與提案，確認功能是否在你安裝的版本裡。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 10 月 26 日 · 1 分鐘閱讀",
              },
              {
                id: "project-scope",
                href: "/docs/project-scope",
                label: "範疇",
                title: "Project Scope 專案範疇",
                description:
                  "了解 Wenlan 的用途與刻意不處理的範圍，判斷它是否適合你的 AI 工作。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 6 月 24 日 · 5 分鐘閱讀",
              },
              {
                id: "build-from-source",
                href: "/docs/build-from-source",
                label: "開發",
                title: "從 Source Build",
                description:
                  "從公開程式碼庫建置 Wenlan daemon、CLI、MCP server、共用型別、核心程式庫和外掛。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 6 月 24 日 · 5 分鐘閱讀",
              },
              {
                id: "testing-and-ci",
                href: "/docs/testing-and-ci",
                label: "品質",
                title: "Testing 與 CI",
                description:
                  "了解 Wenlan 哪些檢查在本機執行、哪些由 GitHub Actions 執行，以及哪些評估需要人工進行。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 6 月 24 日 · 5 分鐘閱讀",
              },
              {
                id: "development-conventions",
                href: "/docs/development-conventions",
                label: "開發慣例",
                title: "Development Conventions 開發慣例",
                description:
                  "查看維護 Wenlan daemon、CLI、MCP connector、共用型別和核心程式碼時遵循的規則。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 6 月 24 日 · 5 分鐘閱讀",
              },
              {
                id: "contributing",
                href: "/docs/contributing",
                label: "開源貢獻",
                title: "Contributing 貢獻",
                description:
                  "了解如何為 Wenlan 提供有用的錯誤回報、文件、評估案例和程式碼修改。",
                meta: "Qi-Xuan Lu · 更新於 2026 年 6 月 24 日 · 5 分鐘閱讀",
              },
            ],
          },
        ],
      },
      cta: {
        eyebrow: "已經安裝了？",
        title: "把 memory loop 變成習慣。",
        body: "先從 daily workflow 開始；需要 commands、MCP setup 或 repair steps 時，再使用 reference docs。",
        primary: { id: "daily-workflow", href: "/docs/daily-workflow", label: "每日工作流程" },
        secondary: {
          id: "github",
          href: "https://github.com/wenlan-app/wenlan",
          label: "GitHub",
        },
      },
      schema: {
        name: "Wenlan 文件",
        description: "Wenlan 這套 source-backed AI 工作 LLM wiki 的產品文件。",
      },
    },
  },
  getStarted: {
    status: "translated",
    sourceHash: "4d542a3fdcb862374074f868e9c26b94c3b797bb7a3c6ae4a66440cb90f1765d",
    content: {
      seo: {
        title: "安裝文瀾 Wenlan：Claude Code、Codex、ChatGPT 與 MCP",
        description: "安裝 Wenlan，連接你平常用的 AI，再試著保存並找回一個決定。選一種工具就好，不用全部設定。"
      },
      breadcrumbs: {
        home: "Wenlan",
        docs: "文件"
      },
      hero: {
        eyebrow: "開始使用",
        title: "先用 Wenlan 保存一個決定。",
        description: "安裝 Wenlan，連接你平常用的 AI，再試著保存並找回一個決定。選一種工具就好，不用全部設定。",
        meta: [
          "Wenlan 團隊",
          "更新於 2026 年 10 月 4 日",
          "三個步驟"
        ],
        setupPathLabel: "設定路徑",
        setupPathItems: [
          "安裝 Wenlan",
          "連接一個 AI 工具",
          "保存並找回決定"
        ]
      },
      steps: [
        {
          id: "install-runtime",
          number: "01",
          title: "安裝並開啟 Wenlan",
          paragraphs: [
            "下載 macOS Apple silicon、Windows x64 或 Linux x64 桌面版，跟著首次設定引導完成安裝。你的頁面和來源會保存在本機的 Wenlan 知識庫。",
            "新的知識庫會先打開一份入門清單。選好你想從哪裡開始，再照著步驟做：寫一個頁面、連接 AI 工具、匯入來源，最後問你的 AI 剛保存的內容。",
            "Steep 把來源整理成頁面。預設「隨叫」，由已連接的 AI 工具在工作時順手完成，不必設定模型。若要「自動」，請在設定中選擇本地模型，或設定雲端模型服務。使用雲端處理時，相關內容會傳送給該服務商。"
          ],
          commands: [
            "# macOS Apple silicon、Linux 或 Windows x64，需要 Node.js\nnpx -y wenlan setup",
            "# Linux x64 或 ARM64，沒有 Node.js 時\ncurl -fsSL https://raw.githubusercontent.com/wenlan-app/wenlan/main/install.sh | bash\nwenlan setup --basic\nwenlan background on\nwenlan status",
            "# Windows x64，沒有 Node.js 時：解壓 ZIP 並加入 PATH 後\nwenlan setup --basic\nwenlan background on\nwenlan status"
          ],
          ctas: [
            {
              id: "windows-download",
              href: "https://github.com/wenlan-app/wenlan/releases/download/v0.24.10/wenlan-windows-x64.zip",
              label: "下載 Windows x64"
            },
            {
              id: "all-downloads",
              href: "https://github.com/wenlan-app/wenlan/releases/tag/v0.24.10",
              label: "全部 v0.24.10 下載"
            }
          ]
        },
        {
          id: "claude-code-plugin",
          number: "02",
          title: "Claude Code 外掛",
          paragraphs: [
            "在 Claude Code 中執行下方前兩行，安裝 Wenlan 外掛。它會加入保存與查找知識的指令，並連接 Wenlan。",
            "若出現提示，請重啟 Claude Code，再執行 /wenlan 檢查連線。首次設定可能需要幾分鐘下載搜尋模型。其他功能也都從 /wenlan 開始，後面直接寫你想做的事，例如 /wenlan lint。"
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
          title: "Codex 設定",
          paragraphs: [
            "先使用上方的指令列方式安裝 Wenlan，再於終端機執行這兩行，加入 Codex 外掛。",
            "安裝後開啟新的 Codex 對話，輸入 $wenlan 檢查連線。若只需要 MCP 工具，也可以改用 wenlan connect codex；這個方式不會加入 Wenlan 的斜線指令。"
          ],
          commands: [
            "codex plugin marketplace add wenlan-app/wenlan\ncodex plugin add wenlan@7xuanlu-wenlan"
          ],
          ctas: []
        },
        {
          id: "chatgpt-web",
          number: "04",
          title: "ChatGPT、Claude.ai 或 Muse（進階連線）",
          paragraphs: [
            "使用 Claude？在 Claude 的外掛目錄中就能找到 Wenlan。使用時，電腦上的 Wenlan 要保持開啟，並打開「網頁存取」。",
            "在 Wenlan 桌面版的設定中找到「網頁存取」（Web access），打開開關。如果你有 Space，可以選擇分享整個資料庫或只分享一個 Space。接著點「新增到 Claude」或「新增到 ChatGPT」；Muse 等其他 App 則把 https://relay.wenlan.app/mcp 加為自訂的 OAuth MCP 連接器。",
            "回到 Wenlan 點「允許」，批准配對請求。如果只分享一個 Space，其他與之後新增的 Space 不會自動分享。使用時請保持 Wenlan 在線；不再需要時，可在 App 中撤銷存取。",
            "遠端查詢會經過中繼服務與 AI 服務商，本機也會記錄存取活動。ChatGPT 是自訂連線，並非公開 ChatGPT Apps Directory 上架項目。"
          ],
          commands: [],
          ctas: [
            {
              id: "remote-access",
              href: "/docs/mcp-clients",
              label: "網頁存取指南（英文）"
            }
          ]
        },
        {
          id: "other-mcp-clients",
          number: "05",
          title: "Cursor、Claude Desktop 等本地工具",
          paragraphs: [
            "先使用上方的指令列方式安裝 Wenlan，再執行對應的連接指令，最後重啟你的 AI 工具。",
            "這個方式透過 MCP 連接 Wenlan，不會加入 Claude Code 或 Codex 外掛的斜線指令。",
            "使用桌面版時，在設定的「新增工具」中可以一鍵連接偵測到的工具，包括 Muse Code。"
          ],
          commands: [
            "wenlan connect cursor\n# 或：claude-desktop, vscode, gemini"
          ],
          ctas: []
        },
        {
          id: "try-first",
          number: "03",
          title: "保存一個決定，再開新對話找回來",
          paragraphs: [
            "連接 Claude Code 或 Codex 外掛後，試著保存下面這個虛構決定。Claude Code 使用 /wenlan:handoff 和 /wenlan:recall；Codex 使用 /handoff 和 /recall。",
            "保存後，開一段新對話查找這個決定。確認回答保留「只能起草」的限制，也能找到原本保存的紀錄。保存交接紀錄與整理成筆記，是兩個不同步驟。",
            "本地 MCP 工具可用一般文字保存再搜尋；瀏覽器遠端連線預設只搜尋；在「網頁存取」開啟「搜尋和寫入」後也能保存。想試搜尋，請先在桌面 App 加入筆記或檔案，再從 AI 查找。"
          ],
          commands: [
            "1. 保存這個虛構決定：\n/handoff 示範專案：郵件助理可以起草回覆，但寄出前一定要我批准。",
            "2. 在新對話中查找：\n/recall 示範專案的郵件助理，不用我批准可以做什麼？"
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
              label: "看看使用範例"
            }
          ]
        }
      ],
      sidebar: {
        eyebrow: "你會得到",
        items: [
          {
            id: "source-backed-wiki",
            label: "有來源依據的 LLM wiki"
          },
          {
            id: "local-daemon",
            label: "本地 daemon"
          },
          {
            id: "agent-plugins",
            label: "Claude Code + Codex 外掛"
          },
          {
            id: "mcp-server",
            label: "本地 + 遠端 MCP"
          }
        ]
      },
      schema: {
        name: "開始使用 Wenlan",
        description: "安裝 Wenlan，連接你平常用的 AI，再試著保存並找回一個決定。選一種工具就好，不用全部設定。"
      }
    }
  },
  notFound: {
    status: "translated",
    sourceHash: "58391d595516d6d5c9ccfe9b619b16eadab552459334ae9fefd950899b332dc5",
    content: {
      eyebrow: "404",
      title: "這個頁面不存在。",
      description:
        "如果你是從連結進來，連結可能已經過期。如果你手動輸入 URL，請檢查是否有錯字。下面是常用起點。",
      primaryCta: "回到首頁",
      secondaryCta: "瀏覽文章",
      popularHeading: "常用目的地",
      popularDestinations: [
        {
          id: "get-started",
          href: "/docs/get-started",
          label: "開始使用",
          description: "安裝 Wenlan，並驗證第一次本地 memory loop。",
        },
        {
          id: "daily-workflow",
          href: "/docs/daily-workflow",
          label: "每日工作流程",
          description: "在 AI sessions 之間 capture、handoff、distill。",
        },
        {
          id: "ai-work-memory",
          href: "/learn/ai-work-memory",
          label: "AI 工作記憶",
          description: "當 AI sessions 能跨天帶著 context，工作會有什麼改變。",
        },
        {
          id: "mcp-memory-server",
          href: "/learn/mcp-memory-server",
          label: "MCP 記憶伺服器",
          description: "Wenlan 如何透過 MCP 暴露 memory。",
        },
        {
          id: "basic-memory",
          href: "/learn/wenlan-vs-basic-memory",
          label: "Wenlan 與 Basic Memory 比較",
          description: "Markdown knowledge base 與 AI work-session memory layer 的差異。",
        },
        {
          id: "about",
          href: "/about",
          label: "關於",
          description: "專案背景、原則，以及 Wenlan 背後的人。",
        },
      ],
    },
  },
  footer: {
    status: "translated",
    sourceHash: "f9eb9df140ea2ab5d50663e14dedda311267c0cb3db9116bb46a1fba9fe0febb",
    content: {
      ariaLabel: "網站頁尾",
      brand: "Wenlan",
      tagline: "免費、開源，在你的電腦上執行。",
      groups: [
        {
          id: "product",
          title: "產品",
          links: [
            { id: "get-started", href: "/docs/get-started", label: "開始使用" },
            { id: "daily-workflow", href: "/docs/daily-workflow", label: "每日工作流程" },
            { id: "capture-quality", href: "/docs/capture-quality", label: "捕捉品質" },
            { id: "core-concepts", href: "/docs/core-concepts", label: "核心概念" },
            { id: "data-and-privacy", href: "/docs/data-and-privacy", label: "資料與隱私" },
            { id: "configuration", href: "/docs/configuration", label: "設定" },
            { id: "updates", href: "/docs/updates-and-uninstall", label: "更新" },
            { id: "platforms", href: "/docs/platforms", label: "平台" },
            { id: "docs", href: "/docs", label: "文件" },
          ],
        },
        {
          id: "learn",
          title: "學習",
          links: [
            { id: "llm-wiki", href: "/learn/distilled-wiki-pages-ai-memory", label: "LLM wiki 導覽" },
            { id: "ai-knowledge-base", href: "/learn/source-backed-wiki-pages-ai-work", label: "AI 知識庫導覽" },
            { id: "tool-selection", href: "/learn/choose-ai-knowledge-base-tool", label: "AI 知識庫工具選擇" },
            { id: "obsidian", href: "/learn/wenlan-vs-obsidian-ai-memory", label: "Obsidian 與 AI 工作" },
            { id: "claude-code-memory", href: "/learn/claude-code-memory", label: "Claude Code 記憶" },
            { id: "codex-memory", href: "/learn/how-to-give-codex-persistent-memory", label: "Codex 記憶" },
            { id: "shared-memory", href: "/learn/codex-claude-code-shared-memory", label: "Codex 與 Claude Code 共用記憶" },
            { id: "mcp-memory-server", href: "/learn/mcp-memory-server", label: "MCP 記憶伺服器" },
          ],
        },
        {
          id: "project",
          title: "專案",
          links: [
            { id: "about", href: "/about", label: "關於" },
            { id: "architecture", href: "/docs/architecture", label: "架構" },
            { id: "evaluation", href: "/docs/evaluation", label: "評估" },
            { id: "changelog", href: "/docs/changelog", label: "變更記錄" },
            { id: "roadmap", href: "/docs/roadmap", label: "路線圖" },
            { id: "project-scope", href: "/docs/project-scope", label: "專案範疇" },
            { id: "security", href: "/docs/security", label: "安全" },
            { id: "github", href: "https://github.com/wenlan-app/wenlan", label: "GitHub" },
            { id: "rss", href: "/feed.xml", label: "RSS 訂閱" },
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
