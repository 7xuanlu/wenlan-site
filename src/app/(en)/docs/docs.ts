import { DEFAULT_AUTHOR, SITE_URL } from "../learn/articles";

export const DOCS_UPDATED_AT = "2026-07-09";

export type DocGroup = "After setup" | "Reference" | "Project";

export type DocCodeBlock = {
  label: string;
  code: string;
};

export type DocSection = {
  id?: string;
  aliases?: string[];
  heading: string;
  body: string[];
  bullets?: string[];
  code?: DocCodeBlock;
  link?: {
    label: string;
    href: string;
  };
};

export type DocPage = {
  slug: string;
  group: DocGroup;
  eyebrow: string;
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  keywords?: string[];
  publishedAt?: string;
  updatedAt: string;
  author: string;
  readingTime: string;
  summary: string[];
  sections: DocSection[];
  nextSlug?: string;
  howTo?: boolean;
};

const mcpConnectCommand = `~/.wenlan/bin/wenlan connect claude-code
# or: codex, cursor, claude-desktop, vscode, gemini`;

const mcpConfig = `{
  "mcpServers": {
    "wenlan": {
      "command": "/Users/you/.wenlan/bin/wenlan-mcp"
    }
  }
}`;

const mcpWenlanUrlCommand = "wenlan-mcp --origin-url http://127.0.0.1:7879";

const wenlanSetupCommand = "npx -y wenlan setup";

const architectureMap = `wenlan-server  -> local daemon on 127.0.0.1:7878
wenlan-core    -> storage, search, graph, pages, eval
wenlan CLI     -> setup, service management, recall, doctor
wenlan-mcp     -> stdio + Streamable HTTP MCP for AI clients
wenlan-types   -> shared HTTP/MCP wire types
plugin/        -> Claude Code slash commands and hooks
plugin-codex/  -> Codex skills and MCP runner`;

const evalSnapshot = `Benchmark                         Scope                         Recall@5   MRR     NDCG@10
LME_Oracle                        CE-reranked, 500 Q            93.6%     0.857   0.883
LME_S                             CE-reranked, deep N=90        87.7%     0.815   0.822`;

const serviceCommands = `wenlan status
wenlan doctor
wenlan start
wenlan stop`;

const packageSurfaceMap = `wenlan              Claude Code plugin package and setup entrypoint
plugin-codex/       Codex plugin source and local marketplace
wenlan-mcp          MCP connector package and Rust crate
wenlan-types        Shared HTTP/MCP wire types
GitHub Releases     Stable binaries, tags, and release notes`;

const packageInstallPaths = `# Codex plugin (recommended)
codex plugin marketplace add wenlan-app/wenlan
codex plugin add wenlan@7xuanlu-wenlan
# Start a new task, then run $wenlan

# Claude Code
/plugin marketplace add wenlan-app/wenlan
/plugin install wenlan@7xuanlu-wenlan
/wenlan

# Codex MCP-only: MCP tools, without Wenlan slash skills
npx -y wenlan setup
~/.wenlan/bin/wenlan connect codex

# Other local MCP client (replace cursor with the client name)
~/.wenlan/bin/wenlan connect cursor

# Manual MCP fallback
npx -y wenlan-mcp`;

const packageVerificationCommands = `~/.wenlan/bin/wenlan status
~/.wenlan/bin/wenlan doctor
~/.wenlan/bin/wenlan connect codex --dry-run
~/.wenlan/bin/wenlan connect cursor --dry-run`;

const releaseFlow = `merge to main
  -> release-please updates the release PR
  -> merge the release PR when ready to ship
  -> tag workflow builds binaries and publishes packages
  -> users refresh with npx -y wenlan setup`;

const releaseBumpRules = `fix:              patch release before 1.0
feat:             minor release before 1.0
BREAKING CHANGE:  minor release before 1.0
docs/test/chore:  no release entry by default`;

const pluginCommandRenames = `/wenlan:setup   ->  /wenlan  (or /wenlan setup to repair)
/setup          ->  /wenlan setup
/help           ->  /wenlan
/distill        ->  /wenlan distill
/pages          ->  /wenlan pages
/lint           ->  /wenlan lint
/curate         ->  /wenlan curate
/forget         ->  /wenlan forget
$wenlan:lint    ->  $wenlan lint  (Codex; same pattern for the others)`;

const rulesSyncCommands = `npx -y wenlan setup
# after you change a rules file:
wenlan rules status --sync`;

const undoCommands = `wenlan activity
wenlan undo          # list what you can undo
wenlan undo CODE     # undo one change`;

const skillCommands = `wenlan skills list
wenlan skills search "meeting notes"
wenlan skills install OWNER/REPO/SKILL`;

const teamStartCommands = `wenlan team start "Acme" --as "Qi"

# or on a server
docker run -d --name wenlan --restart unless-stopped -p 7879:7879 \\
  -v wenlan-data:/data ghcr.io/wenlan-app/wenlan-server team https://wenlan.example.com
docker logs wenlan   # prints the owner's invite link once`;

const memoryTypeValues = `identity     durable facts about the user
preference   habits, style choices, or user preferences
decision     a choice made with rationale
lesson       root cause, workaround, or technical insight
gotcha       sharp edge, warning, or negative learning
fact         durable knowledge about people, projects, or tools`;

const memoryTypeTiers = `Protected: identity, preference
Standard:  decision, lesson, gotcha, fact
Ephemeral: missing or invalid memory_type`;

const memoryTypeAliases = `profile    classify into identity or preference
knowledge  classify into fact, lesson, or gotcha
goal       deprecated; folds into identity
correction/custom/recap  legacy compatibility; folds into fact`;

const platformSupportBullets = [
  "macOS Apple Silicon - current prebuilt runtime, launchd user agent, and current desktop app target aarch64-apple-darwin.",
  "macOS Intel - no current prebuilt runtime in the release workflow; launchd code path exists, but treat it as source/dev-only; no current desktop app target.",
  "Linux x86_64 - current prebuilt runtime, systemd user unit, and a desktop app as an AppImage or .deb. It needs glibc 2.39 or newer, such as Ubuntu 24.04, Debian 13, or Fedora 40.",
  "Linux aarch64 glibc - current prebuilt runtime and systemd user unit; no current desktop app target.",
  "Windows x86_64 - current prebuilt runtime with bundled ONNX Runtime and Vulkan loader, plus a Task Scheduler ONLOGON task and a current desktop setup executable.",
];

const platformDataDirs = `macOS:   ~/Library/Application Support/wenlan/
Linux:   ~/.local/share/wenlan/ or $XDG_DATA_HOME/wenlan/
Windows: %LOCALAPPDATA%\\wenlan\\

Readable artifacts: ~/.wenlan/`;

const cliDailyCommands = `wenlan recall "wenlan website positioning"
wenlan search "MCP setup"
wenlan capture "We chose spaces for client separation" --type decision
wenlan memories --limit 10`;

const agentCommands = `wenlan agents list
wenlan agents show claude-code
wenlan agents edit claude-code --trust trusted --enabled true`;

const spaceCommands = `wenlan spaces list
# If career is absent, register it first:
wenlan spaces add career
wenlan spaces show career
wenlan spaces default career
wenlan spaces default
WENLAN_SPACE=career claude`;

const spaceResolverChain = `1. WENLAN_SPACE strict pin
2. explicit Space argument
3. WENLAN_DEFAULT_SPACE fallback
4. ~/.wenlan/spaces.toml cwd-prefix mapping
5. current git repo basename, if registered
6. unscoped`;

const spacesTomlExample = `[[mapping]]
prefix = "~/Repos/origin"
space  = "origin"

[[mapping]]
prefix = "~/notes/career"
space  = "career"`;

const importPortabilityCommands = `# readable Wenlan artifacts
ls ~/.wenlan/pages/
ls ~/.wenlan/sessions/

# migrate selected durable notes explicitly
~/.wenlan/bin/wenlan capture "Imported note: <durable context>" --type fact`;

const gitHistoryCommands = `git -C ~/.wenlan/pages rev-parse --show-toplevel
# If the reported root is your intended repository:
git -C ~/.wenlan/pages log --oneline -20 -- .`;

const captureExamples = `/capture We chose source-backed pages because summaries need provenance.
/capture Supersedes earlier setup docs: Windows now uses a Task Scheduler ONLOGON task.
/capture Gotcha: Do not paste private memory contents into public issues.`;

const reviewCommands = `/wenlan curate captures
/wenlan curate revisions
/recall "what changed about the setup path"
/wenlan forget mem_abc123`;

const reviewMcpTools = `list_pending             unconfirmed captures
confirm_memory           accept one capture by source_id
list_pending_revisions   staged correction/revision rows
accept_revision          apply a pending revision
dismiss_revision         keep the current memory
dismiss_contradiction    mark a conflict as handled
list_rejections          quality-gate rejects`;

const httpSurfaces = `/api/health
/api/status
/api/setup/status
/api/memory/store
/api/memory/search
/api/chat-context
/api/memory/list
/api/memory/confirm/{id}
/api/distill
/api/pages
/api/pages/search
/api/pages/{id}/sources
/api/on-device-model
/api/setup/anthropic-key`;

const apiHealthExamples = `curl -s http://127.0.0.1:7878/api/health
curl -s http://127.0.0.1:7878/api/status
curl -s http://127.0.0.1:7878/api/setup/status`;

const apiMemoryExamples = `curl -s -X POST http://127.0.0.1:7878/api/memory/store \\
  -H 'content-type: application/json' \\
  -d '{
    "content": "We chose spaces for client separation because context bleed is risky.",
    "memory_type": "decision",
    "source_agent": "local-script",
    "space": "work"
  }'

curl -s -X POST http://127.0.0.1:7878/api/memory/search \\
  -H 'content-type: application/json' \\
  -d '{
    "query": "client separation decision",
    "limit": 5,
    "space": "work",
    "rerank": false
  }'`;

const apiContextExamples = `curl -s -X POST http://127.0.0.1:7878/api/chat-context \\
  -H 'content-type: application/json' \\
  -d '{
    "query": "wenlan website docs",
    "max_chunks": 8,
    "space": "work"
  }'`;

const apiReviewExamples = `curl -s -X POST http://127.0.0.1:7878/api/memory/list \\
  -H 'content-type: application/json' \\
  -d '{ "confirmed": false, "limit": 10 }'

curl -s -X POST http://127.0.0.1:7878/api/memory/confirm/mem_abc123 \\
  -H 'content-type: application/json' \\
  -d '{ "confirmed": true }'`;

const apiPageExamples = `curl -s -X POST http://127.0.0.1:7878/api/pages/search \\
  -H 'content-type: application/json' \\
  -d '{ "query": "distillation architecture", "limit": 5 }'

curl -s http://127.0.0.1:7878/api/pages/page_abc123/sources`;

const typedClientSurfaces = `wenlan-server  HTTP backend daemon
wenlan-mcp     MCP server wrapper for AI tools
wenlan CLI     setup, doctor, recall, search, capture, memories
local clients  Rust tools that call the daemon directly`;

const typedClientInstall = `cargo add wenlan-types

# then use the shared request/response structs
# instead of passing untyped JSON through your tool`;

const buildFromSourceCommands = `git clone https://github.com/wenlan-app/wenlan.git
cd wenlan
cargo build --workspace
cargo run -p wenlan-server

# before a PR
cargo fmt --check --all
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace`;

const testLayerMap = `Local iteration      targeted cargo test / cargo check
Pre-commit          cargo fmt --all + clippy on changed crates
Pre-push            workspace clippy + workspace library tests
PR CI               fmt, lint, tests for daemon crates
Coverage            informational on PR, not a local gate
Manual eval         GPU/API-backed benchmarks, run on demand`;

const contributorVerificationCommands = `cargo fmt --check --all
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace

# faster iteration examples
cargo test -p wenlan-core --lib
cargo test -p wenlan-server`;

const hookSetupCommands = `bash scripts/setup-hooks.sh

# hooks then run focused checks before commit/push
git commit
git push`;

const developmentBoundaryRules = `wenlan-core      business logic; no Axum or Tauri
wenlan-server    HTTP framing, not business logic
wenlan-types     lightweight shared wire types
wenlan-mcp       typed daemon responses, no JSON passthrough
route handlers   snapshot state before awaits`;

const developmentSafetyRules = `SQL:       parameterized queries only
NULL:      store Option<T> as SQL NULL
UTF-8:     do not byte-index Rust strings
Batch SQL: wrap multi-row mutations in BEGIN/COMMIT
Privacy:   redact memory contents in issues`;

const developmentGotchas = `Product daemon: 127.0.0.1:7878 + platform data dir
Isolated dev:   WENLAN_PORT=7879 WENLAN_DATA_DIR=/tmp/wenlan-test
Squash merges:  verify by commit message/body, not git cherry alone
Worktrees:      gitignored caches are per-checkout`;

export const docPages: DocPage[] = [
  {
    slug: "daily-workflow",
    group: "After setup",
    eyebrow: "Workflow",
    howTo: true,
    title: "Save a Decision and Reuse It",
    description: "Keep the reason behind a decision, then find it in a new AI conversation without explaining it again.",
    metaTitle: "Save and Reuse Decisions with Wenlan | Docs",
    metaDescription: "Save a project decision with Wenlan, retrieve it in a fresh AI conversation, and use a handoff to carry unfinished work into the next session.",
    keywords: [
      "Wenlan daily workflow",
      "AI session handoff",
      "memory capture workflow",
      "Claude Code workflow",
      "MCP daily workflow"
    ],
    publishedAt: "2026-10-23",
    updatedAt: "2026-10-27",
    author: DEFAULT_AUTHOR,
    readingTime: "3 min read",
    summary: [
      "You need Wenlan running and a connected AI tool. The examples below use the Claude Code plugin.",
      "You are done when a fresh conversation retrieves the decision and its reason from Wenlan."
    ],
    sections: [
      {
        heading: "Before you start",
        body: [
          "Complete setup and use the same Wenlan library and Space throughout this example. A Space keeps the project’s knowledge together.",
          "The launch decision below is fictional. Replace it with a decision from your work; do not save it as a real project fact."
        ],
        id: "start-with-context",
        link: {
          label: "Set up Wenlan first",
          href: "/docs/get-started"
        }
      },
      {
        heading: "Save the decision and its reason",
        body: [
          "Imagine you have decided to launch a project on the web before building a mobile app. Save both the choice and the constraint behind it.",
          "In Claude Code, send this command. Check the saved memory and the Space returned by the capture tool: it should contain the decision, reason, and condition for revisiting it in the intended Space."
        ],
        id: "capture-only-durable-knowledge",
        code: {
          label: "Claude Code · fictional example",
          code: "/capture For Project Atlas, launch the web version first because the two-person team cannot maintain separate mobile apps yet. Revisit native apps after the web launch."
        },
        link: {
          label: "Choose a Space",
          href: "/docs/spaces"
        }
      },
      {
        heading: "Find it in a new conversation",
        body: [
          "Start a fresh conversation with the same Wenlan connection and run the /recall command below. Compare the Space shown with the Space reported when you saved the decision. If they differ, select the matching Space using the Spaces guide and try again.",
          "The result should say “web first” and explain the maintenance constraint. Open the returned memory to check it. A plausible answer without a matching saved record does not verify recall."
        ],
        id: "recall-when-history-matters",
        code: {
          label: "Claude Code · new conversation",
          code: "/recall Project Atlas launch decision"
        },
        link: {
          label: "If the saved decision is missing",
          href: "/docs/troubleshooting"
        }
      },
      {
        heading: "Carry unfinished work into the next session",
        body: [
          "Use /handoff when you want to preserve more than one fact: what changed, what remains open, and where to resume. Check its summary before relying on it.",
          "In the next session, /brief reads the current Space’s Brief. Use it to get oriented; use /recall for a specific past decision. You do not need to run every command for every chat."
        ],
        id: "end-with-a-handoff",
        code: {
          label: "Claude Code · finish this session",
          code: "/handoff"
        }
      },
      {
        heading: "Organize repeated findings when you need them",
        body: [
          "Saved memories are searchable immediately; turning them into Wiki pages is optional. When several findings belong together, ask your connected AI to organize them with /wenlan steep.",
          "Automatic background upkeep is a separate mode that needs a configured model. Human-edited or review-locked pages can require approval before an update is applied."
        ],
        id: "maintain-memory-when-it-grows",
        link: {
          label: "Understand Wiki updates and approval",
          href: "/docs/source-backed-pages"
        }
      }
    ],
    nextSlug: "core-concepts"
  },
  {
    slug: "capture-quality",
    group: "After setup",
    eyebrow: "Capture",
    title: "Capture Quality",
    description:
      "Decide what belongs in Wenlan: durable facts, decisions, lessons, gotchas, corrections, and project context.",
    metaTitle: "Wenlan Capture Quality | Docs",
    metaDescription:
      "Learn what to capture in Wenlan, what to skip, how to write useful atomic memories, and how corrections, review, distill, and forget fit the memory loop.",
    keywords: [
      "Wenlan capture",
      "AI memory capture",
      "what to capture",
      "memory correction",
      "Claude Code capture",
    ],
    updatedAt: "2027-01-01",
    author: DEFAULT_AUTHOR,
    readingTime: "5 min read",
    summary: [
      "Good captures are durable, atomic, specific, and include why the fact matters.",
      "Skip tool output, command logs, filler, temporary todos, and facts the repo can derive directly.",
    ],
    sections: [
      {
        heading: "The capture test",
        body: [
          "Capture one durable memory when a future AI session would waste time rediscovering it or would make a worse decision without it.",
          "The best captures name the project, tool, person, decision, or constraint and include the reason it matters. That gives retrieval enough surface area to find it later.",
        ],
      },
      {
        heading: "Good capture shapes",
        body: [
          "Wenlan works best when each memory carries one idea. One idea per capture makes deduplication, supersession, review, and organizing pages easier.",
          "Use capture for decisions, lessons, gotchas, preferences, project constraints, corrections, and durable facts about how work should continue.",
        ],
        code: {
          label: "Claude Code",
          code: captureExamples,
        },
      },
      {
        heading: "What to skip",
        body: [
          "Do not store raw command output, long logs, temporary todos, or facts that are already obvious from source files. Wenlan keeps durable work context for future agents; it is not a transcript archive.",
          "If the source artifact is the authority, keep the capture short and point to the decision or lesson that a future agent should remember.",
        ],
        bullets: [
          "Skip: full test output, stack traces, generated diffs, and tool logs.",
          "Skip: conversational filler, acknowledgements, and one-off status messages.",
          "Skip: repo facts an agent can read directly, unless the important part is why that fact matters.",
        ],
      },
      {
        heading: "Corrections and supersession",
        body: [
          "When a fact changes, capture the correction instead of silently editing history in your head. Name what it supersedes and why the new fact should replace the old one.",
          "For a wrong record, use /wenlan forget with the memory ID. It leaves search and pages, its text is kept, and you can restore it. For a sensitive record you want deleted for good, delete the memory permanently in the app, which only you can do.",
        ],
      },
      {
        heading: "Review and distill",
        body: [
          "/wenlan curate is for inspecting pending captures or revisions. /wenlan distill is for turning repeated clusters into readable pages.",
          "Use review when trust is the question. Use distill when synthesis is the question.",
        ],
      },
    ],
    nextSlug: "review-and-trust",
  },
  {
    slug: "review-and-trust",
    group: "After setup",
    eyebrow: "Trust",
    title: "Review and Trust",
    description:
      "Understand how Wenlan keeps uncertain memory visible: pending captures, revisions, contradictions, rejections, confirm, and forget.",
    metaTitle: "Wenlan Review and Trust | Docs",
    metaDescription:
      "Learn how Wenlan handles review queues, pending captures, memory revisions, contradictions, quality-gate rejections, confirm, forget, and trust before distillation.",
    keywords: [
      "Wenlan review",
      "Wenlan trust",
      "pending memories",
      "memory revisions",
      "AI memory contradictions",
    ],
    updatedAt: "2027-01-01",
    author: DEFAULT_AUTHOR,
    readingTime: "5 min read",
    summary: [
      "Review is the trust layer between raw captures and context your future agent should rely on.",
      "Use review for uncertain captures, pending revisions, or changing facts; use distill when related trusted memories deserve a readable page.",
    ],
    sections: [
      {
        heading: "Review before trust",
        body: [
          "Wenlan should not silently trust every captured sentence. Some facts are low-confidence, duplicated, contradicted, superseded, or too vague to promote into future context.",
          "Wenlan keeps those states visible so the human can confirm, correct, dismiss, forget, or let the daemon keep the item out of trusted context.",
        ],
      },
      {
        heading: "Capture queue",
        body: [
          "Use /wenlan curate captures when you want to walk unconfirmed memories. Confirm the captures that are durable and reject or forget the ones that should not carry forward.",
          "In MCP-only clients, list_pending and confirm_memory expose the same basic flow: inspect candidates, then confirm one source_id when it is worth keeping.",
        ],
        code: {
          label: "Claude Code",
          code: reviewCommands,
        },
      },
      {
        heading: "Revisions and supersession",
        body: [
          "When a fact changes, prefer a correction that supersedes the old memory over a silent rewrite. The old context still explains why future sessions might see a historical decision.",
          "/wenlan curate revisions is for staged memory updates. Accept a revision when the new statement is the right current record; dismiss it when the old memory should remain.",
        ],
      },
      {
        heading: "Contradictions",
        body: [
          "Contradictions are not always bugs. They often mean the project changed, the user corrected course, or two contexts are being mixed.",
          "When Wenlan surfaces a contradiction, decide whether the newer fact supersedes the older one, whether the memories belong in different spaces, or whether one should be forgotten because it is simply wrong.",
        ],
      },
      {
        heading: "Quality-gate rejections",
        body: [
          "Some attempted captures should never become memory: duplicates, low-quality fragments, tool output, logs, or transient status. Rejections are useful diagnostic records, not a failure of the work loop.",
          "Use rejections when you are debugging why a capture did not appear. Do not treat every rejected item as something to recover.",
        ],
      },
      {
        heading: "MCP tool map",
        body: [
          "The MCP connector exposes review and trust operations for clients that do not have Claude Code slash commands.",
          "Destructive or authority-changing tools require care. Get the source_id from recall, list_pending, or a page's source list before confirming, forgetting, or resolving a revision.",
        ],
        code: {
          label: "MCP tools",
          code: reviewMcpTools,
        },
      },
      {
        heading: "When to forget",
        body: [
          "Use forget when a memory should no longer be found or used. Its text is kept, and you can restore it. For a sensitive capture you want deleted for good, delete the memory permanently in the app. An AI tool can't do that.",
          "For ordinary changes, prefer a correction with supersession. That keeps the reasoning trail visible while steering future context toward the newer fact.",
        ],
        link: {
          label: "Read data and privacy",
          href: "/docs/data-and-privacy",
        },
      },
    ],
    nextSlug: "core-concepts",
  },
  {
    slug: "core-concepts",
    group: "After setup",
    eyebrow: "Concepts",
    title: "How Your Knowledge Fits Together",
    description: "Memories hold individual findings. Wiki pages connect them. A Brief helps your next AI conversation pick up the work.",
    metaTitle: "Memories, Wiki Pages, and Briefs in Wenlan | Docs",
    metaDescription: "Understand Wenlan with one project example: save a decision, organize related findings into a cited Wiki page, and bring the right context into a new AI session.",
    keywords: [
      "Wenlan core concepts",
      "AI memory model",
      "memory sessions",
      "distilled pages",
      "local index"
    ],
    publishedAt: "2026-10-23",
    updatedAt: "2026-10-26",
    author: DEFAULT_AUTHOR,
    readingTime: "3 min read",
    summary: [
      "Save a finding once, retrieve it on its own, or use it as a source for a Wiki page.",
      "Your AI tools can use the same Wenlan library. They still need permission to access the relevant Space."
    ],
    sections: [
      {
        heading: "A memory keeps one useful finding",
        body: [
          "Suppose your project will launch on the web first because a small team cannot maintain mobile apps yet. That choice and its reason make one useful memory.",
          "A memory can also be a fact, preference, lesson, or warning. Keep enough context that someone reading it next month can understand when it applies."
        ],
        id: "memory",
        link: {
          label: "Try saving and retrieving a decision",
          href: "/docs/daily-workflow"
        }
      },
      {
        heading: "A session is the conversation where work happens",
        body: [
          "During a session, you might discuss launch options, reject a few ideas, and choose an approach. The whole conversation is not equally useful later.",
          "Saving the final decision gives your next conversation something specific to retrieve. Do not assume that every message in every connected tool has been saved."
        ],
        id: "session"
      },
      {
        heading: "A handoff helps you resume",
        body: [
          "At the end of that session, a handoff can record the decision, the work completed, and the remaining task—such as drafting the launch checklist.",
          "The Space’s Brief gives the next session a starting point. It is different from search: read the Brief to get oriented, then recall a particular detail when you need it."
        ],
        id: "handoff"
      },
      {
        heading: "A Wiki page connects related findings",
        body: [
          "Later, you might save the launch date, supported browsers, and release checklist. A Wiki page can bring those findings together into a launch plan with citations.",
          "Open a citation to inspect the material behind a claim. If a tracked source changes in Wenlan, dependent pages can be refreshed. Whether the new text is applied directly or waits for approval depends on the page’s ownership and review lock."
        ],
        id: "pages",
        link: {
          label: "See how pages update",
          href: "/docs/source-backed-pages"
        }
      },
      {
        heading: "Your AI tool connects to the library",
        body: [
          "The desktop app lets you browse and edit the library. Connected tools such as Claude Code and Codex can search it and use what they find in a conversation.",
          "Underneath, a local service—the daemon—stores the data and handles retrieval. MCP is the connection that lets an AI tool talk to that service. You do not need to understand the server architecture to save your first memory."
        ],
        id: "daemon-and-mcp",
        link: {
          label: "Connect your AI tool",
          href: "/docs/mcp-clients"
        }
      },
      {
        heading: "Markdown is readable; the index makes it searchable",
        body: [
          "Wiki pages and session notes have readable Markdown files. A local database also keeps memories, links, indexes, and update state.",
          "For a full backup or migration, preserve the documented data directory rather than copying only the Markdown pages."
        ],
        id: "markdown-plus-local-index",
        link: {
          label: "Back up your library",
          href: "/docs/backup-and-migration"
        }
      },
      {
        heading: "Which parts need a model?",
        body: [
          "Saving and searching do not require you to configure a separate language model. Your connected AI can help write memories and organize pages during a conversation.",
          "Automatic background organization and page synthesis need their assigned models. You can choose local or supported remote providers; the provider choice affects where the material is processed."
        ],
        id: "no-model-required",
        link: {
          label: "Choose models and understand data sharing",
          href: "/docs/models-and-keys"
        }
      }
    ],
    nextSlug: "source-backed-pages"
  },
  {
    slug: "rules-and-skills",
    group: "After setup",
    eyebrow: "Rules and skills",
    title: "Keep Rules and Skills in Sync",
    description:
      "Change a rule or add a skill in one AI tool, and Wenlan brings it to the others. See what spreads by itself, what asks first, and how to undo it.",
    metaTitle: "Sync Rules and Skills Across AI Tools | Docs",
    metaDescription:
      "Keep the same personal rules and skills in Claude Code, Codex, Cursor, and Gemini CLI: what Wenlan syncs by itself, what waits for your yes, and how to undo a change.",
    keywords: [
      "sync AI coding rules",
      "sync CLAUDE.md and AGENTS.md",
      "share skills across AI tools",
      "Wenlan rules",
      "Wenlan skills",
    ],
    publishedAt: "2026-12-23",
    updatedAt: "2026-12-31",
    author: DEFAULT_AUTHOR,
    readingTime: "4 min read",
    summary: [
      "Add a simple rule in one tool, and Wenlan writes it into the rules files your other connected tools read.",
      "Anything that needs a decision waits for your yes. Changes Wenlan makes for you come with an undo.",
    ],
    sections: [
      {
        heading: "Try it with one rule",
        id: "try-one-rule",
        body: [
          "Run setup once. It connects the AI tools it finds and brings in the rules and skills they already have.",
          "Then add a line such as \"- List risks first in code reviews.\" to the end of ~/.claude/CLAUDE.md. Wenlan picks it up on the next sync, or right away with the command below. The same line then appears in the rules files for Codex (~/.codex/AGENTS.md), Gemini CLI (~/.gemini/GEMINI.md), and Cursor (~/.cursor/rules/wenlan.mdc).",
        ],
        code: { label: "Set up, then sync now", code: rulesSyncCommands },
      },
      {
        heading: "What spreads by itself, and what asks first",
        id: "what-asks-first",
        body: [
          "Simple changes go to your other tools by themselves. Changes that could surprise you wait for your answer, in your AI tool, in the app, or with wenlan rules review.",
        ],
        bullets: [
          "By itself: a plain list line added at the end of a rules file, and a new skill that is one text file.",
          "Asks first: paragraphs, headings, code blocks, and lines you delete from a rules file.",
          "Asks first: a skill that contains a key, a script, or extra files, so you can look inside before other tools get it.",
          "Asks first: an update to someone else's skill that lets your AI tools do more, and an AI tool taking out one of your limits.",
          "By itself: an improvement you make to one of your own skills in one tool. Wenlan tells you once, and you can undo it.",
          "Asks first: a skill that two tools changed differently, and a skill that can run something on your computer.",
        ],
      },
      {
        heading: "Undo a change",
        id: "undo",
        body: [
          "A change Wenlan made for you shows on the Rules or Skills page with Undo beside it, and you can undo it for 14 days. In the terminal, wenlan activity shows what changed and which tool did it, and wenlan undo lists what you can still take back. From v0.24.3, See what changed on a page offers to put the earlier text back.",
        ],
        code: { label: "See and undo changes", code: undoCommands },
      },
      {
        heading: "Skills",
        id: "skills",
        body: [
          "Open Plugins, then Skills, to see every skill, which tools have it, and where it came from. You can also find a skill on skills.sh, read all of it with its safety checks, and install it for your tools.",
        ],
        code: { label: "Skills from the terminal", code: skillCommands },
      },
      {
        heading: "Project rules stay in the project",
        id: "project-rules",
        body: [
          "Wenlan reads a repository's AGENTS.md as the rules for that project. It does not copy them into your personal rules files, so one project's habits do not follow you into the next.",
        ],
      },
      {
        heading: "Turn it off or go back",
        id: "turn-off",
        body: [
          "wenlan rules off stops syncing and leaves the files as they are. wenlan rules restore puts each tool's original setup back and keeps the rules you added since. If you changed one of your own rules in a tool's file, Restore leaves that file alone.",
          "Written rules guide an AI tool, but it can still ignore them. Use repository or system permissions for anything that must be enforced.",
        ],
        code: { label: "Stop or restore", code: "wenlan rules off\nwenlan rules restore" },
      },
    ],
    nextSlug: "teams",
  },
  {
    slug: "memory-types",
    group: "Reference",
    eyebrow: "Memory",
    title: "Wenlan Memory Types and memory_type Values",
    description:
      "Choose the right Wenlan memory_type for identity, preference, decision, lesson, gotcha, or fact captures.",
    metaTitle: "Wenlan Memory Types and memory_type Values | Docs",
    metaDescription:
      "Reference Wenlan memory_type values for identity, preference, decision, lesson, gotcha, and fact, with selection rules, stability tiers, and aliases.",
    keywords: [
      "Wenlan memory types",
      "Wenlan memory_type",
      "AI work memory taxonomy",
      "Wenlan capture types",
      "Wenlan memory schema",
    ],
    updatedAt: "2026-07-10",
    author: DEFAULT_AUTHOR,
    readingTime: "5 min read",
    summary: [
      "Quick answer: Wenlan uses six canonical memory_type values: identity, preference, decision, lesson, gotcha, and fact.",
      "Choose the type that explains why the capture matters later. Corrections are valid content, but correction is not a canonical memory_type value.",
    ],
    sections: [
      {
        heading: "Quick answer: which memory_type to use",
        body: [
          "The daemon stores canonical memory_type values as lowercase strings. Claude Code skills pick one of these values in local memory mode; model-equipped daemon paths can classify on the daemon side.",
          "Use the type that best explains why the memory should matter later, not merely the first label that seems plausible.",
        ],
        code: {
          label: "memory_type",
          code: memoryTypeValues,
        },
      },
      {
        heading: "How to choose",
        body: [
          "Use decision for a concrete choice with rationale. Use preference for a recurring user habit or style. Use lesson when the work produced a reusable insight.",
          "Use gotcha for traps and warnings. Use fact for durable knowledge about people, projects, tools, or the work itself. Use identity only for durable facts about the user.",
        ],
        link: {
          label: "Read capture quality",
          href: "/docs/capture-quality",
        },
      },
      {
        heading: "Corrections and supersession",
        body: [
          "A correction is a kind of capture intent, not a canonical memory_type. When a fact changes, capture the corrected statement and include what it supersedes.",
          "Wenlan can then surface revision or supersession behavior while keeping future recall pointed at the current fact.",
        ],
        link: {
          label: "Read review and trust",
          href: "/docs/review-and-trust",
        },
      },
      {
        heading: "Stability tiers",
        body: [
          "Wenlan treats identity and preference as protected because they describe the user. Standard work memories can still be important, but they are easier to supersede when new work changes the current record.",
          "Missing or invalid types are treated as ephemeral at the stability boundary. Good captures should avoid leaving the type ambiguous when the agent can classify confidently.",
        ],
        code: {
          label: "Stability",
          code: memoryTypeTiers,
        },
      },
      {
        heading: "Aliases and compatibility",
        body: [
          "Some high-level or legacy labels can still appear at API boundaries. They exist for compatibility or classification flows, not as the six user-facing values agents should prefer.",
          "For new captures, choose one of the canonical values unless the daemon or skill explicitly handles the alias.",
        ],
        code: {
          label: "Aliases",
          code: memoryTypeAliases,
        },
      },
      {
        heading: "API usage",
        body: [
          "memory/store accepts memory_type as an optional field. If you provide it, use the canonical lowercase value.",
          "If you are building a Rust local tool, prefer wenlan-types so invalid values fail visibly instead of drifting through untyped JSON.",
        ],
        link: {
          label: "Read typed clients",
          href: "/docs/typed-clients",
        },
      },
    ],
    nextSlug: "glossary",
  },
  {
    slug: "glossary",
    group: "Reference",
    eyebrow: "Glossary",
    title: "Glossary",
    description:
      "A quick map of Wenlan terms: memory, handoff, page, space, daemon, MCP, local index, provenance, and eval language.",
    metaTitle: "Wenlan Glossary | Docs",
    metaDescription:
      "Define Wenlan product terms including memories, handoffs, pages, spaces, daemon, MCP connector, Markdown projection, local index, provenance, revisions, and retrieval metrics.",
    keywords: [
      "Wenlan glossary",
      "AI work memory terms",
      "Wenlan terminology",
      "MCP memory glossary",
      "AI memory vocabulary",
    ],
    publishedAt: "2026-10-23",
    updatedAt: "2027-01-01",
    author: DEFAULT_AUTHOR,
    readingTime: "5 min read",
    summary: [
      "Use this glossary when a docs page mentions a Wenlan term and you need the short version before continuing.",
      "The important distinction: readable artifacts are for humans, the local daemon and index are for retrieval, and MCP is how agents reach the same store.",
    ],
    sections: [
      {
        heading: "Workflow terms",
        body: [
          "Memory: one durable idea from AI work, such as a decision, lesson, gotcha, preference, fact, or correction.",
          "Capture: the act of storing one durable idea. Handoff: the end-of-session record that tells the next agent what changed, what remains open, and where to continue.",
        ],
        bullets: [
          "Brief: session-start context loaded from recent status, handoffs, and topic-relevant memory.",
          "Recall: targeted search for a specific past fact or thread.",
          "Distill: organize related memories into source-backed pages.",
          "Review: inspect uncertain captures, revisions, contradictions, or rejected items before trusting them.",
        ],
      },
      {
        heading: "Storage terms",
        body: [
          "Page: a readable Markdown document organized from related memories, with source memory IDs preserved for provenance.",
          "Markdown projection: the human-readable artifact layer under ~/.wenlan. Local index: the daemon-owned libSQL store that powers embeddings, FTS, graph context, pages, metadata, and retrieval.",
        ],
        bullets: [
          "Source-backed: a page or claim traces back to memory IDs instead of appearing as an unsourced summary.",
          "Page revisions: Wenlan’s built-in history of page changes. Optional Git history: commits you make in your own repository of readable files.",
          "Page source: a memory that contributed to a page.",
        ],
      },
      {
        heading: "Runtime terms",
        body: [
          "Daemon: wenlan-server, the local process on 127.0.0.1:7878 that owns storage, search, pages, graph context, distill cycles, and the HTTP API.",
          "MCP connector: wenlan-mcp, the process MCP clients launch so agents can call Wenlan tools. CLI: the wenlan command-line tool for setup, status, doctor, recall, search, capture, memories, spaces, models, keys, and MCP config.",
        ],
        bullets: [
          "Claude Code plugin: the slash-command workflow layer around the same daemon and MCP connector.",
          "MCP-only setup: local runtime plus MCP tools, without Claude Code slash skills.",
          "Local memory mode: core capture, search, recall, and artifacts without an additional language model or API key; local search uses a downloaded embedding model.",
        ],
      },
      {
        heading: "Trust terms",
        body: [
          "Confirmed memory: a memory accepted as trustworthy enough to carry forward. Pending memory: a capture that still needs review or confidence improvement.",
          "Supersession: a newer memory replaces an older fact while preserving the history of why the old fact existed.",
        ],
        bullets: [
          "Revision: a proposed update to an existing memory or page.",
          "Contradiction: two memories conflict and need human or daemon-side resolution.",
          "Quality-gate rejection: a capture attempt discarded before storage because it was duplicate, low-signal, or otherwise not useful memory.",
          "Forget: take a memory out of search and pages by ID. It can be restored.",
        ],
      },
      {
        heading: "Separation terms",
        body: [
          "Space: a named memory bucket such as work, personal, client-X, or a project name. Spaces reduce context bleed while keeping one daemon and one install.",
          "Active space: the bucket chosen by WENLAN_SPACE, an explicit argument, a fallback, a directory mapping, or the current repository.",
        ],
        link: {
          label: "Read spaces",
          href: "/docs/spaces",
        },
      },
      {
        heading: "Evaluation terms",
        body: [
          "Recall@5 measures whether relevant context appears in the top five retrieved results. MRR rewards putting the first relevant result higher. NDCG@10 rewards strong ranking across the top ten.",
          "Wenlan's public numbers are retrieval-only evals, not end-to-end answer-quality guarantees. They show whether retrieval surfaces relevant context, not whether a downstream model always reasons correctly.",
        ],
        link: {
          label: "Read evaluation",
          href: "/docs/evaluation",
        },
      },
    ],
    nextSlug: "architecture",
  },
  {
    slug: "architecture",
    group: "Reference",
    eyebrow: "Architecture",
    title: "Architecture",
    description:
      "How Wenlan is put together: one local daemon, thin clients, shared wire types, local artifacts, and retrieval owned by wenlan-core.",
    metaTitle: "Wenlan Architecture | Docs",
    metaDescription:
      "Understand Wenlan's daemon-first architecture, Cargo workspace crates, local and remote MCP paths, Claude Code and Codex plugins, local data layout, and retrieval pipeline.",
    keywords: [
      "Wenlan architecture",
      "Wenlan daemon",
      "wenlan-core",
      "wenlan-mcp architecture",
      "local AI work memory architecture",
    ],
    publishedAt: "2026-10-23",
    updatedAt: "2026-10-27",
    author: DEFAULT_AUTHOR,
    readingTime: "7 min read",
    summary: [
      "Wenlan is daemon-first: wenlan-server owns storage, search, pages, graph context, distill cycles, and the HTTP API.",
      "Claude Code, Codex, ChatGPT, other MCP clients, the CLI, and local tools are clients over the same source-backed Wenlan system.",
    ],
    sections: [
      {
        heading: "The boundary",
        body: [
          "Wenlan keeps product behavior in one local daemon instead of scattering memory logic across every client. The daemon listens on 127.0.0.1:7878 and owns the database, embeddings, search, pages, graph context, and distill cycles.",
          "That boundary is what lets Claude Code, Codex, Cursor, Claude Desktop, Gemini CLI, VS Code, ChatGPT, Claude.ai, and terminal commands build on the same source-backed wiki without each tool inventing its own store.",
        ],
      },
      {
        heading: "Workspace map",
        body: [
          "The public repository is a Cargo workspace. The local runtime, CLI, MCP server, shared wire types, core logic, Claude Code plugin, Codex plugin, and AGPL-3.0-only desktop app crate now live together in the versioned monorepo.",
        ],
        code: {
          label: "Repository map",
          code: architectureMap,
        },
      },
      {
        heading: "Runtime flow",
        body: [
          "A client stores or recalls memory through HTTP, MCP, or the CLI. wenlan-server frames the request and calls wenlan-core. wenlan-core handles storage, hybrid retrieval, knowledge graph context, pages, quality gates, enrichment, and eval-facing logic.",
          "The client receives a compact response: memories, pages, decisions, graph context, or diagnostic state. The source of truth stays local.",
        ],
        bullets: [
          "Claude Code and Codex plugins: slash workflows such as /wenlan, /brief, /capture, /recall, and /handoff.",
          "wenlan-mcp: MCP tools such as context, capture, recall, distill, list_pending, confirm_memory, forget, and doctor.",
          "wenlan CLI: setup, background service management, status, recall, search, capture, memories, spaces, models, keys, and doctor.",
        ],
      },
      {
        heading: "Storage and retrieval",
        body: [
          "The local database uses libSQL for document chunks, vector search, FTS5 search, graph tables, pages, and metadata. Recall combines vector search, full-text search, graph context, and relevant pages with Reciprocal Rank Fusion.",
          "Human-facing artifacts stay under ~/.wenlan. Pages and session logs are Markdown. The daemon-owned database remains the retrieval source of truth; readable artifacts are the projection people can inspect.",
        ],
      },
      {
        heading: "Model paths",
        body: [
          "Local search uses a downloaded embedding model that runs on your machine without an API key. The core memory loop does not require an additional language model.",
          "On-device models and Anthropic keys are optional. They unlock heavier extraction, page synthesis, recaps, and richer graph work, but the basic memory loop does not depend on them.",
        ],
      },
      {
        heading: "Platform services",
        body: [
          "Wenlan installs a local runtime into ~/.wenlan/bin. The service manager differs by operating system: launchd on macOS, systemd user units on Linux, and a per-user Task Scheduler logon task on Windows.",
          "The same daemon contract is used across platforms. Current prebuilt runtime artifacts cover macOS Apple Silicon, Linux x86_64, Linux aarch64 glibc, and Windows x86_64; macOS Intel should be treated as source/dev-only until a public release workflow publishes that artifact again.",
        ],
      },
      {
        heading: "Why this shape",
        body: [
          "The daemon-first shape keeps memory behavior consistent. It also makes Wenlan easier to test: wenlan-core has no Axum or Tauri dependency, wenlan-types stays lightweight, and clients do not own business logic.",
          "For users, the practical result is simpler: one local home for AI work context, with multiple tools reading and writing through the same boundary.",
        ],
        link: {
          label: "View the source repository",
          href: "https://github.com/wenlan-app/wenlan",
        },
      },
    ],
    nextSlug: "product-matrix",
  },
  {
    slug: "product-matrix",
    group: "Reference",
    eyebrow: "Matrix",
    title: "Choose Your Wenlan Setup",
    description: "Use the desktop app to manage your library, a plugin to work in Claude Code or Codex, or MCP to connect another AI tool.",
    metaTitle: "Choose Your Wenlan Setup | Docs",
    metaDescription: "Choose between the Wenlan desktop app, Claude Code and Codex plugins, local MCP connections, and Web Access. Find the right setup and platform guide.",
    keywords: [
      "Wenlan product matrix",
      "Wenlan platform matrix",
      "Wenlan desktop app",
      "Wenlan MCP clients",
      "Wenlan Codex plugin"
    ],
    publishedAt: "2026-10-23",
    updatedAt: "2026-10-26",
    author: DEFAULT_AUTHOR,
    readingTime: "2 min read",
    summary: [
      "These are ways to use the same knowledge library, not separate products you must install one by one.",
      "Start with the app or the guide for your AI tool. Use the technical references only when you need them."
    ],
    sections: [
      {
        heading: "I want to browse and edit my knowledge",
        body: [
          "Start with the desktop app. Use it to read memories and Wiki pages, manage sources, and review proposed changes. You can connect an AI tool afterward.",
          "The desktop app is optional for local CLI and MCP use. Desktop downloads and command-line runtime support differ by operating system."
        ],
        id: "optional-desktop-app",
        aliases: [
          "start-path",
          "product-surfaces"
        ],
        link: {
          label: "Get started with Wenlan",
          href: "/docs/get-started"
        }
      },
      {
        heading: "I work in Claude Code or Codex",
        body: [
          "Use the Wenlan plugin for that tool. It gives you workflows for saving knowledge, recalling it, reading a Brief, and handing off work.",
          "Once connected, save one decision and retrieve it in a fresh conversation. Installing a plugin alone does not verify that your tool can reach the library."
        ],
        id: "daily-use",
        aliases: [
          "concept-map"
        ],
        link: {
          label: "Find your tool’s setup instructions",
          href: "/docs/get-started"
        }
      },
      {
        heading: "I use another AI tool",
        body: [
          "For a local MCP client, configure the Wenlan connection and restart that client. For ChatGPT or Claude on the web, use the app’s Web Access connection and review its sharing scope.",
          "Web Access makes authorized knowledge available to the connected service. Choose the intended library or Space and permissions before pairing."
        ],
        id: "mcp-clients",
        link: {
          label: "Local and web connection guides",
          href: "/docs/mcp-clients"
        }
      },
      {
        heading: "Will it run on my computer?",
        body: [
          "Check the platform guide before choosing a download. A supported command-line runtime does not necessarily mean there is a desktop app for the same platform."
        ],
        id: "platform-boundaries",
        link: {
          label: "Check platform and download support",
          href: "/docs/platforms"
        }
      },
      {
        heading: "I am building an integration",
        body: [
          "Use the HTTP API for direct requests to Wenlan and MCP for an AI-client integration. Package and architecture references explain the underlying components.",
          "If an installed connection fails, start with troubleshooting. For an unreleased feature, check release notes before assuming it is available in your download."
        ],
        id: "architecture-boundary",
        aliases: [
          "package-map",
          "troubleshooting",
          "release-status",
          "route-checklist"
        ],
        link: {
          label: "Start with the API reference",
          href: "/docs/http-api"
        }
      }
    ],
    nextSlug: "daily-workflow"
  },
  {
    slug: "commands",
    group: "Reference",
    eyebrow: "Reference",
    title: "Commands and Tools",
    description:
      "The essential Claude Code and Codex plugin commands, CLI commands, and MCP tools for running Wenlan day to day.",
    metaTitle: "Wenlan Commands and MCP Tools | Docs",
    metaDescription:
      "Reference the daily Wenlan plugin, CLI, and MCP commands for Claude Code, Codex, and other clients: /wenlan (Claude Code), $wenlan (Codex), /brief, context, /capture, /recall, /handoff, /wenlan curate, /wenlan distill, and doctor.",
    keywords: [
      "Wenlan commands",
      "MCP tools",
      "Claude Code slash commands",
      "capture handoff recall",
      "distill review",
    ],
    updatedAt: "2027-01-01",
    author: DEFAULT_AUTHOR,
    readingTime: "5 min read",
    summary: [
      "Most Claude Code users need /wenlan for setup, then four daily commands: /brief, /capture, /recall, and /handoff.",
      "MCP clients start with context, then use capture, recall, distill, list pending, confirm memory, forget, and doctor.",
    ],
    sections: [
      {
        heading: "Daily commands",
        body: [
          "Use these commands for the normal memory loop in Claude Code.",
        ],
        bullets: [
          "/wenlan: check status, or set up Wenlan when it is not ready. Add plain words to run any other workflow, such as /wenlan lint.",
          "/brief: load relevant context at the start of a session.",
          "/capture: save one durable memory with the reason it matters.",
          "/recall: search local memory for a specific topic.",
          "/handoff: close a session with decisions, lessons, gotchas, and next context.",
          "/how-i-work: read your approved rules for this Space before choosing an approach.",
        ],
      },
      {
        heading: "Curation commands",
        body: [
          "Use these when memory needs inspection, cleanup, or synthesis. They run as words after /wenlan and stay out of the slash menu. Since v0.19.2 the old standalone forms such as /lint and /distill are gone.",
        ],
        bullets: [
          "/wenlan curate captures: walk unconfirmed captures; bare /wenlan curate only prints help.",
          "/wenlan curate revisions: walk pending revisions when /brief shows more than the top few.",
          "/wenlan steep: write pages from material no page uses yet, then bring out of date pages up to date, using your AI tool. This is how pages are made in On demand, the default steeping mode for new installs.",
          "/wenlan distill: an earlier name that still works. It runs steep on the topic you give it.",
          "/wenlan pages: list recent pages or open a matching page in your editor.",
          "/wenlan lint: run the canonical read-only memory and page health report.",
          "/wenlan docs: read the repository, plan the pages a newcomer needs, and write the missing ones, each tied to the code lines it relies on. /wenlan steep keeps them current. The earlier name, /wenlan wiki, still works.",
          "/wenlan forget: take a memory out of search and pages by ID. It can be restored.",
          "/wenlan theme: design a custom look for the app, with its own colors, fonts, and images.",
        ],
      },
      {
        heading: "MCP tools",
        body: [
          "Other MCP clients call tools instead of slash commands. The names are intentionally close to the Claude Code workflow.",
        ],
        bullets: [
          "context: load session context at the start of work or major topic shifts.",
          "capture: store a durable memory.",
          "recall: search for relevant memories.",
          "distill: organize or refresh pages.",
          "steep: list the pages waiting for steep and the material no page uses yet, then claim and commit each rewrite.",
          "list_pending and confirm_memory: inspect and accept pending captures.",
          "forget: take a memory out of search and pages. It can be restored.",
          "doctor: diagnose daemon and setup state.",
        ],
      },
      {
        heading: "How to choose",
        body: [
          "Start with /brief in Claude Code or context in another MCP client. Save durable knowledge with capture. Search history with recall. Close a serious session with /handoff.",
          "Use /wenlan steep to turn new material into pages and bring out of date ones up to date. Use /wenlan docs to write pages about the repository you are in. Use /wenlan lint, /wenlan curate, and /wenlan pages when memory needs diagnosis or maintenance, or you want to open a page.",
        ],
      },
    ],
    nextSlug: "claude-code-plugin",
  },
  {
    slug: "claude-code-plugin",
    group: "Reference",
    eyebrow: "Plugin",
    title: "Claude Code Plugin",
    description:
      "Install the Wenlan plugin in Claude Code and check its connection.",
    metaTitle: "Wenlan Claude Code Plugin | Docs",
    metaDescription:
      "Install the Wenlan Claude Code plugin, check its connection, and continue to the daily workflow.",
    keywords: [
      "Wenlan Claude Code plugin",
      "Claude Code memory plugin",
      "Wenlan slash commands",
      "Wenlan /wenlan",
      "Claude Code MCP memory",
    ],
    publishedAt: "2026-10-23",
    updatedAt: "2026-10-27",
    author: DEFAULT_AUTHOR,
    readingTime: "2 min read",
    summary: [
      "Install the plugin in Claude Code, then run /wenlan to check the connection; follow setup prompts if it cannot connect.",
      "Bare /wenlan reports status. If setup runs, it checks the MCP connection; the daily workflow shows a separate save and recall."
    ],
    sections: [
      {
        heading: "Install path",
        body: [
          "In Claude Code, add the marketplace and install the plugin, then restart Claude Code and run /wenlan. A connected status confirms the client can reach Wenlan. If it cannot connect, follow the setup prompts and approve installation only if you want it; setup checks the connection using a read-only MCP call.",
        ],
        code: {
          label: "Claude Code",
          code: "/plugin marketplace add wenlan-app/wenlan\n/plugin install wenlan@7xuanlu-wenlan\n/wenlan",
        },
      },
      {
        heading: "What the plugin adds",
        body: [
          "The plugin adds Claude Code skills around the local daemon and MCP connector. Its visible commands include /wenlan, /brief, /capture, /recall, and /handoff.",
        ],
      },
      {
        heading: "Daily command surface",
        body: [
          "After setup, follow the daily workflow to save a decision, retrieve it in a new conversation, and hand off unfinished work.",
        ],
        link: {
          label: "Use the daily workflow",
          href: "/docs/daily-workflow",
        },
      },
      {
        heading: "SessionStart hook",
        body: [
          "The plugin includes a SessionStart hook that checks the local daemon and prompts you to run /wenlan if needed.",
        ],
      },
      {
        heading: "Local memory mode",
        body: [
          "Basic local memory does not require a separate language-model download or API key. Optional background language work has its own model settings.",
        ],
        link: {
          label: "Read models and keys",
          href: "/docs/models-and-keys",
        },
      },
      {
        heading: "Where data appears",
        body: [
          "The plugin connects to the daemon rather than keeping a separate library. Use the backup guide to find the data you need to preserve.",
        ],
        link: {
          label: "Find and back up data",
          href: "/docs/backup-and-migration",
        },
      },
      {
        heading: "Plugin versus MCP-only",
        body: [
          "MCP-only setup gives clients tools for brief, capture, recall, doctor, and organizing pages. It does not install Claude Code slash skills like /wenlan, /brief, or /handoff.",
          "Use the plugin when Claude Code is your main surface. Use MCP-only setup when you want Wenlan in other clients or when you intentionally want raw MCP tools without the Claude Code workflow layer.",
        ],
        link: {
          label: "Connect MCP clients",
          href: "/docs/mcp-clients",
        },
      },
    ],
    nextSlug: "cli-and-service",
  },
  {
    slug: "cli-and-service",
    group: "Reference",
    eyebrow: "CLI",
    title: "Wenlan CLI Commands and Service Management",
    description:
      "Use the Wenlan CLI to install the runtime, check the daemon, search memory, and connect MCP clients.",
    metaTitle: "Wenlan CLI Commands and Service Management | Docs",
    metaDescription:
      "Run the Wenlan CLI for setup, daemon status, doctor diagnostics, background service management, recall, search, capture, and MCP client configuration.",
    keywords: [
      "Wenlan CLI",
      "wenlan doctor",
      "wenlan background on",
      "wenlan service management",
      "wenlan connect",
    ],
    updatedAt: "2026-12-23",
    author: DEFAULT_AUTHOR,
    readingTime: "5 min read",
    summary: [
      "Quick answer: use wenlan setup, status, doctor, background, recall, search, capture, and connect when you need terminal control over the local memory runtime.",
      "The daemon owns memory, search, pages, and retrieval. The CLI talks to that daemon instead of editing the database directly.",
    ],
    sections: [
      {
        heading: "Quick answer: what the CLI controls",
        body: [
          "Use the CLI when you need repeatable terminal commands for setup, daemon health, service state, memory recall, search, capture, and MCP client wiring.",
          "Claude Code slash commands and MCP tools reach the same local daemon. The CLI is the direct path when a client UI hides status or configuration details.",
        ],
        code: {
          label: "Terminal",
          code: wenlanSetupCommand,
        },
      },
      {
        heading: "Check the daemon",
        body: [
          "The daemon listens on 127.0.0.1:7878 and owns storage, search, pages, graph context, and distill cycles. Use status for a quick health check and doctor for a fuller setup report.",
          "Service installation is per-user. Wenlan uses launchd on macOS, systemd user units on Linux, and a Task Scheduler logon task on Windows.",
        ],
        code: {
          label: "Service commands",
          code: serviceCommands,
        },
      },
      {
        heading: "Use memory from the terminal",
        body: [
          "The CLI can recall, search, capture, and show recent memories from scripts or from a plain terminal session. It is useful when you need a repeatable diagnostic or when your current tool does not expose Wenlan commands directly.",
          "Use specific queries. Project names, feature names, people, and decisions usually retrieve better context than generic phrases.",
        ],
        code: {
          label: "Daily CLI",
          code: cliDailyCommands,
        },
      },
      {
        heading: "Wire MCP clients",
        body: [
          "After setup, use wenlan connect to configure a supported MCP client. The command writes or previews the client-specific config that launches the local wenlan-mcp connector.",
          "Use --dry-run when you want to inspect the generated config before changing a client settings file.",
        ],
        code: {
          label: "MCP setup",
          code: "~/.wenlan/bin/wenlan connect codex\n~/.wenlan/bin/wenlan connect cursor --dry-run",
        },
      },
      {
        heading: "See and undo changes",
        id: "see-and-undo-changes",
        body: [
          "wenlan activity shows what changed and what your AI tools read, newest first. Add --days 7 for a week, or --kind rule for one kind. wenlan undo lists the changes you can still take back.",
          "wenlan open starts Wenlan if it is off and opens it in your browser.",
        ],
        code: {
          label: "Activity and undo",
          code: undoCommands,
        },
        link: {
          label: "Keep rules and skills in sync",
          href: "/docs/rules-and-skills",
        },
      },
      {
        heading: "When to use the CLI",
        body: [
          "Use Claude Code slash commands for the richest daily workflow. Use MCP tools from clients that support them. Use the CLI for setup, diagnostics, scripts, service management, and cases where a client UI hides too much detail.",
          "All three paths reach the same daemon, so they should agree on memory state when setup is healthy.",
        ],
      },
    ],
    nextSlug: "updates-and-uninstall",
  },
  {
    slug: "updates-and-uninstall",
    group: "Reference",
    eyebrow: "Lifecycle",
    title: "Updates and Uninstall",
    description:
      "Refresh Wenlan's local runtime, verify version health, restart MCP clients, and remove the service without losing data by accident.",
    metaTitle: "Update or Uninstall Wenlan | Docs",
    metaDescription:
      "Learn how to update Wenlan's local runtime, verify status with wenlan doctor, handle MCP client restarts, and uninstall the daemon safely.",
    keywords: [
      "update Wenlan",
      "uninstall Wenlan",
      "Wenlan version",
      "Wenlan doctor",
      "Wenlan MCP update",
    ],
    publishedAt: "2026-10-23",
    updatedAt: "2027-01-01",
    author: DEFAULT_AUTHOR,
    readingTime: "3 min read",
    summary: [
      "Update the app or local runtime, then check the daemon and reconnect your client if needed.",
      "Stopping or uninstalling Wenlan is separate from deleting your library."
    ],
    sections: [
      {
        heading: "When to update",
        body: [
          "Update when release notes mention a setup fix, new MCP client support, service-management change, or runtime bug that affects your machine.",
          "If everything is working, you do not need to chase every main-branch PR. Use the changelog to distinguish stable releases from unreleased work.",
        ],
        link: {
          label: "Read the changelog",
          href: "/docs/changelog",
        },
      },
      {
        heading: "Update the desktop app",
        body: [
          "When Wenlan offers an update, follow the prompt to install it. You can also open About Wenlan and choose Check for updates. If you install the macOS app manually, replace the old app with the new one and open it; quit Wenlan 0.17.0 or older first.",
        ],
        link: {
          label: "Read installation and update instructions",
          href: "https://github.com/wenlan-app/wenlan/blob/v0.24.10/docs/setup-and-data.md#installation",
        },
      },
      {
        heading: "Refresh the local runtime",
        body: [
          "On macOS Apple Silicon with Node.js, run the installer with --version to check and refresh the runtime without rerunning setup. If it cannot check for a newer release, it can reuse the installed runtime and reports that; compare the printed version with the release you intend to install. Restart the daemon, then check status and doctor. Other platforms use their supported installation path.",
        ],
        code: {
          label: "Terminal (macOS Apple Silicon)",
          code: "npx -y wenlan@latest --version\n~/.wenlan/bin/wenlan restart\n~/.wenlan/bin/wenlan status\n~/.wenlan/bin/wenlan doctor",
        },
        link: {
          label: "Read installation and update instructions",
          href: "https://github.com/wenlan-app/wenlan/blob/v0.24.10/docs/setup-and-data.md#installation",
        },
      },
      {
        heading: "Claude Code plugin users",
        body: [
          "Claude Code plugin updates happen through Claude Code's plugin marketplace flow. After the plugin changes, restart Claude Code and run /wenlan again.",
          "Run /wenlan to check whether Claude Code can reach Wenlan. If it cannot connect, follow its setup prompts.",
        ],
        code: {
          label: "Claude Code",
          code: "/wenlan",
        },
      },
      {
        heading: "MCP client settings",
        body: [
          "If wenlan-mcp moved, or a client still launches an old path, rerun wenlan connect for that client. Use --dry-run when you want to inspect the generated config first.",
          "Most MCP clients need a restart after settings change. Verify by running the client's Wenlan doctor or a small capture/recall round trip.",
        ],
        code: {
          label: "MCP refresh",
          code: "~/.wenlan/bin/wenlan connect codex --dry-run\n~/.wenlan/bin/wenlan connect codex",
        },
      },
      {
        heading: "Stop the background service",
        aliases: ["uninstall-the-service"],
        body: [
          "In the desktop app, turn off Run Wenlan in background at login in Settings, quit the app, then remove the app or run the Windows uninstaller. Your knowledge folders remain.",
          "For a CLI installation, wenlan background off stops the daemon and disables autostart; it does not remove the service registration. Remove any Wenlan entries you added to client settings separately. For remaining files and credentials, consult the removal details.",
        ],
        code: {
          label: "Terminal",
          code: "~/.wenlan/bin/wenlan background off",
        },
        link: {
          label: "Read complete removal details",
          href: "https://github.com/wenlan-app/wenlan/blob/v0.24.10/docs/PRIVACY.md#data-deletion",
        },
      },
      {
        heading: "Before deleting data",
        body: [
          "Uninstalling the app or stopping the background service does not delete your library. Before deleting knowledge folders, decide whether you need them and make a backup. They can contain private captures, pages, and session notes.",
        ],
        link: {
          label: "Back up your library",
          href: "/docs/backup-and-migration",
        },
      },
    ],
    nextSlug: "upgrade-notes",
  },
  {
    slug: "upgrade-notes",
    group: "Reference",
    eyebrow: "Upgrade",
    title: "Upgrade Notes",
    description:
      "Read the practical upgrade path for Wenlan releases: what to rerun, what to verify, and what changed in the current public runtime shape.",
    metaTitle: "Wenlan Upgrade Notes | Docs",
    metaDescription:
      "Upgrade Wenlan safely across plugin, npm setup, MCP connector, daemon service, spaces, platform support, and local data paths.",
    keywords: [
      "Wenlan upgrade notes",
      "update Wenlan",
      "Wenlan 0.9 upgrade",
      "Wenlan MCP update",
      "Wenlan setup update",
    ],
    publishedAt: "2026-10-23",
    updatedAt: "2027-01-01",
    author: DEFAULT_AUTHOR,
    readingTime: "2 min read",
    summary: [
      "Check the notes below when upgrading from an older version.",
      "For the ordinary update process, use Updates and Uninstall."
    ],
    sections: [
      {
        heading: "Read release state first",
        body: [
          "Wenlan moves quickly, so distinguish released packages from main-branch work. The changelog and GitHub Releases describe what is shipped; merged PRs can describe work that is not in your installed package yet.",
          "If a doc says an experiment is on main or opt-in, do not treat it as part of the stable runtime until a release page or changelog entry says so.",
        ],
        link: {
          label: "Read the changelog",
          href: "/docs/changelog",
        },
      },
      {
        heading: "Normal updates",
        aliases: ["normal-upgrade-checklist", "claude-code-plugin-upgrades", "current-runtime-shape", "client-restarts", "data-safety"],
        body: [
          "For the normal update process, plugin updates, client restarts, and data safety, follow Updates and Uninstall. For a machine migration, back up the library first.",
        ],
        link: {
          label: "Update or uninstall Wenlan",
          href: "/docs/updates-and-uninstall",
        },
      },
      {
        heading: "Plugin commands from v0.19.2",
        body: [
          "From v0.19.2 the Claude Code and Codex plugins have one entry. The old standalone commands are gone with no transition period, so update scripts, notes, and habits that still type them.",
          "/brief, /capture, /recall, and /handoff are unchanged. Everything else is a word after /wenlan in Claude Code, or after $wenlan in Codex.",
        ],
        code: {
          label: "Old to new",
          code: pluginCommandRenames,
        },
      },
      {
        heading: "Changes in v0.20.0",
        body: [
          "/wenlan map is now /wenlan wiki ($wenlan wiki in Codex), with no alias. It plans the repository's pages and writes the missing ones; /wenlan steep keeps them current.",
          "Steeping is Automatic or On demand. New installs start On demand, where your AI tool steeps as it works and /wenlan steep finishes the rest. Lock pages I've written is on for new installs (renamed Ask me first on pages I wrote in v0.20.1); a configuration written before v0.20.0 keeps it off until you turn it on.",
        ],
        code: {
          label: "Old to new",
          code: "/wenlan map  ->  /wenlan wiki\n$wenlan map  ->  $wenlan wiki  (Codex)",
        },
      },
      {
        heading: "Changes from v0.22 to v0.24",
        id: "changes-from-v0-22-to-v0-24",
        body: [
          "/wenlan wiki is now /wenlan docs ($wenlan docs in Codex). The earlier name still works.",
          "Simple changes to personal rules and skills sync to your other AI tools by themselves. To stop that, run wenlan rules off.",
          "In Codex, run wenlan setup again, then trust Wenlan's hook with /hooks.",
          "From v0.24.0, update both the app and the wenlan command before you join a team.",
        ],
        link: {
          label: "Keep rules and skills in sync",
          href: "/docs/rules-and-skills",
        },
      },
      {
        heading: "Changes in v0.24.2",
        id: "changes-in-v0-24-2",
        body: [
          "The new sidebar is on. To use the old one, turn off Settings > Experiments > New sidebar and reload.",
          "Renaming or deleting a Space disconnects the web AI apps you allowed into it. Connect them again.",
          "In a terminal limited to one Space, wenlan activity, wenlan undo, and changing Spaces are refused.",
          "On macOS and Linux, other accounts on the computer can no longer open Wenlan's data folder.",
          "An AI tool shows you the step for a team change instead of making it. Limiting a teammate to certain Spaces also ends their team-wide access.",
          "Before you permanently delete a shared page, ask members still on 0.24.0 or older to update.",
          "If a page builds on a page from another Space, its automatic update waits for you.",
          "Some background jobs, such as night notes and grouping conversations, no longer use Codex. They need Claude Code 2.1.299 or later, or Anthropic chosen as the synthesis model in Settings.",
          "A plain document an AI tool adds to a skill you have goes in without asking. You can undo it.",
        ],
        link: {
          label: "Read the changelog",
          href: "/docs/changelog",
        },
      },
      {
        heading: "Changes in v0.24.3",
        id: "changes-in-v0-24-3",
        body: [
          "Clicking Pages opens the page you read last. Graph and Archived pages are now in the folder column there.",
          "A page that only your AI tool wrote can now update by itself. Locked pages, some older AI pages, and pages you or a teammate edited still wait for you.",
          "AI tools on this computer can now rename folders, and delete a folder unless it holds pages you wrote. Its pages move to Archived pages.",
          "In the desktop app, changing an AI tool's trust level now saves. If you changed one before, check it in Settings > Connections.",
          "A tool or terminal limited to one Space can't import chats, or read sources that belong to no Space.",
        ],
        link: {
          label: "Read the changelog",
          href: "/docs/changelog",
        },
      },
      {
        heading: "Changes in v0.24.4",
        id: "changes-in-v0-24-4",
        body: [
          "If you set up Codex before this version, run wenlan setup once and answer yes when it asks about the Codex hooks. If Codex asks you to trust them, type /hooks in Codex.",
          "If you use the Claude Code plugin, update it too: type /plugin, open Installed, choose Wenlan, then Update now. Claude Code does this by itself only if you turned on auto-update for it.",
          "A sentence Wenlan corrects after a changed decision loses its source number for now. The page's source list still names the new decision.",
          "Many sentences go back to \"source not checked yet\". No text changed: the old check only compared words, and now an AI has to read the source.",
          "If automatic Steep is on and your Mac or Linux computer never had Claude Code, Wenlan can now use your signed-in Codex for background work. OpenAI then receives parts of your conversations and notes. wenlan steep disable turns automatic Steep off.",
          "Notes Codex wrote can be read by Claude Code, and the other way round, so the company behind that tool receives them. wenlan sources ai-memory stop turns this off and also removes what came in from those notes, except what you edited.",
          "When a conversation checks your pages against a changed decision, the company behind that tool receives sentences of those pages, from any of your Spaces. To stop conversations from correcting or writing pages by themselves, turn off \"Chats keep pages up to date\" in Settings > Intelligence (shown when Steep is On demand), or run wenlan steep in-chat off.",
          "An edit to a skill in one AI tool reaches your other tools that have it by itself within a few minutes, and you can undo it. An edit that adds something that can run still asks you first.",
        ],
        link: {
          label: "Read the changelog",
          href: "/docs/changelog",
        },
      },
      {
        heading: "Changes in v0.24.5",
        id: "changes-in-v0-24-5",
        body: [
          "If automatic Steep is on and Claude is not the AI you chose for pages, conversations correct pages only if you turn that on: \"Let chats correct pages\" in Settings > Intelligence, or wenlan steep in-chat on. The pages they check then go to Anthropic or OpenAI. If you had chosen no AI for pages, conversations corrected them by default in v0.24.4; now they don't until you turn it on.",
          "Settings used to say \"Everything stays on this computer\" when automatic Steep ran with on-device AI. That was wrong. Even then, Wenlan can send your Claude Code and Codex chats and memories, and some of your pages, to Anthropic or OpenAI. Settings now says so; what Wenlan sends for this did not change. To stop this, run wenlan steep disable, then wenlan steep in-chat off and wenlan sources ai-memory stop, which also removes what came from AI tools' notes, except what you edited.",
          "To have Codex correct pages before it answers, run wenlan setup once and answer yes when it asks about the Codex hooks. If Codex asks you to trust them, type /hooks in Codex.",
          "If you use the Claude Code plugin, update it too: type /plugin, open Installed, choose Wenlan, then Update now. Claude Code does this by itself only if you turned on auto-update for it.",
          "If you link one Obsidian vault on two computers, update both. Until then, the older one's pages of the same notes wait.",
        ],
        link: {
          label: "Read the changelog",
          href: "/docs/changelog",
        },
      },
      {
        heading: "Changes in v0.24.6",
        id: "changes-in-v0-24-6",
        body: [
          "This update changes how your library is stored. Wenlan first makes a full copy beside it, pre_migration_178_backup.db, so you need free space for one more copy. v0.24.5 can't open the updated library. Going back means putting that copy back in place, and what you saved after the update won't be in it.",
          "An AI tool may now take out up to 5 of your rule lines in one change without asking. It shows you each line, with Undo. More than 5, every line in a list, a heading, or a line that came from your pages still waits for you.",
          "A rule change that doesn't fit your AI tool's question box waits in Wenlan instead: on the Rules screen, or with wenlan rules review. Longer edits you make by hand to a tool's rules file can wait there too. Your AI tool tells you where.",
          "A rule change you approved with Yes has no Undo button. To go back, run wenlan rules history list, then wenlan rules history restore with the ID of the version just before that change, and confirm. This also takes back rule changes made after that version.",
          "After you pick Yes, Claude Code may still say that no question came up, because it can't see the box. The change is made.",
          "Fixed in v0.24.7: with automatic Steep on, the background could write a page again when its sources changed, and text could get lost. The page's older versions keep it, and you can restore them.",
          "If you use the Claude Code plugin, update it too: type /plugin, open Installed, choose Wenlan, then Update now. Claude Code does this by itself only if you turned on auto-update for it.",
        ],
        link: {
          label: "Read the changelog",
          href: "/docs/changelog",
        },
      },
      {
        heading: "Changes in v0.24.7",
        id: "changes-in-v0-24-7",
        body: [
          "An update no longer rewrites a page. When a source changes, Wenlan adds a short passage, or corrects a sentence a source contradicts. Every other sentence and every source that still exists stays. Update from sources does the same.",
          "Only Claude changes a page that way. With another background model, an outdated page stays as it is and says so. Such a model no longer adds new memories to pages you already have either; it still writes new pages. Ask your AI tool to update the others.",
          "Text a page lost before this update isn't put back by itself. The page's older versions still have it, and you can restore them.",
          "After you delete a memory, a page may still say what it said, and Update from sources no longer takes that out. Ask your AI tool to update the page.",
          "A page made only from files can still be written again. It never gets shorter, but its wording can change. For a locked page, or one that follows other pages, you decide on a card first.",
          "If you use the Claude Code plugin, update it too: type /plugin, open Installed, choose Wenlan, then Update now. Claude Code does this by itself only if you turned on auto-update for it.",
        ],
        link: {
          label: "Read the changelog",
          href: "/docs/changelog",
        },
      },
      {
        heading: "Changes in v0.24.8",
        id: "changes-in-v0-24-8",
        body: [
          "The folder column is gone. Spaces, folders and pages are in one sidebar, and you can drag the rows into your own order.",
          "The first time project work is saved from a git repository of yours, the project usually gets its own Space. You can undo it.",
          "Fewer notes wait for you: a note from your AI tools is held as a conflict only when two sentences really disagree. Preferences, tool problems and lessons still wait for your yes. Two more things now wait: an update to someone else's skill that lets your AI tools do more, and an AI tool taking out one of your limits.",
          "Rule changes, skills and memories that wait for you can be answered in your AI tool's own question box. A long rule change comes as a summary, or with a link that opens it.",
          "If you use the Claude Code plugin, update it too: type /plugin, open Installed, choose Wenlan, then Update now. Claude Code does this by itself only if you turned on auto-update for it.",
        ],
        link: {
          label: "Read the changelog",
          href: "/docs/changelog",
        },
      },
      {
        heading: "Changes in v0.24.10",
        id: "changes-in-v0-24-10",
        body: [
          "More ways of deleting for good, and of writing over a memory's words where the old ones are not kept, are now yours alone. AI tools can still forget a memory and archive a page, both with a way back.",
          "wenlan steep run does not start on a computer that is hot or short of memory, and stops between pages when it becomes so. It says which of the two stopped it. On Linux and Windows only memory is checked.",
          "If you removed an AI tool that Wenlan still counted as connected, a skill change saved by another AI tool now goes to the tools that are there, and the reply names the one left out. An edit you make by hand in one tool's folder can still wait.",
          "A conversation with a single typed message is no longer dropped as a quick question when the AI changed a file for it.",
          "In the app, a page's history no longer lists renames and moves, and opening an older change shows what was added and removed. On a Space's page, the summary of where the work stands is two sentences at most, and the time of the last handoff shows.",
          "If you use the Claude Code plugin, update it too: type /plugin, open Installed, choose wenlan, then Update now.",
        ],
        link: {
          label: "Read the changelog",
          href: "/docs/changelog",
        },
      },
      {
        heading: "Changes in v0.24.9",
        id: "changes-in-v0-24-9",
        body: [
          "When you improve one of your own skills in one AI tool, Wenlan now gives it to your other tools without asking, tells you once, and you can undo it. It still asks when two tools changed the same skill differently, or when the skill can run something on your computer.",
          "Only you can unlock a page you locked. Before an AI tool deletes a page, Wenlan asks you in the chat, where the tool can show such a question. If the pages in a folder change while you're deciding about deleting it, nothing is deleted and you're asked again.",
          "You can archive a page you wrote with wenlan pages delete and undo it. Run it in a terminal you opened yourself and answer there.",
          "When a saved decision or correction may change a sentence you wrote, the AI tool that checks the page can now receive the line you typed behind each one, also from the other tool. wenlan steep in-chat off stops this.",
          "A closing tab keeps unsaved words in that browser for 30 days. If you both changed the same paragraph, Wenlan asks which text to keep. A crash can still lose words, and a large rewrite or a change to the word you're typing can still move the cursor.",
          "New pages in a shared Space or a Rules or Skills folder stay unfinished until you leave them. So does a page without a name or without text. If you rename or move a note, text you asked Wenlan to forget can come in again as new.",
          "If you use the Claude Code plugin, update it too: type /plugin, open Installed, choose wenlan, then Update now. If you use Codex, run wenlan setup again and say yes to updating Wenlan's hooks, or it won't get your facts as a chat starts.",
        ],
        link: {
          label: "Read the changelog",
          href: "/docs/changelog",
        },
      },
    ],
    nextSlug: "packages-and-registries",
  },
  {
    slug: "packages-and-registries",
    group: "Reference",
    eyebrow: "Packages",
    title: "Packages and Registries",
    description:
      "Know which Wenlan package name maps to the plugin, runtime setup, MCP connector, Rust crates, and release binaries.",
    metaTitle: "Wenlan Packages and Registries | Docs",
    metaDescription:
      "Understand Wenlan package names across the Claude Code and Codex plugins, npm setup, wenlan-mcp, wenlan-types, crates.io, and GitHub Releases.",
    keywords: [
      "Wenlan packages",
      "@7wenlanxuanlu",
      "wenlan-mcp npm",
      "wenlan-types crate",
      "Wenlan GitHub releases",
    ],
    updatedAt: "2026-07-24",
    author: DEFAULT_AUTHOR,
    readingTime: "4 min read",
    summary: [
      "Wenlan has several public package names because one product crosses Claude Code and Codex plugins, npm setup, local and remote MCP clients, Rust crates, and release binaries.",
      "Most users should not choose a registry by hand. Install through Claude Code or npx setup, then let wenlan connect wire each client to the local connector.",
    ],
    sections: [
      {
        heading: "Why the names differ",
        body: [
          "Wenlan is one source-backed LLM wiki with several runtime surfaces. The daemon owns data and retrieval, the CLI manages setup and diagnostics, wenlan-mcp bridges local and web clients, and the Claude Code and Codex plugins add slash workflows.",
          "The registry names map to ecosystems, not separate products. When docs mention several names, they are usually describing different entry points into the same local daemon.",
        ],
        code: {
          label: "Public surfaces",
          code: packageSurfaceMap,
        },
      },
      {
        heading: "Normal install paths",
        body: [
          "Claude Code users should use the plugin marketplace path, then run /wenlan. That verifies the plugin, local daemon, MCP route, and a memory round trip from inside Claude Code.",
          "Other MCP clients should run the setup package once, then use wenlan connect for each client. That keeps client config pointed at the local connector installed under ~/.wenlan/bin.",
        ],
        code: {
          label: "Install paths",
          code: packageInstallPaths,
        },
      },
      {
        heading: "MCP connector packages",
        body: [
          "wenlan-mcp is the connector MCP clients launch when they need Wenlan tools. Normal setup installs a local wenlan-mcp binary beside the CLI so configs can use a stable machine-local path.",
          "The standalone npm package is useful when a client or automation flow needs to spawn the connector through npm. Prefer the installed local binary when setup has already prepared ~/.wenlan/bin.",
        ],
        link: {
          label: "Read MCP client setup",
          href: "/docs/mcp-clients",
        },
      },
      {
        heading: "Rust crates",
        body: [
          "wenlan-mcp is also published as a Rust crate because the connector ships from the Rust workspace. Most users never install this crate directly.",
          "wenlan-types contains shared HTTP and MCP wire types for downstream Rust clients. It exists so integrations can fail loudly on shape drift instead of passing around untyped JSON.",
        ],
      },
      {
        heading: "GitHub releases",
        body: [
          "GitHub Releases are the stable release record for tags, binaries, and changelog-backed behavior. If a page describes unreleased main-branch work, it should say so explicitly.",
          "When you need to know whether a behavior is shipped, read the changelog before assuming a merged PR is in the package you installed.",
        ],
        link: {
          label: "Read the changelog",
          href: "/docs/changelog",
        },
      },
      {
        heading: "Verify your install",
        body: [
          "After changing packages, verify the runtime first. status and doctor tell you whether the local daemon is healthy before you debug an MCP client.",
          "Then run wenlan connect with --dry-run for the client you care about. The output shows which connector path the client should launch.",
        ],
        code: {
          label: "Verification",
          code: packageVerificationCommands,
        },
      },
    ],
    nextSlug: "platforms",
  },
  {
    slug: "platforms",
    group: "Reference",
    eyebrow: "Platforms",
    title: "Platform Support",
    description:
      "Understand how Wenlan runs on macOS, Linux, and Windows: service managers, local data paths, model backends, and Docker/VM caveats.",
    metaTitle: "Wenlan Platform Support | Docs",
    metaDescription:
      "Review Wenlan platform support for macOS, Linux, and Windows, including service registration, data directories, model backend differences, and bind-address caveats.",
    keywords: [
      "Wenlan platform support",
      "Wenlan Windows",
      "Wenlan Linux",
      "Wenlan macOS",
      "Wenlan service manager",
    ],
    publishedAt: "2026-10-23",
    updatedAt: "2026-12-23",
    author: DEFAULT_AUTHOR,
    readingTime: "5 min read",
    summary: [
      "Wenlan's current prebuilt runtime release covers macOS Apple Silicon, Linux x86_64, Linux aarch64 glibc, and Windows x86_64.",
      "The daemon contract is the same across platforms, but release artifacts, service registration, data paths, app support, and model acceleration differ.",
    ],
    sections: [
      {
        heading: "Supported platforms",
        body: [
          "Wenlan v0.7.0 broadened the local runtime from macOS-first to cross-platform support across macOS, Linux, and Windows. The current release workflow publishes prebuilt runtime artifacts for macOS Apple Silicon, Linux x86_64, Linux aarch64 glibc, and Windows x86_64.",
          "The same daemon, CLI, and MCP connector shape applies on each platform. The operating-system integration and release artifact availability are what change.",
        ],
        bullets: platformSupportBullets,
      },
      {
        heading: "Service registration",
        body: [
          "Wenlan installs as a per-user service so the local daemon can be available to MCP clients without a manual terminal session.",
          "macOS uses launchd. Linux uses a systemd user unit. Windows uses a per-user Task Scheduler ONLOGON task.",
        ],
      },
      {
        heading: "Data paths",
        body: [
          "The daemon keeps its database and application data in the OS application data location. Wenlan also exposes human-readable artifacts under ~/.wenlan so pages, sessions, and status records are easy to inspect.",
          "Treat both locations as private application data. They can contain project decisions, preferences, client context, and old versions.",
        ],
        code: {
          label: "Data locations",
          code: platformDataDirs,
        },
      },
      {
        heading: "Model backends",
        body: [
          "The core memory loop does not require an additional language model or API key. Local search uses a downloaded embedding model; daemon-side language models are optional.",
          "For optional local model paths, macOS keeps Metal acceleration. Wenlan v0.15.0 bundles the Vulkan loader in the Windows x64 archive for supported GPU acceleration; Linux release builds remain CPU-only by default.",
        ],
      },
      {
        heading: "Docker and VMs",
        body: [
          "Normal laptop use should keep the daemon bound to 127.0.0.1:7878. That keeps the HTTP API local to the machine.",
          "Use WENLAN_BIND_ADDR only when you intentionally need non-loopback access, such as a Docker or VM setup. Exposing the daemon changes the security boundary, so pair it with the security reporting and configuration guidance.",
        ],
        code: {
          label: "Bind address",
          code: "WENLAN_BIND_ADDR=127.0.0.1:7878\nWENLAN_BIND_ADDR=0.0.0.0:7878  # Docker or VM only",
        },
      },
      {
        heading: "After setup",
        body: [
          "Whatever platform you use, verify setup the same way: run wenlan status and wenlan doctor, then do one capture/recall round trip from the client you care about.",
          "If the daemon works but an MCP client does not, restart the client and rerun wenlan connect for that client before assuming the runtime is broken.",
        ],
      },
    ],
    nextSlug: "http-api",
  },
  {
    slug: "http-api",
    group: "Reference",
    eyebrow: "API",
    title: "HTTP API",
    description:
      "Know the local daemon surfaces that the CLI, MCP connector, plugin, and local tools call under the hood.",
    metaTitle: "Wenlan HTTP API | Docs",
    metaDescription:
      "Reference Wenlan's local daemon HTTP API surfaces for health, setup, memory store/search, context, review, distill, model setup, and Anthropic key setup.",
    keywords: [
      "Wenlan HTTP API",
      "Wenlan daemon API",
      "127.0.0.1 7878",
      "AI memory API",
      "wenlan-server API",
    ],
    updatedAt: "2026-10-23",
    author: DEFAULT_AUTHOR,
    readingTime: "5 min read",
    summary: [
      "The daemon listens locally on 127.0.0.1:7878 and owns the HTTP API.",
      "Most users should use the plugin, MCP tools, or CLI; the HTTP API explains what those clients call underneath.",
    ],
    sections: [
      {
        heading: "Local daemon boundary",
        body: [
          "wenlan-server is the local API boundary. Clients do not write the database directly; they ask the daemon to store, search, recall, distill, confirm, or diagnose memory.",
          "The default bind address is 127.0.0.1:7878. That local-only default is part of the product boundary: one machine owns the daemon and its data unless you deliberately change daemon networking.",
        ],
      },
      {
        heading: "Main surfaces",
        body: [
          "The server README groups the public surfaces into health/status, setup, memory ingest/search, review, pages, and model/key setup.",
          "These are implementation-level routes, not a stability promise for third-party SDKs. For normal use, prefer the CLI or MCP tools.",
        ],
        code: {
          label: "Daemon routes",
          code: httpSurfaces,
        },
      },
      {
        heading: "Client mapping",
        body: [
          "Claude Code slash commands and MCP tools are product workflows over these routes. /brief and context ask for a context bundle. /capture and capture store one durable memory. /wenlan distill triggers page synthesis. doctor checks daemon and setup state.",
          "The CLI uses the same daemon for status, doctor, search, recall, capture, memories, models, keys, MCP config, and spaces.",
        ],
      },
      {
        heading: "What not to build against yet",
        body: [
          "Wenlan is not positioning the HTTP API as a hosted memory SDK. It is primarily the local daemon contract for first-party clients and local tools.",
          "If you need automation, start with the CLI or MCP connector. They carry the current product semantics better than hand-written HTTP calls.",
        ],
      },
      {
        heading: "Diagnostics",
        body: [
          "If a client cannot reach memory, check daemon health first with wenlan doctor in a terminal. Then inspect whether the client is launching wenlan-mcp and whether port 7878 is occupied by an old daemon.",
          "For bug reports, include the client, operating system, command you ran, expected result, actual result, and redacted doctor output.",
        ],
      },
    ],
    nextSlug: "api-examples",
  },
  {
    slug: "api-examples",
    group: "Reference",
    eyebrow: "API",
    title: "API Examples",
    description:
      "Use the local daemon HTTP API from scripts when the CLI or MCP tools are not the right fit.",
    metaTitle: "Wenlan API Examples | Docs",
    metaDescription:
      "Copy local curl examples for Wenlan daemon health, setup status, memory store/search, chat context, review, confirm, and page search endpoints.",
    keywords: [
      "Wenlan API examples",
      "Wenlan curl",
      "Wenlan HTTP API",
      "Wenlan memory store API",
      "Wenlan chat context API",
    ],
    updatedAt: "2026-10-23",
    author: DEFAULT_AUTHOR,
    readingTime: "6 min read",
    summary: [
      "The HTTP API is local to the daemon on 127.0.0.1:7878. It is useful for scripts, diagnostics, and first-party clients.",
      "For normal workflows, prefer Claude Code slash commands, MCP tools, or the CLI. They carry Wenlan's current product semantics better than hand-written HTTP calls.",
    ],
    sections: [
      {
        heading: "Before using curl",
        body: [
          "Start with the CLI or MCP connector unless you specifically need local script automation. The daemon API is the local contract underneath those tools, not a hosted SDK surface.",
          "Keep calls on 127.0.0.1 unless you intentionally changed WENLAN_BIND_ADDR. Exposing the daemon beyond loopback changes the security boundary.",
        ],
        link: {
          label: "Read HTTP API overview",
          href: "/docs/http-api",
        },
      },
      {
        heading: "Health and setup",
        body: [
          "Use health and status endpoints before testing memory calls. They separate daemon reachability from search, capture, or MCP-client problems.",
          "setup/status is useful when a client reports that Wenlan is installed but tools still fail.",
        ],
        code: {
          label: "Health checks",
          code: apiHealthExamples,
        },
      },
      {
        heading: "Store and search memory",
        body: [
          "memory/store accepts a complete memory statement plus optional memory_type, source_agent, space, supersedes, entity, structured_fields, and retrieval_cue fields.",
          "memory/search accepts query, limit, optional memory_type, optional space, optional source_agent, and rerank. rerank only changes ordering when the daemon has a reranker configured.",
        ],
        code: {
          label: "Memory calls",
          code: apiMemoryExamples,
        },
      },
      {
        heading: "Load context for a session",
        body: [
          "chat-context is the daemon route behind broad session orientation. It returns a context string plus structured knowledge fields for clients that need them.",
          "Use this when a local tool needs a compact context bundle. For specific facts, search memory instead.",
        ],
        code: {
          label: "Context call",
          code: apiContextExamples,
        },
      },
      {
        heading: "Review and confirm",
        body: [
          "memory/list can filter unconfirmed memories with confirmed=false. memory/confirm/{source_id} confirms or unconfirms one item.",
          "This is useful for a local review UI or a diagnostic script. In normal agent work, prefer /wenlan curate or the MCP review tools when available.",
        ],
        code: {
          label: "Review calls",
          code: apiReviewExamples,
        },
      },
      {
        heading: "Search pages",
        body: [
          "pages/search looks over source-backed pages. A page result is different from an atomic memory result: it is synthesized from source memories and should preserve provenance.",
          "Use pages/{id}/sources when you need to inspect which memories produced a page before trusting or editing it.",
        ],
        code: {
          label: "Page calls",
          code: apiPageExamples,
        },
      },
      {
        heading: "Build typed clients carefully",
        body: [
          "Rust integrations should prefer wenlan-types for request and response shapes. That keeps shape drift visible at compile time instead of passing untyped JSON through local tools.",
          "For non-Rust scripts, keep bodies small, handle non-200 responses, and avoid destructive delete/update routes unless you have a backup and a clear source_id.",
        ],
        link: {
          label: "Read package names",
          href: "/docs/packages-and-registries",
        },
      },
    ],
    nextSlug: "typed-clients",
  },
  {
    slug: "typed-clients",
    group: "Reference",
    eyebrow: "Types",
    title: "Typed Clients",
    description:
      "Use wenlan-types when a Rust tool needs to call the local daemon without relying on untyped JSON shapes.",
    metaTitle: "Wenlan Typed Clients | Docs",
    metaDescription:
      "Learn when to use the wenlan-types crate for Wenlan daemon request and response types, what stability to expect before 1.0, and why the local daemon remains the boundary.",
    keywords: [
      "wenlan-types",
      "Wenlan typed clients",
      "Wenlan wire types",
      "Wenlan API types",
      "Rust MCP memory client",
    ],
    updatedAt: "2026-10-23",
    author: DEFAULT_AUTHOR,
    readingTime: "4 min read",
    summary: [
      "wenlan-types is the shared Rust wire-format crate for the daemon, MCP server, CLI, and downstream local clients.",
      "Use it for local Rust integrations that need shape checking; use MCP or the CLI for normal agent workflows.",
    ],
    sections: [
      {
        heading: "What wenlan-types is",
        body: [
          "wenlan-types defines shared request and response shapes plus core enums used across the local Wenlan runtime.",
          "The point is to make shape drift visible. A typed integration should fail loudly when a payload changes instead of silently passing mismatched JSON.",
        ],
        code: {
          label: "Shared surfaces",
          code: typedClientSurfaces,
        },
      },
      {
        heading: "When to use it",
        body: [
          "Use wenlan-types when you are writing a Rust local tool that calls wenlan-server directly or when you are contributing to the daemon, MCP connector, or CLI.",
          "Do not reach for it for ordinary daily work. Claude Code slash commands, MCP tools, and the CLI are the supported product surfaces for most users.",
        ],
        code: {
          label: "Rust dependency",
          code: typedClientInstall,
        },
      },
      {
        heading: "Stability expectations",
        body: [
          "Wenlan is pre-1.0. Minor version bumps can include breaking wire-type changes under Rust 0.x conventions.",
          "Types marked doc(hidden) are not part of the public stability contract. Treat them as implementation details even if they appear in generated docs.",
        ],
      },
      {
        heading: "Boundary still matters",
        body: [
          "wenlan-types does not mean clients should write the database directly. The daemon remains the owner of storage, search, pages, graph context, review state, and distill cycles.",
          "If your tool only needs to capture, recall, or load context, prefer MCP or CLI automation before building direct HTTP plumbing.",
        ],
        link: {
          label: "Read HTTP API overview",
          href: "/docs/http-api",
        },
      },
      {
        heading: "Where to find it",
        body: [
          "The crate is published as wenlan-types and lives in the public Wenlan repository with the rest of the daemon workspace.",
          "Package names matter here: wenlan-types is the shared type crate, wenlan-mcp is the MCP connector, and wenlan is the setup and Claude Code plugin package.",
        ],
        link: {
          label: "Read package names",
          href: "/docs/packages-and-registries",
        },
      },
    ],
    nextSlug: "spaces",
  },
  {
    slug: "spaces",
    group: "Reference",
    eyebrow: "Spaces",
    title: "Spaces",
    description:
      "Separate work, personal, client, and project memory, and understand how Wenlan resolves the active space.",
    metaTitle: "Wenlan Spaces | Docs",
    metaDescription:
      "Learn how Wenlan spaces isolate AI work memory by project, client, or context using WENLAN_SPACE, spaces.toml, wenlan spaces commands, and doctor resolver state.",
    keywords: [
      "Wenlan spaces",
      "AI memory spaces",
      "WENLAN_SPACE",
      "wenlan spaces commands",
      "separate AI work memory",
    ],
    updatedAt: "2026-10-27",
    author: DEFAULT_AUTHOR,
    readingTime: "6 min read",
    summary: [
      "Spaces are memory buckets for different work contexts, such as origin, career, ideas, or a client project.",
      "They reduce context bleed while keeping one local daemon and one Wenlan installation.",
    ],
    sections: [
      {
        heading: "What a space is",
        body: [
          "A space is a named partition for memories, pages, and recall context. It is for separating work streams that should not automatically inform each other.",
          "Use spaces when you switch between clients, personal projects, experiments, or repos with very different context.",
        ],
      },
      {
        heading: "Set the active space",
        body: [
          "The most explicit override is WENLAN_SPACE. It is useful when launching an agent for a specific context and you want every capture and recall to stay in that bucket.",
          "List registered spaces first; if career is absent, add it before setting it as the default save Space. A WENLAN_SPACE pin takes precedence over an explicit Space argument.",
        ],
        code: {
          label: "Space commands",
          code: spaceCommands,
        },
      },
      {
        heading: "Configure defaults",
        body: [
          "Wenlan can read space configuration from ~/.wenlan/spaces.toml. Map directory prefixes to spaces when you want a repo or Markdown folder to select the same context every time.",
          "Longest matching prefix wins. Set the daemon's Default save Space with wenlan spaces default career, and inspect it with wenlan spaces default. This save default is separate from directory mappings.",
        ],
        code: {
          label: "spaces.toml",
          code: spacesTomlExample,
        },
      },
      {
        heading: "Resolver order",
        body: [
          "For plugin and CLI context resolution, WENLAN_SPACE is a strict pin. An explicit Space comes next, followed by WENLAN_DEFAULT_SPACE, a directory mapping, and a registered git repository name. If none applies, the context is unscoped. CLI commands reject an explicit Space that conflicts with the strict pin.",
          "Use wenlan doctor when you are unsure which layer selected the current space. Doctor prints the resolver state so you can diagnose accidental context bleed.",
        ],
        code: {
          label: "Priority chain",
          code: spaceResolverChain,
        },
      },
      {
        heading: "How recall behaves",
        body: [
          "Recall should start inside the active space so a client project does not accidentally pull personal memories or an unrelated repo history.",
          "If you intentionally need cross-space context, move or recapture the durable fact into the right space rather than relying on accidental bleed.",
        ],
      },
      {
        heading: "What spaces are not",
        body: [
          "Spaces are not separate user accounts, encryption boundaries, or permission systems. They are product-level context separation inside your local Wenlan store.",
          "For sensitive work, still treat the whole local machine and connected AI client as part of the privacy boundary.",
        ],
      },
    ],
    nextSlug: "teams",
  },
  {
    slug: "teams",
    group: "Reference",
    eyebrow: "Teams",
    title: "Share Wenlan with a Team",
    description:
      "Run one Wenlan for your team, choose the pages, rules, and skills to share, and let teammates read them in Wenlan or their own AI tools.",
    metaTitle: "Share Wenlan with a Team | Docs",
    metaDescription:
      "Start a Wenlan team on a computer you own or a small server, invite people with a link, share pages, rules, and skills, and review the changes they suggest.",
    keywords: [
      "Wenlan team",
      "self-hosted team wiki for AI tools",
      "share AI rules with a team",
      "Wenlan team server",
    ],
    publishedAt: "2026-12-23",
    updatedAt: "2027-01-01",
    author: DEFAULT_AUTHOR,
    readingTime: "4 min read",
    summary: [
      "One computer or small server hosts the team. Everyone else joins with an invite link.",
      "You choose what to share. Teammates read it and suggest changes, and you decide what goes in.",
    ],
    sections: [
      {
        heading: "Start a team",
        id: "start",
        body: [
          "Pick a computer that stays on. In the app, open Settings, then Team, and choose Start a team on this computer. The same step works from the terminal.",
          "For a server nobody sits at, run the Docker image with the address people will use.",
        ],
        code: { label: "Start from the terminal, or with Docker", code: teamStartCommands },
      },
      {
        heading: "Choose what to share",
        id: "share",
        body: [
          "Nothing is shared until you share it. Wenlan shows you the page before it is published, so check its text for anything the team should not see.",
          "Rules and skills are shared by the owner, on the computer that hosts the team.",
        ],
        bullets: [
          "Pages: open one and choose Share, then With your team.",
          "Rules: share a group of your own rules with everyone or with one team Space. They reach each teammate's AI tools on the next sync, about every 30 seconds, while rules sync is on.",
          "Skills: share a text skill with everyone or with one team Space. A skill that contains a script or a key is refused, with the reason.",
        ],
      },
      {
        heading: "Invite people",
        id: "invite",
        body: [
          "Each person gets their own link. Send it privately. They can join from the Wenlan app, or open the link in a browser to connect Claude Code, Codex, or Cursor without installing the app.",
        ],
        code: { label: "Invite one person", code: 'wenlan team invite "Amy"' },
      },
      {
        heading: "Who can do what",
        id: "roles",
        body: [
          "A teammate who joins with a link can read what you shared and suggest changes to the rules and skills.",
        ],
        bullets: [
          "The owner or an admin decides on rules, and the owner decides on skills.",
          "The owner and admins can lock a safety or permission rule, so Wenlan delivers it last. An AI tool can still ignore a written rule, so use real permissions for access.",
          "Removing someone stops their key at once. Copies already on their computer stay there.",
        ],
      },
      {
        heading: "Good to know",
        id: "limits",
        body: [
          "This is not live co-editing. Changes arrive within about 30 seconds.",
          "The full guide covers https, sign-in, backups, and running the server.",
        ],
        link: {
          label: "Read the team server guide",
          href: "https://github.com/wenlan-app/wenlan/blob/v0.24.10/docs/team-server.md",
        },
      },
    ],
    nextSlug: "knowledge-graph",
  },
  {
    slug: "knowledge-graph",
    group: "Reference",
    eyebrow: "Agent Knowledge",
    title: "AI Agent Knowledge Graph",
    description:
      "Build a source-backed AI knowledge base that links people, projects, tools, observations, and relations without treating graph context as authority.",
    metaTitle: "AI Agent Knowledge Graph for a Source-Backed Knowledge Base | Wenlan",
    metaDescription:
      "Learn how an AI agent knowledge graph links entities, relations, observations, sources, and maintained pages for inspectable retrieval.",
    keywords: [
      "Wenlan knowledge graph",
      "AI agent knowledge graph",
      "agent knowledge graph",
      "source-backed AI knowledge base",
      "AI work knowledge graph",
      "graph context",
      "local knowledge graph",
    ],
    publishedAt: "2026-07-09",
    updatedAt: "2026-12-29",
    author: DEFAULT_AUTHOR,
    readingTime: "2 min read",
    summary: [
      "Use the graph to inspect relationships among saved entities and their context.",
      "A graph relationship, a page citation, and optional graph-assisted retrieval serve different purposes."
    ],
    sections: [
      {
        heading: "Inspect connections in the graph",
        aliases: ["quick-answer-what-an-ai-agent-knowledge-graph-adds"],
        body: [
          "Select the graph icon beside the Pages heading in the sidebar. Use Filter nodes to find a person or project, then select a node. The inspector shows its Connections; select a connection or Open details to investigate further. Check the source material before relying on a relationship.",
          "For a fictional example, imagine the graph links Maya to the Harbor project. Selecting Maya lets you inspect that connection and follow it to the related item. The relationship is a lead to verify, not proof that Maya currently owns the project.",
        ],
      },
      {
        heading: "Entities, relations, observations",
        body: [
          "An entity is a named thing such as a person or project; a relation connects entities; an observation is a statement attached to an entity. These are distinct from citations that link a page claim to source material.",
        ],
      },
      {
        heading: "How graph context is created",
        body: [
          "Wenlan can extract and link entities from saved material. Model configuration and the material supplied affect what can be extracted; inspect and correct connections that are ambiguous.",
        ],
        link: {
          label: "Read models and keys",
          href: "/docs/models-and-keys",
        },
      },
      {
        heading: "Wikilinks and imports",
        body: [
          "Imported material may contain links between notes. A link is a relationship, while a page citation points to source material for a claim. Inspect both in context.",
        ],
        link: {
          label: "Read import and portability",
          href: "/docs/import-and-portability",
        },
      },
      {
        heading: "Graph in retrieval",
        body: [
          "Retrieval can also use graph relationships when assembling context. Some graph controls are experimental; inspect returned sources and evaluate results for your own task.",
        ],
        link: {
          label: "Read advanced retrieval",
          href: "/docs/advanced-retrieval",
        },
      },
      {
        heading: "Review and cleanup",
        body: [
          "Names and relationships can be ambiguous or out of date. Inspect the source and correct stored material when needed; check the active Space if the context is unexpected.",
        ],
        link: {
          label: "Read review and trust",
          href: "/docs/review-and-trust",
        },
      },
    ],
    nextSlug: "source-backed-pages",
  },
  {
    slug: "source-backed-pages",
    group: "Reference",
    eyebrow: "Pages",
    title: "Create and Update Wiki Pages",
    description: "Turn related findings into a page you can read, follow its sources, and review changes when the underlying information changes.",
    metaTitle: "Create and Update Source-Backed Wiki Pages | Wenlan Docs",
    metaDescription: "Learn how Wenlan Wiki pages use sources, when they update automatically, when changes wait for approval, and what to check if a page stays out of date.",
    keywords: [
      "Wenlan pages",
      "source-backed pages",
      "distilled pages",
      "AI memory provenance",
      "Wenlan distill"
    ],
    publishedAt: "2026-10-23",
    updatedAt: "2026-10-27",
    author: DEFAULT_AUTHOR,
    readingTime: "4 min read",
    summary: [
      "A page brings related sources and memories together. You can still search those records without creating a page.",
      "Automatic upkeep can update AI-maintained pages. Human-edited or review-locked pages wait for review."
    ],
    sections: [
      {
        heading: "When a page is useful",
        body: [
          "A launch decision, a date, and a browser-support note are useful separately. A launch-plan page makes them easier to read together—and lets you open the sources behind each claim.",
          "Use a page when you keep returning to the same subject. You do not need one for every imported document or saved fact."
        ],
        id: "why-pages-exist"
      },
      {
        heading: "Create and open a page",
        body: [
          "You can write a page in the app or ask your connected AI to organize saved material. With the Claude Code plugin, /wenlan steep processes eligible new material and updates out-of-date pages; /wenlan pages finds or opens a page.",
          "/wenlan distill is the advanced path for organizing or rebuilding pages. Start with ordinary organization; rebuilding can affect edits you have made."
        ],
        id: "distill-and-open",
        code: {
          label: "Claude Code",
          code: "/wenlan steep\n/wenlan pages launch"
        }
      },
      {
        heading: "Check the sources before using the answer",
        body: [
          "Open a citation in the page and read the supporting record. For a launch plan, check the actual date and the reason for the release choice—not just whether a link exists.",
          "If the record is wrong, correct that underlying information too. Editing only the page leaves the original material available to future searches."
        ],
        id: "provenance-is-mandatory"
      },
      {
        heading: "What happens when a source changes?",
        body: [
          "When a tracked source or memory changes in Wenlan, the pages that depend on it are marked for refresh. A change to a file outside Wenlan must first reach the library through that source’s refresh path.",
          "On-demand organization runs through your connected AI. Automatic background upkeep needs to be enabled with a ready model assigned to page synthesis. It processes eligible work over time; saving a change does not mean every page updates immediately."
        ],
        id: "staleness-and-revision-state",
        link: {
          label: "Configure the model used for background work",
          href: "/docs/models-and-keys"
        }
      },
      {
        heading: "Which changes need your approval?",
        body: [
          "Background refresh treats each page separately. One changed source can update an AI-maintained page while leaving a proposed revision for a page you edited."
        ],
        id: "edit-carefully",
        bullets: [
          "AI-maintained page, not edited by you and not review-locked: a valid refresh can update it directly.",
          "Page you created or edited: a background refresh waits as a proposed revision; the saved text stays in place.",
          "Review-locked page: machine edits need approval, including edits explicitly requested through a connected AI.",
          "Draft fails the citation-support check: the saved page stays unchanged."
        ],
        link: {
          label: "Review changes before accepting them",
          href: "/docs/review-and-trust"
        }
      },
      {
        heading: "If a page has not updated",
        body: [
          "Check these in order before asking for a rebuild."
        ],
        bullets: [
          "Source: does the updated information appear in Wenlan itself?",
          "On demand: run /wenlan steep in Claude Code or $wenlan steep in Codex, then inspect the result.",
          "Automatic: check that background upkeep is enabled and the model assigned to page synthesis is ready; check Activity for progress.",
          "Review: does the affected page have a pending revision? Inspect it and accept or skip the change.",
          "Result: reopen the page and its citations. Confirm that the changed fact appears in both."
        ],
        code: {
          label: "Optional CLI check",
          code: "wenlan steep status"
        }
      },
      {
        heading: "What the checks do—and do not—prove",
        body: [
          "For numbered citations, Wenlan compares cited text with the sentence or paragraph it is meant to support. A draft that fails the required support checks is not applied. Text overlap is not proof that a conclusion is true, and uncited statements still need judgment.",
          "Wenlan also checks Mermaid diagrams for common syntax problems. These checks help catch mistakes; they do not replace reading the page and its sources."
        ],
        id: "checks-at-write-time"
      }
    ],
    nextSlug: "review-and-trust"
  },
  {
    slug: "import-and-portability",
    group: "Reference",
    eyebrow: "Portability",
    title: "Import and Portability",
    description:
      "Move selected durable context into Wenlan and keep Wenlan's readable artifacts portable outside the daemon.",
    metaTitle: "Wenlan Import and Portability | Docs",
    metaDescription:
      "Migrate selected durable context from your Markdown files into Wenlan, understand the current no-bulk-import boundary, and read Wenlan's projected Markdown pages and session logs outside the daemon.",
    keywords: [
      "Wenlan migration",
      "Wenlan portability",
      "Markdown migration",
      "AI memory migration",
      "AI memory export",
    ],
    updatedAt: "2026-10-23",
    author: DEFAULT_AUTHOR,
    readingTime: "5 min read",
    summary: [
      "The current CLI does not expose a general Markdown-vault importer. Migrate selected durable context from your Markdown files explicitly through capture or the memory store API.",
      "Wenlan's pages and session logs are readable Markdown, so the human record remains portable even though retrieval needs the daemon.",
    ],
    sections: [
      {
        heading: "What migration is for",
        body: [
          "Migration is useful when you already have durable project documents, meeting minutes, or research files that should become searchable AI work context.",
          "Do not migrate everything just because it exists. Wenlan works best when selected material is useful to future agents, not when its sources become a bulk file mirror.",
        ],
      },
      {
        heading: "Migrate selected Markdown context",
        body: [
          "Use wenlan capture or normal client capture flows for selected durable context. For larger moves, use a small script that reads source files you choose and posts distilled facts to /api/memory/store.",
          "Start with a representative sample, then recall against it before moving a larger archive. That gives you a chance to see whether the migrated context is useful or noisy.",
        ],
        code: {
          label: "Terminal",
          code: importPortabilityCommands,
        },
      },
      {
        heading: "Wikilinks and graph context",
        body: [
          "Markdown links and wiki-style relationships are useful signal, but they are not the same as the source-backed page model.",
          "Links can still help when you rewrite selected files into explicit memories. Source-backed pages are stronger when Wenlan can trace the synthesized claim to the source memories that produced it.",
        ],
      },
      {
        heading: "Keep ownership clear",
        body: [
          "If another app is your knowledge-base source of truth, keep using it for polished writing. Use Wenlan for the AI work loop: captures, handoffs, source-backed pages, recall, and cross-client context.",
          "Running both is possible through MCP, but you still need a human rule for which system owns which kind of context.",
        ],
      },
      {
        heading: "Read Wenlan outside the daemon",
        body: [
          "Wenlan projects readable artifacts under ~/.wenlan, including pages and session handoffs. You can open those files in an editor or point a Markdown reader at them.",
          "Plain-text access is not the same as full Wenlan behavior. Capture, recall, dedupe, distill, review, forget, and index updates still need the daemon and CLI/MCP paths.",
        ],
      },
      {
        heading: "Privacy and backup caution",
        body: [
          "Imported vaults and exported-looking Markdown can contain sensitive project history. Do not publish ~/.wenlan, sync it to a cloud drive, or attach it to an issue without redaction.",
          "For backups, treat ~/.wenlan and the daemon data directory as private application data. If you need to recover or migrate machines, verify with wenlan doctor afterward so the daemon, index, and MCP config agree.",
        ],
      },
    ],
    nextSlug: "local-git-history",
  },
  {
    slug: "local-git-history",
    group: "Reference",
    eyebrow: "Versioning",
    title: "Local Git History",
    description:
      "Inspect built-in page revisions and, if you choose, your own Git history of readable files.",
    metaTitle: "Wenlan Local Git History | Docs",
    metaDescription:
      "Learn how to inspect Wenlan page revisions and use an optional user-owned Git repository for readable Markdown files.",
    keywords: [
      "Wenlan git history",
      "AI memory versioning",
      "local git memory",
      "Wenlan handoff history",
      "inspect Wenlan pages",
    ],
    publishedAt: "2026-10-23",
    updatedAt: "2026-10-27",
    author: DEFAULT_AUTHOR,
    readingTime: "2 min read",
    summary: [
      "Wenlan keeps page revisions in its own history; it does not automatically create a Git repository for your readable files.",
      "You can maintain a separate Git history of Markdown files yourself if you want to inspect your own commits.",
    ],
    sections: [
      {
        heading: "What is versioned",
        body: [
          "Wenlan writes human-facing artifacts under ~/.wenlan, including pages, session handoffs, and current status records. It does not automatically commit them to Git.",
          "Page revisions are available in the app or through get_page_revisions over MCP. They are separate from any Git history you maintain.",
        ],
      },
      {
        heading: "Inspect history",
        body: [
          "To inspect built-in page history, open the page in the app or use get_page_revisions over MCP. For Git history, first check whether your pages folder is in a repository and confirm that the reported root is the repository you intend to inspect.",
          "If you have not set up a repository, there may be no Git history to inspect. If you do maintain one, its history contains only what you have committed.",
        ],
        code: {
          label: "Terminal",
          code: gitHistoryCommands,
        },
      },
      {
        heading: "Recover with care",
        body: [
          "Your own Git commits can help you inspect previous Markdown files, but restoring a file is not a full database rollback.",
          "If the durable knowledge is wrong, the safer product path is to capture a correction or forget the memory by ID. That keeps the index and readable artifacts aligned.",
        ],
      },
      {
        heading: "Use with your other tools",
        body: [
          "Because pages and sessions are normal files, you can inspect them from editors, terminals, or apps such as Obsidian. Some users symlink the pages folder into an Obsidian vault for reading.",
          "Keep writes disciplined. Wenlan should remain the writer for generated artifacts unless you intentionally edit a human-owned page.",
        ],
        code: {
          label: "Example",
          code: "ln -s ~/.wenlan/pages ~/Documents/Wenlan-pages",
        },
      },
      {
        heading: "Privacy boundary",
        body: [
          "Page revisions and any Git history you create can retain old private context.",
          "Do not publish, sync, or attach ~/.wenlan blindly. Redact or create minimal reproductions when reporting bugs.",
        ],
      },
    ],
    nextSlug: "models-and-keys",
  },
  {
    slug: "models-and-keys",
    group: "Reference",
    eyebrow: "Models",
    title: "Models and Keys",
    description:
      "Choose local memory mode or configure an optional on-device, local server, or cloud model for background language work.",
    metaTitle: "Wenlan Models and Keys | Docs",
    metaDescription:
      "Understand local search embeddings, optional language models and providers, model status, and privacy implications.",
    keywords: [
      "Wenlan models",
      "Wenlan API keys",
      "local memory mode",
      "Qwen3-4B",
      "Anthropic API key",
    ],
    publishedAt: "2026-10-23",
    updatedAt: "2026-10-27",
    author: DEFAULT_AUTHOR,
    readingTime: "5 min read",
    summary: [
      "Local search uses a model downloaded at first launch and runs without an API key. An additional language model is optional.",
      "Optional models and keys add heavier language work such as extraction, page synthesis, recaps, and richer graph work.",
    ],
    sections: [
      {
        heading: "Three setup levels",
        body: [
          "Start with local memory mode unless you know you need automated language-heavy maintenance. It gives you storage, embeddings, dedupe, hybrid search, MCP recall, and local artifacts.",
          "For background organization or page synthesis, configure an AI service in Settings and assign it to the tasks you want. Choose on-device Qwen, an OpenAI-compatible local server such as Ollama or LM Studio, or a supported cloud provider.",
        ],
        code: {
          label: "Check model status",
          code: "wenlan models status\nwenlan keys status\nwenlan doctor",
        },
        link: {
          label: "Set up Wenlan",
          href: "/docs/get-started",
        },
      },
      {
        heading: "Set up automatic background work",
        body: [
          "1. Open Settings > Intelligence. Under AI services, choose an on-device model, a local server, or a cloud provider. Complete the setup shown on its card. For cloud providers, enter your API key and Save; if the card offers Test, use it before saving.",
          "2. Choose Automatic under Steeping, then assign a configured service to Everyday work and/or Synthesis. A cloud service sends the material needed for its assigned task to that provider.",
          "3. Run wenlan steep status to check whether each task is ready, paused, or off. If a task is not ready, check its service and assignment, then check Activity for progress and the page's review queue for proposed updates.",
        ],
      },
      {
        heading: "Local memory mode",
        body: [
          "Local memory mode uses the local search embedding model without requiring an additional language model. It supports brief, capture, recall, handoff, agent-side distill, and inspection of local artifacts.",
          "This mode is also the right starting point when you want the smallest install path or when a machine cannot run local model inference comfortably.",
        ],
      },
      {
        heading: "On-device model",
        body: [
          "An on-device model lets the daemon perform more language work locally. It can help with classification, extraction, title generation, recaps, and other maintenance tasks without sending those daemon-side prompts to an external API.",
          "Local model capability is still bounded by hardware and context limits. For large distillation jobs, an API provider can be stronger when you choose to configure one.",
        ],
      },
      {
        heading: "Local servers and cloud providers",
        aliases: ["anthropic-key"],
        body: [
          "An OpenAI-compatible endpoint on your machine can supply a model locally. The app also offers cloud provider presets, including Anthropic, OpenAI, Google, Groq, OpenRouter, Mistral, DeepSeek, and xAI. Configure the service in Settings and assign it to background organization or page synthesis.",
          "When you choose a cloud provider for enrichment, Wenlan sends the material being processed and its prompt to that provider. Review its terms before configuring a key. Your connected AI client may separately send content to its own provider.",
        ],
      },
      {
        heading: "Agent-side fallback",
        body: [
          "Claude Code skills can classify captures, write handoffs, and organize pages from inside the active agent session. That is why Wenlan remains useful before you configure a daemon model.",
          "The daemon stays the store and retrieval layer. The agent can supply language judgment when it is already in the work context.",
          "In the desktop app this is the On demand steeping mode, the default for new installs: your AI tool steeps as it saves or writes, and /wenlan steep finishes the rest. Automatic hands the same work to the models you assign here, in the background.",
        ],
      },
    ],
    nextSlug: "advanced-retrieval",
  },
  {
    slug: "advanced-retrieval",
    group: "Reference",
    eyebrow: "Retrieval",
    title: "Advanced Retrieval Status",
    description:
      "Understand how Wenlan retrieves context, how to evaluate it, and where experimental controls fit.",
    metaTitle: "Wenlan Advanced Retrieval Status | Docs",
    metaDescription:
      "Understand hybrid retrieval, pages, graph context, and the limits of retrieval evaluation.",
    keywords: [
      "Wenlan retrieval",
      "hybrid retrieval",
      "AI memory retrieval",
      "LongMemEval",
      "LoCoMo",
      "retrieval flags",
    ],
    publishedAt: "2026-10-23",
    updatedAt: "2026-10-27",
    author: DEFAULT_AUTHOR,
    readingTime: "2 min read",
    summary: [
      "Retrieval brings saved context into a new task; inspect its sources before using it.",
      "Experimental switches can change results and need controlled evaluation."
    ],
    sections: [
      {
        heading: "Stable retrieval path",
        body: [
          "Wenlan combines text and vector retrieval with other context channels. Use recall or a session brief to find relevant saved material, then inspect the returned sources before relying on it.",
        ],
        link: {
          label: "Read evaluation",
          href: "/docs/evaluation",
        },
      },
      {
        heading: "Pages are part of retrieval",
        body: [
          "A result can include a maintained page as well as individual memories. A page can make recurring context easier to read, but its citations still need review.",
        ],
      },
      {
        heading: "Opt-in main-branch work",
        body: [
          "Some retrieval switches are intended for controlled evaluation. Selected switches, defaults, and release status are in the experimental flags reference.",
        ],
        link: {
          label: "Look up experimental flags",
          href: "/docs/experimental-flags",
        },
      },
      {
        heading: "How to read experiments",
        body: [
          "Compare experiments using the same fixture, model, configuration, and run protocol. Retrieval metrics measure retrieval on the evaluated data; they do not establish end-to-end answer quality or performance on your library.",
        ],
        link: {
          label: "Read evaluation",
          href: "/docs/evaluation",
        },
      },
      {
        heading: "When to care",
        body: [
          "Start with a specific query and inspect the returned sources. If a result is missing or stale, check the active Space and the saved material before changing retrieval settings.",
        ],
        link: {
          label: "Troubleshoot recall",
          href: "/docs/troubleshooting",
        },
      },
    ],
    nextSlug: "experimental-flags",
  },
  {
    slug: "experimental-flags",
    group: "Reference",
    eyebrow: "Experiments",
    title: "Experimental Flags",
    description:
      "Look up selected experimental switches in the released runtime and use them with isolated data.",
    metaTitle: "Wenlan Experimental Flags | Docs",
    metaDescription:
      "Look up selected experimental retrieval and maintenance switches, defaults, and testing precautions.",
    keywords: [
      "Wenlan experimental flags",
      "Wenlan retrieval flags",
      "WENLAN_ENABLE_CONTEXT_COMPRESS",
      "WENLAN_ENABLE_GRAPH_GATE",
      "Wenlan main branch experiments",
    ],
    publishedAt: "2026-07-09",
    updatedAt: "2027-01-01",
    author: DEFAULT_AUTHOR,
    readingTime: "2 min read",
    summary: [
      "These selected v0.24.10 switches are experimental.",
      "Test changes with isolated data and record the configuration; disabling a switch does not reverse earlier writes."
    ],
    sections: [
      {
        heading: "Status first",
        body: [
          "The switches below are present in released v0.24.10 source. They are experimental controls, not a promise of better retrieval or a substitute for evaluating your own use. Set an environment variable for the process that reads it.",
        ],
        link: {
          label: "Read the graph gate source",
          href: "https://github.com/wenlan-app/wenlan/blob/v0.24.10/crates/wenlan-core/src/db.rs#L3483",
        },
      },
      {
        heading: "Retrieval and context flags",
        body: [
          "These selected v0.24.10 flags default off. For either flag, 1, true, or yes enables it; unset, 0, false, or no disables it. Restart the process after changing the environment.",
        ],
        bullets: [
          "WENLAN_ENABLE_GRAPH_GATE: when enabled, skips the normally active graph hop for queries without relational or temporal phrasing or an entity anchor. Default off.",
          "WENLAN_ENABLE_CONTEXT_COMPRESS: enables the compression gate when the other configuration permits it. Default off; source warns against use beyond evaluation because coverage safeguards are incomplete.",
        ],
        link: {
          label: "Read the v0.24.10 flag source",
          href: "https://github.com/wenlan-app/wenlan/blob/v0.24.10/crates/wenlan-core/src/retrieval/compress.rs",
        },
      },
      {
        heading: "Memory maintenance flags",
        body: [
          "Use isolated data for write-time experiments. Restart after changing a variable; turning a flag off does not undo prior writes.",
        ],
        bullets: [
          "WENLAN_ENABLE_DUAL_POOL_RESOLVE: default off; 1, true, or yes compares incoming memories against duplicate and contradiction candidates; invalidations soft-suppress older memory and duplicates propose consolidation. Unset, 0, false, or no disables it.",
          "WENLAN_ENABLE_EVICTION: default off; 1, true, or yes soft-evicts eligible stale, low-confidence, nonimmune memories without hard deletion. Unset, 0, false, or no disables it.",
          "WENLAN_MERGE_SHRINK_GUARD: the smallest share of its length a page may keep when a model rewrites it. The guard is on by default; set another ratio to change it, or 0 to turn it off.",
        ],
        link: {
          label: "Read the v0.24.10 flag source",
          href: "https://github.com/wenlan-app/wenlan/blob/v0.24.10/crates/wenlan-core/src/db.rs",
        },
      },
      {
        heading: "Eval discipline",
        body: [
          "Record the release or commit, fixture, model, run count, and active flags when comparing results.",
        ],
        link: {
          label: "Read evaluation",
          href: "/docs/evaluation",
        },
      },
      {
        heading: "Safe local testing",
        body: [
          "From a source checkout with Cargo installed, use a separate port and data directory. This command only starts an isolated daemon; it does not enable or verify a flag. Both assignments apply to the launched process, not an already running daemon. A client must target port 7879 to reach this test daemon rather than the default daemon on 7878.",
        ],
        code: {
          label: "Isolated daemon (shell)",
          code: "WENLAN_PORT=7879 WENLAN_DATA_DIR=/tmp/wenlan-test cargo run -p wenlan-server",
        },
        link: {
          label: "Read the shrink guard source",
          href: "https://github.com/wenlan-app/wenlan/blob/v0.24.10/crates/wenlan-core/src/post_write/page_update.rs#L870",
        },
      },
    ],
    nextSlug: "data-and-privacy",
  },
  {
    slug: "data-and-privacy",
    group: "Reference",
    eyebrow: "Local control",
    title: "Wenlan Local Data and Privacy",
    description:
      "Where Wenlan stores local AI work memory, what stays on your machine, and when connected model providers may see prompts.",
    metaTitle: "Wenlan Local Data and Privacy | Docs",
    metaDescription:
      "See where Wenlan stores local AI work memory, what stays on your machine, when AI providers may receive prompts, and how readable artifacts and deletion controls work.",
    keywords: [
      "Wenlan data privacy",
      "local AI work memory storage",
      "Readable artifacts",
      "local-first privacy",
      "deletion controls",
    ],
    publishedAt: "2026-10-23",
    updatedAt: "2027-01-01",
    author: DEFAULT_AUTHOR,
    readingTime: "7 min read",
    summary: [
      "Quick answer: Wenlan's daemon, database, pages, sessions, and readable artifacts live locally by default.",
      "Connected AI clients may still send prompts to their model providers; Wenlan keeps its own memory store local, inspectable, and removable.",
      "The public wenlan.app website uses separate privacy-limited analytics; installed Wenlan still has no cloud sync or product telemetry by default.",
    ],
    sections: [
      {
        heading: "Quick answer: what stays local",
        body: [
          "Wenlan's durable memory store, daemon database, Markdown pages, session handoffs, and project status files live on your machine by default.",
          "There is no Wenlan cloud sync or telemetry path by default. Connected AI clients may still send prompts to their own providers, so treat memory content as sensitive project data.",
        ],
      },
      {
        heading: "Public website analytics",
        body: [
          "When configured, optional Google Analytics loads only after you choose Allow cookies. It uses first-party cookies to measure visits and agreed website actions; Google receives usage data and processes network requests. Advertising storage, advertising personalization, and Google Signals are disabled. We remember your choice for 180 days. Use Cookie preferences in the footer to decline or withdraw; withdrawal removes this site's Google Analytics cookies and reloads the page without the Google tag. Browser Do Not Track and Global Privacy Control override consent.",
          "Google Analytics receives public page paths without URL query strings or fragments, a referrer origin, and bounded action labels. We do not send form contents, email addresses, search phrases, raw destination URLs, or User-ID. Visits from people who decline, block tracking, or use privacy signals are absent from GA4; its reports are partial observations, not a count of everyone who visited. The Google Analytics preference controls this optional Google integration; existing Vercel, Umami, and first-party measurement are described separately below.",
          "The public wenlan.app website is separate from the installed Wenlan runtime. It uses Vercel Web Analytics for aggregate website visits. Optional Umami and first-party collection can record bounded website actions such as downloads, GitHub links, setup links, release subscriptions, video-play clicks, example choices, source expansion, comparisons, and product-image views. These operation counts are not unique visitors, completed downloads, installations, or proof that a channel caused an action.",
          "The Umami tracker is restricted to wenlan.app, excludes URL search parameters, and respects the browser's Do Not Track setting. Events carry placement, locale, content context, and a fixed destination category. Known launch links may also carry a predefined campaign, source, and medium; direct release-asset clicks include the public asset ID and release tag. Arbitrary query strings, memory content, code, commands, user file paths, names, email addresses, and stable account identifiers are not sent as event properties. A video-play click records intent to play, not viewing duration or completion.",
          "The website stores a sanitized first landing path, referrer host, and UTM source, medium, and campaign in per-tab sessionStorage. It reuses that context for 30 minutes, then replaces it on the next capture; this is not a persistent visitor ID. Optional capture is skipped for Do Not Track. The form sends the submitted email to Resend. When acquisition properties are enabled, those fields and the signup locale are stored with the contact. Only predefined launch campaign labels, not the contact or arbitrary attribution fields, can be included in Umami events. GitHub's cumulative release download counters remain separate from individual contacts.",
          "This website measurement does not add cloud sync or telemetry to installed Wenlan.",
          "When enabled, the first-party endpoint stores daily aggregate operation counts in a dedicated Postgres database without automatic expiration. It accepts only known public page paths, finite event and source labels, language, placement, predefined interaction choices, and current release-asset identifiers. It does not store raw event timelines, submitted email, arbitrary referrer URLs, URL query strings, IP addresses, user-agent strings, cookies, or persistent visitor IDs in its analytics records. Infrastructure providers still process network requests under their own policies. The client respects Do Not Track and Global Privacy Control. Collection can be blocked, unavailable or rate-limited; reports disclose missing coverage and limits instead of treating missing data as zero. Source labels are client-reported context, not verified attribution.",
        ],
      },
      {
        heading: "Where data lives",
        body: [
          "Wenlan exposes human-facing artifacts under ~/.wenlan. The daemon database lives under the operating system's application data directory and is linked from ~/.wenlan/db for convenience.",
          "The important files are readable without a special app: pages are Markdown, session logs are Markdown, and project status is stored beside the session records.",
        ],
        bullets: [
          "~/.wenlan/pages/: your Wenlan pages.",
          "~/.wenlan/sessions/: session handoff logs.",
          "~/.wenlan/sessions/_status/: current project status records.",
          "~/.wenlan/bin/: installed Wenlan CLI, daemon, and MCP connector binaries.",
          "~/.wenlan/db/: link to the daemon's local database store.",
          "macOS: ~/Library/Application Support/wenlan/.",
          "Linux: ~/.local/share/wenlan/ or $XDG_DATA_HOME/wenlan/.",
          "Windows: %LOCALAPPDATA%\\wenlan\\.",
        ],
      },
      {
        heading: "Readable artifacts and retrieval",
        body: [
          "Raw captures and recall live in the daemon-owned store. Pages, session logs, and project status are readable Markdown projections under ~/.wenlan.",
          "This keeps search fast and structured while giving people inspectable artifacts for pages, handoffs, and status without pretending every memory is a Markdown file.",
        ],
      },
      {
        heading: "Local memory setup",
        body: [
          "Wenlan downloads a local search embedding model at first launch. Storage, embedding, deduplication, and hybrid search do not require an additional language model or Anthropic API key.",
          "ANTHROPIC_API_KEY is only used when you explicitly opt into daemon-side Anthropic work with the key setup path. Optional model and API paths can add heavier language features, but they are not required for the basic memory loop.",
          "Wenlan reads the notes Claude Code and Codex keep on this computer, even with automatic Steep off, and saves points as memories. Your next conversation with either tool then receives them. Automatic Steep is off on new installs. If you turn it on, Wenlan also reads your conversations with those tools.",
          "Parts of this text, and some of your pages, can go to Anthropic or OpenAI, and to any cloud model you choose. To stop this, run wenlan steep disable, then wenlan steep in-chat off and wenlan sources ai-memory stop. The last one also removes what came from those notes, except what you edited.",
          "From v0.24.9, while automatic Steep does not update your pages, your next Claude Code or Codex conversation can also receive lines you typed earlier in either tool. When a saved decision or correction may change a sentence you wrote, it gets the line you typed behind each one. So a line typed in one tool can reach the other one's provider. Lines that look like they hold a password, key or personal details are left out, though not every form is caught. wenlan steep in-chat off stops this.",
          "When you hand off work, Wenlan can add later messages from that conversation to it, even with automatic Steep off.",
        ],
      },
      {
        heading: "Correction and deletion",
        body: [
          "If a memory is wrong, capture the correction with why it supersedes the old fact. /wenlan forget takes a memory out of search and pages but keeps its text, so you can restore it. To delete it for good, delete the memory permanently in the app. Earlier backups, and pages that quote it, can still hold the text.",
          "Delete and forget operations are separate from service uninstall. For pages, inspect the Markdown directly. User-edited pages are treated carefully so automated distillation does not overwrite human work casually.",
          "From v0.24.2, deleting a memory for good also removes its text from the shared folder, refused captures, and the delete record. The words of a search are erased after 90 days.",
          "From v0.24.3, it also takes the memory's text out of the source lists of saved page exports and out of old links between things. Memories you deleted before are cleaned within a day, while Wenlan runs.",
          "From v0.24.4, Wenlan makes daily backups on the same disk. Something you delete for good stays in earlier backups until seven newer ones replace them. You can delete any backup yourself in the wenlan-backups folder.",
        ],
      },
      {
        heading: "Authenticated Web Access (released desktop feature)",
        body: [
          "Released desktop Web Access uses the authenticated relay at https://relay.wenlan.app/mcp. You authorize a connected AI client through OAuth and approve its pairing request in Wenlan on your device. You choose what web apps can search: the whole library (every Space, plus everything not in a Space) or one existing Space. When you share one Space, other and newly created Spaces stay private. Changing what is shared ends existing connections, so connected apps must pair again. This custom MCP connection is not a claim that Wenlan is listed in the ChatGPT Apps Directory.",
          "Your knowledge library stays on your device; the relay keeps control-plane records so it can authenticate, route, and limit sessions. The public MCP endpoint is https://relay.wenlan.app/mcp. When you allow an app you choose what it can do. Search only, the default, exposes four read-only tools: brief, recall, get_page_sources, and read_space_rules. Search and write also lets the app read, list, capture, write, rename, forget, and delete memories and pages, and update Briefs, in what you share, and the text it writes passes through the relay. If you also share the whole library, the app can read your own rules and skills, change your rules, suggest skill changes, and read and change your About you page. A plain rule change applies at once, and you are told and can undo it; other rule changes and skill changes wait for your yes. Wenlan also asks such an app to save a decision you clearly settle in that chat without waiting to be asked, and to tell you in one line so you can take it back. Writes are marked so the AI app can ask you before making them; whether it asks is up to that app. In both cases recall still records the query and accessed memory identifiers in local activity history. The connected device must stay online so the relay can route each request to it and return the result.",
          "Requests and results pass through Cloudflare's relay infrastructure to the connected AI client and, where applicable, its provider. Cloudflare and Wenlan's relay administrator can read requests and results while processing them. HTTPS protects traffic in transit; it is not end-to-end encryption that excludes these operators. Do not connect a Space containing credentials or other restricted text: the connector does not classify or redact sensitive content embedded in knowledge.",
          "Technical expiry only denies further access and is not a physical-deletion time. Cleanup runs in bounded batches on a recurring schedule, so an outage or backlog can delay physical deletion beyond expiry, and infrastructure providers may retain their own diagnostics. There is no automatic migration of legacy relay records into this connector.",
          "To stop access, disable Remote Access or revoke the relevant client grant, and retry if the app reports a pending disconnect. A confirmed disconnect removes the old device-management credential from the local profile and replaces the local connector credential; settings, knowledge, and activity records remain until separately deleted. Revoking access does not delete a query or result the connected client or its provider already received.",
        ],
        bullets: [
          "Categories: device and route identifiers, management-credential hashes plus the backend connector credential needed for routing, pairing and authorization identifiers with OAuth request fields and PKCE challenge, client registration metadata, token and grant receipts with device/route/Space bindings, session mappings, and IP-hash rate counters.",
          "Purposes: pairing and consent checks, request routing to the online device, session binding, and abuse control.",
          "Recipients: Cloudflare as the storage and network infrastructure provider, Wenlan's relay administrator for service operation, and the connected AI client and its provider for each query and returned result.",
          "Retention: pairing and authorization requests expire after 10 minutes and pending enrollments after 5 minutes; route and session mappings after 24 hours; access tokens after 15 minutes; refresh tokens after 30 days without use; management credentials, consent/grant records, and client registrations after 90 days. Aggregate abuse-control counters expire at the end of the current minute, hour, or UTC day depending on the endpoint.",
        ],
      },
    ],
    nextSlug: "backup-and-migration",
  },
  {
    slug: "backup-and-migration",
    group: "Reference",
    eyebrow: "Backup",
    title: "Backup and Migration",
    description:
      "Back up Wenlan's readable artifacts and daemon data together, then verify the restored runtime before trusting recall.",
    metaTitle: "Wenlan Backup and Migration | Docs",
    metaDescription:
      "Learn what to back up for Wenlan, how readable ~/.wenlan artifacts relate to daemon data, and how to verify a restored or migrated install.",
    keywords: [
      "Wenlan backup",
      "Wenlan migration",
      "backup AI memory",
      "migrate Wenlan",
      "Wenlan data directory",
    ],
    publishedAt: "2026-10-23",
    updatedAt: "2027-01-01",
    author: DEFAULT_AUTHOR,
    readingTime: "2 min read",
    summary: [
      "~/.wenlan contains readable artifacts, but the daemon data directory also matters for a complete backup.",
      "After moving or restoring Wenlan, check status and doctor, then recall a known fact in your client.",
    ],
    sections: [
      {
        heading: "What to back up",
        body: [
          "Quit the desktop app, then run wenlan background off to stop the background service before copying the readable artifacts and daemon data together. Include custom data or page locations. A wiki export alone is not a full database backup.",
          "Default data: ~/Library/Application Support/wenlan/ on macOS, ~/.local/share/wenlan/ on Linux, and %LOCALAPPDATA%\\wenlan\\ on Windows. Older installations may retain legacy folders as migration backups. Include them in your backup; the official guide names their locations.",
        ],
        code: {
          label: "Readable root (also back up the daemon data directory above)",
          code: "~/.wenlan/",
        },
        link: {
          label: "Read backup and legacy folder locations",
          href: "https://github.com/wenlan-app/wenlan/blob/v0.24.10/docs/setup-and-data.md#backup-and-removal",
        },
      },
      {
        heading: "Keep backups private",
        body: [
          "Backups can contain private captures, project decisions, pages, session notes, and database contents. Store and share them only where you intend.",
        ],
      },
      {
        heading: "Before moving machines",
        body: [
          "Install the runtime on the new machine. Quit the app and run wenlan background off before restoring your backup to the matching platform locations, including any custom paths.",
          "After restoring, reconnect each MCP client if its settings contain paths from the old machine.",
        ],
      },
      {
        heading: "Verify after restore",
        body: [
          "Reopen the desktop app or run wenlan background on to start the restored runtime, then run these checks in a macOS or Linux terminal. Then use your connected client to recall a known fact and check that the expected fact and source appear. In Claude Code, /wenlan checks connection status. If doctor reports a problem, resolve it before adding new production memories.",
        ],
        code: {
          label: "Terminal (macOS or Linux)",
          code: "~/.wenlan/bin/wenlan status\n~/.wenlan/bin/wenlan doctor",
        },
      },
      {
        heading: "Plain Markdown fallback",
        body: [
          "If you cannot restore the daemon immediately, the projected Markdown under ~/.wenlan is still useful as a human-readable fallback.",
          "That fallback does not provide capture, recall, distill, review, forget, or index updates. Treat it as readable continuity, not a full Wenlan runtime.",
        ],
      },
      {
        heading: "Deletion is separate",
        body: [
          "Uninstalling Wenlan's service does not delete memory data. Deleting memory data is a separate decision because it can remove the only local record of project history.",
          "When removing Wenlan permanently, review what is in ~/.wenlan and the daemon data directory first. For normal troubleshooting, keep the data and use doctor output to diagnose the install.",
        ],
      },
    ],
    nextSlug: "configuration",
  },
  {
    slug: "configuration",
    group: "Reference",
    eyebrow: "Configuration",
    title: "Wenlan Configuration",
    description:
      "Configure Wenlan spaces, MCP clients, daemon bind address, local paths, models, and keys without editing the database by hand.",
    metaTitle: "Wenlan Configuration: Spaces, MCP, Daemon, Keys | Docs",
    metaDescription:
      "Configure Wenlan with /wenlan in Claude Code, $wenlan in Codex, wenlan setup, wenlan connect, WENLAN_SPACE, WENLAN_BIND_ADDR, local paths, models, API keys, and doctor checks.",
    keywords: [
      "Wenlan configuration",
      "Wenlan settings",
      "WENLAN_SPACE",
      "WENLAN_BIND_ADDR",
      "wenlan spaces.toml",
    ],
    publishedAt: "2026-06-01",
    updatedAt: "2026-10-27",
    author: DEFAULT_AUTHOR,
    readingTime: "2 min read",
    summary: [
      "Use the desktop settings, CLI, or plugin setup to configure the relevant component.",
      "Environment overrides apply to the process that receives them; see the variable reference for names and defaults."
    ],
    sections: [
      {
        heading: "Configuration quick path",
        body: [
          "Use Settings in the desktop app or the CLI and plugin setup for the part you want to change. Client configuration belongs to the client; daemon settings affect the local service. Run doctor after setup changes.",
        ],
        link: {
          label: "Get started",
          href: "/docs/get-started",
        },
      },
      {
        heading: "Spaces",
        body: [
          "Spaces separate work, personal, client, and project memory without requiring multiple Wenlan installs. Set a space for a shell session with WENLAN_SPACE, or define stable spaces in ~/.wenlan/spaces.toml.",
          "List your Spaces first. If client-a does not exist, create it before launching Claude Code with that strict Space pin.",
        ],
        code: {
          label: "Space config",
          code: "wenlan spaces list\n# If client-a is absent, create it first:\nwenlan spaces add client-a\nWENLAN_SPACE=client-a claude",
        },
      },
      {
        heading: "MCP client wiring",
        body: [
          "Each local client stores its own MCP configuration. Use wenlan connect and inspect its dry run before changing a client file.",
        ],
        link: {
          label: "Connect MCP clients",
          href: "/docs/mcp-clients",
        },
      },
      {
        heading: "Using Claude Code",
        body: [
          "For an example of using Wenlan memory in Claude Code after setup, follow the Claude Code memory guide.",
        ],
        link: {
          label: "Read the Claude Code memory guide",
          href: "/learn/claude-code-memory",
        },
      },
      {
        heading: "Daemon bind address",
        body: [
          "The daemon normally listens on loopback. A non-loopback bind exposes its API beyond the local machine, so change it only when you understand the privacy implications. Set variables in the daemon process environment before it starts.",
        ],
        link: {
          label: "Look up environment variables",
          href: "/docs/environment-variables",
        },
      },
      {
        heading: "Local files",
        body: [
          "The app and daemon use local data locations; client configuration is stored separately by each client. Use the backup guide to identify the files to preserve.",
        ],
        link: {
          label: "Find and back up data",
          href: "/docs/backup-and-migration",
        },
      },
      {
        heading: "Models and keys",
        body: [
          "Configure optional daemon-side models and keys in Wenlan. The connected AI client uses its own provider settings.",
        ],
        link: {
          label: "Read models and keys",
          href: "/docs/models-and-keys",
        },
      },
    ],
    nextSlug: "environment-variables",
  },
  {
    slug: "environment-variables",
    group: "Reference",
    eyebrow: "Config",
    title: "Environment Variables",
    description:
      "Know which Wenlan environment variables are normal configuration, which are development-only, and which belong to eval or Windows repair paths.",
    metaTitle: "Wenlan Environment Variables | Docs",
    metaDescription:
      "Reference Wenlan environment variables including WENLAN_SPACE, WENLAN_BIND_ADDR, WENLAN_PORT, WENLAN_DATA_DIR, ORT_DYLIB_PATH, ANTHROPIC_API_KEY, and eval cache variables.",
    keywords: [
      "Wenlan environment variables",
      "WENLAN_SPACE",
      "WENLAN_BIND_ADDR",
      "WENLAN_DATA_DIR",
      "ORT_DYLIB_PATH",
    ],
    publishedAt: "2026-07-09",
    updatedAt: "2026-10-27",
    author: DEFAULT_AUTHOR,
    readingTime: "2 min read",
    summary: [
      "Look up process-scoped overrides for Space selection, networking, data isolation, and runtime repair.",
      "Set a variable in the affected process environment before starting it."
    ],
    sections: [
      {
        heading: "Use commands first",
        body: [
          "Variables apply to the process receiving them. Set daemon variables before starting the daemon and client variables before launching the client; restarting the affected process applies changes.",
        ],
      },
      {
        heading: "Normal runtime overrides",
        body: [
          "Set these in the environment of the affected process before launching it. Restart that process after changes.",
        ],
        bullets: [
          "WENLAN_SPACE: unset by default; pins a Space for the client process.",
          "WENLAN_HOST: CLI daemon URL; default http://127.0.0.1:7878.",
          "WENLAN_BIND_ADDR: daemon listen address; default 127.0.0.1 with the configured port. A non-loopback address exposes the API beyond the machine.",
          "ANTHROPIC_API_KEY: optional Anthropic provider key; no default. Set it for the process using the provider.",
        ],
      },
      {
        heading: "Development isolation",
        body: [
          "Set both overrides before starting a source checkout. A separate port alone does not isolate data; restart the daemon for changes to take effect.",
        ],
        bullets: [
          "WENLAN_PORT: daemon port; default 7878.",
          "WENLAN_DATA_DIR: daemon data root; unset by default, using the platform data location.",
        ],
        code: {
          label: "Isolated daemon (shell)",
          code: "WENLAN_PORT=7879 WENLAN_DATA_DIR=/tmp/wenlan-test cargo run -p wenlan-server",
        },
      },
      {
        heading: "Windows runtime repair",
        body: [
          "ORT_DYLIB_PATH selects the ONNX Runtime library. When unset, the normal runtime loader is used. If Windows reports a library loading error, set it to the bundled onnxruntime.dll before starting the daemon.",
        ],
        link: {
          label: "Troubleshoot setup",
          href: "/docs/troubleshooting",
        },
      },
      {
        heading: "Eval variables",
        body: [
          "Evaluation runs have separate cache, fixture, and judge settings. Consult the evaluation guide and record the settings used in a comparison.",
        ],
        link: {
          label: "Read evaluation",
          href: "/docs/evaluation",
        },
      },
      {
        heading: "Experimental flags",
        body: [
          "Experimental switches and their release status are documented separately.",
        ],
        link: {
          label: "Read experimental flags",
          href: "/docs/experimental-flags",
        },
      },
      {
        heading: "Security boundary",
        body: [
          "Environment variables can change where Wenlan listens, where it stores data, and which provider keys it can use. Treat those values like operational configuration, not copy-paste snippets.",
          "Never publish a shell transcript that includes API keys, private data paths, or a non-loopback daemon address you did not mean to expose.",
        ],
        link: {
          label: "Read data and privacy",
          href: "/docs/data-and-privacy",
        },
      },
    ],
    nextSlug: "mcp-clients",
  },
  {
    slug: "mcp-clients",
    group: "Reference",
    eyebrow: "MCP",
    title: "Connect MCP Clients",
    description:
      "Connect Claude Code, Codex, Cursor, Claude Desktop, Gemini CLI, Muse Code, ChatGPT, Claude.ai, Muse, and other MCP clients to Wenlan.",
    metaTitle: "Connect MCP Clients to Wenlan | Docs",
    metaDescription:
      "Connect local clients with wenlan connect or the desktop app, or connect ChatGPT, Claude.ai, and Muse through Wenlan's Streamable HTTP MCP Web access path.",
    keywords: [
      "MCP client setup",
      "Claude Code MCP",
      "Cursor MCP",
      "Codex MCP",
      "Gemini CLI MCP",
      "ChatGPT MCP",
      "Streamable HTTP MCP",
      "wenlan-mcp",
    ],
    publishedAt: "2026-10-23",
    updatedAt: "2026-10-27",
    author: DEFAULT_AUTHOR,
    readingTime: "5 min read",
    summary: [
      "Choose the Claude Code or Codex plugin, a local MCP client, or Web access for a supported web client.",
      "Local clients launch a connector on your computer; web clients use the desktop app's authenticated relay while your device is online.",
    ],
    sections: [
      {
        heading: "Choose a connection",
        aliases: ["how-the-pieces-connect"],
        body: [
          "Choose a plugin for Claude Code or Codex when you want its skills. Other local clients can launch the local MCP connector. Web clients cannot launch that connector: use the desktop app's authenticated Web access instead.",
          "For web access your computer must stay online; requests and results pass through the relay and the connected AI provider.",
        ],
      },
      {
        heading: "Set up the local runtime",
        body: [
          "Install Wenlan and complete the first setup before connecting another local client. Web clients need the desktop app and Web access instead of a local stdio connector.",
        ],
        link: {
          label: "Get started",
          href: "/docs/get-started",
        },
      },
      {
        heading: "Add a client",
        body: [
          "After setup, ask the Wenlan CLI to write a local client's MCP configuration with wenlan connect <client>. It uses the local wenlan-mcp binary installed beside the CLI, with npm as a fallback when needed.",
        ],
        code: {
          label: "Terminal",
          code: mcpConnectCommand,
        },
      },
      {
        heading: "Manual config fallback",
        body: [
          "If a client only accepts a raw JSON configuration, point it at the local MCP connector that setup installed. Use wenlan connect --dry-run to see the exact path for your machine.",
          "If the daemon is running on a non-default local URL for development, wenlan-mcp also accepts --origin-url. Keep normal users on the default 127.0.0.1:7878 path.",
        ],
        code: {
          label: "mcpServers",
          code: mcpConfig,
        },
      },
      {
        heading: "Non-default daemon URL",
        body: [
          "Most users should not need this. It is for development or isolated testing when wenlan-server is intentionally running on a different local port.",
          "Use it together with isolated data so an MCP client does not accidentally talk to the wrong daemon.",
        ],
        code: {
          label: "MCP connector",
          code: mcpWenlanUrlCommand,
        },
      },
      {
        heading: "Claude Code",
        body: [
          "Install the Claude Code plugin and run /wenlan to check the connection; if it cannot connect, follow the setup prompts.",
        ],
        link: {
          label: "Install the Claude Code plugin",
          href: "/docs/claude-code-plugin",
        },
      },
      {
        heading: "Codex plugin (recommended)",
        body: [
          "Install Wenlan's Codex plugin with the Codex CLI, then start a new task and run $wenlan. This is the primary Codex path and includes Wenlan's Codex skills.",
        ],
        code: {
          label: "Terminal",
          code: "codex plugin marketplace add wenlan-app/wenlan\ncodex plugin add wenlan@7xuanlu-wenlan",
        },
      },
      {
        heading: "Codex MCP-only",
        body: [
          "After completing setup, use this path when you want MCP tools without the Codex plugin skills.",
        ],
        code: {
          label: "Terminal",
          code: "~/.wenlan/bin/wenlan connect codex",
        },
      },
      {
        heading: "ChatGPT, Claude.ai, and Muse",
        body: [
          "1. Web access is experimental. In the desktop app, open Settings > Connections > Web access and turn it on. Choose the whole library or one Space when prompted.",
          "2. Use Add to Claude, Add to ChatGPT, or Other apps. For a custom connector such as Muse, use https://relay.wenlan.app/mcp in the client's MCP connection flow.",
          "3. Start authorization in the client. In Wenlan, check the pairing request and its scope. Search only lets the app search; Search and write also lets it add, edit, and delete memories and pages in the shared scope. Choose a permission and approve only a request you initiated, then finish authorization in the client.",
          "4. Search for an existing item within the shared scope to check the connection. Your device must remain online; revoke the grant or stop Web access to end it.",
        ],
        link: {
          label: "Connect in the desktop app",
          href: "/docs/desktop-app",
        },
      },
      {
        heading: "Other local clients",
        body: [
          "Cursor, Claude Desktop, Gemini CLI, VS Code, and other supported local MCP clients use wenlan connect <client>.",
          "The settings screen differs by client. The important part is that the client launches the Wenlan MCP connector installed by setup.",
        ],
      },
      {
        heading: "Muse Code",
        body: [
          "Muse Code, Meta's coding agent CLI, is in the desktop app's tool list. When muse is installed, open Settings > Connections > Add a tool and connect Muse Code with one click. Wenlan writes the entry for you and keeps the other servers in the file, then restart Muse Code.",
          "Without the desktop app, add the entry by hand. Muse Code reads MCP servers from ~/.config/muse/settings.json, under mcp_servers rather than mcpServers. mode: optional lets Muse Code start even when Wenlan is not running. Run /mcp in muse to check that wenlan is connected.",
        ],
        code: {
          label: "~/.config/muse/settings.json",
          code: "{\n  \"schema_version\": 1,\n  \"mcp_servers\": {\n    \"wenlan\": {\n      \"transport\": \"stdio\",\n      \"mode\": \"optional\",\n      \"command\": \"npx\",\n      \"args\": [\"-y\", \"wenlan-mcp\", \"--agent-name\", \"muse-code\"]\n    }\n  }\n}",
        },
      },
      {
        heading: "Verify the connection",
        body: [
          "In a local client with write access, save a small non-sensitive fact and recall it in a new session. For Search only Web access, search for an existing item within the approved scope. Finding the expected item confirms that the client can reach that shared material.",
        ],
        link: {
          label: "Troubleshoot a connection",
          href: "/docs/troubleshooting",
        },
      },
    ],
    nextSlug: "agent-profiles",
  },
  {
    slug: "agent-profiles",
    group: "Reference",
    eyebrow: "Agents",
    title: "Wenlan Agent Profiles and Client Attribution",
    description:
      "See which AI client wrote a Wenlan memory, inspect source_agent attribution, and manage trust or enabled state.",
    metaTitle: "Wenlan Agent Profiles and source_agent | Docs",
    metaDescription:
      "Inspect Claude Code, Codex, Cursor, and local tool attribution in Wenlan with source_agent, agent profiles, trust, enabled state, and CLI commands.",
    keywords: [
      "Wenlan agent profiles",
      "wenlan agents command",
      "source_agent",
      "AI client trust",
      "MCP agent memory",
    ],
    updatedAt: "2026-07-10",
    author: DEFAULT_AUTHOR,
    readingTime: "4 min read",
    summary: [
      "Quick answer: agent profiles identify which AI client or local tool produced a memory through source_agent attribution.",
      "Use them to inspect trust and enabled state; use spaces separately to decide which work context owns the capture.",
    ],
    sections: [
      {
        heading: "Quick answer: what an agent profile identifies",
        body: [
          "An agent profile represents a writer or client that uses the local daemon: Claude Code, Codex, Cursor, Claude Desktop, Gemini CLI, or a local script.",
          "Profiles make source attribution explicit. When memory has a source_agent value, later review and diagnostics can show where it came from.",
        ],
      },
      {
        heading: "Inspect registered agents",
        body: [
          "Use the CLI when you want to see which agents Wenlan knows about or inspect one profile in detail.",
          "This is useful after connecting a new MCP client, debugging an unexpected capture source, or checking whether a client is enabled.",
        ],
        code: {
          label: "Agent commands",
          code: agentCommands,
        },
      },
      {
        heading: "Trust and enabled state",
        body: [
          "Trust is a signal for how Wenlan should treat a known writer; it is not a replacement for reviewing uncertain memory.",
          "Enabled state is an operational switch for a profile. If a client is misconfigured or writing noisy captures, inspect the profile before deleting memory.",
        ],
        link: {
          label: "Read review and trust",
          href: "/docs/review-and-trust",
        },
      },
      {
        heading: "Profiles versus spaces",
        body: [
          "Agent profiles answer who wrote this. Spaces answer which work context this belongs to.",
          "Keep both dimensions. A trusted Claude Code profile can still write into the wrong space if the workspace resolver or WENLAN_SPACE is wrong.",
        ],
        link: {
          label: "Read spaces",
          href: "/docs/spaces",
        },
      },
      {
        heading: "When to care",
        body: [
          "Most users do not need to edit profiles during normal daily work. The profile page matters when multiple MCP clients write to the same store, when a script imports memory, or when review shows an unfamiliar source.",
          "For normal setup, connect the client first, run doctor, then capture and recall one harmless fact to confirm the route.",
        ],
        link: {
          label: "Connect MCP clients",
          href: "/docs/mcp-clients",
        },
      },
    ],
    nextSlug: "troubleshooting",
  },
  {
    slug: "troubleshooting",
    group: "Reference",
    eyebrow: "Repair",
    title: "Troubleshooting",
    description:
      "Fix the common setup issues: daemon not running, MCP not connected, missing Claude commands, stale context, and support escalation.",
    metaTitle: "Wenlan Troubleshooting | Docs",
    metaDescription:
      "Troubleshoot Wenlan setup issues with the daemon, MCP connection, Claude Code plugin commands, wenlan connect, port 7878, and memory recall.",
    keywords: [
      "Wenlan troubleshooting",
      "daemon not running",
      "MCP connection issues",
      "port 7878",
      "doctor command",
    ],
    publishedAt: "2026-10-23",
    updatedAt: "2026-10-27",
    author: DEFAULT_AUTHOR,
    readingTime: "2 min read",
    summary: [
      "Start with /wenlan in Claude Code or wenlan doctor in a terminal.",
      "Most issues are one of three things: daemon not reachable, MCP server not configured, or the client needs a restart.",
    ],
    sections: [
      {
        heading: "Claude Code commands are missing",
        body: [
          "If /brief, /capture, or /handoff are missing, check that the Wenlan plugin is installed and restart Claude Code. Run /wenlan to check the connection. If it cannot connect, follow its setup prompts; a connected status means Claude Code reached Wenlan.",
        ],
        code: {
          label: "Claude Code",
          code: "/wenlan",
        },
      },
      {
        heading: "Daemon is not reachable",
        body: [
          "Run wenlan status and wenlan doctor to check the local daemon. If setup is incomplete, follow the setup guidance in the output; if port 7878 is occupied, identify the process before stopping anything. Run the checks again after the fix.",
        ],
        code: {
          label: "Terminal",
          code: "~/.wenlan/bin/wenlan status\n~/.wenlan/bin/wenlan doctor",
        },
      },
      {
        heading: "MCP client is not connected",
        body: [
          "If the daemon is healthy but the client has no Wenlan tools, inspect the client configuration with wenlan connect <client> --dry-run. Configure the intended client and restart it if required. A successful check is a small capture and recall in a new session.",
        ],
        link: {
          label: "Connect MCP clients",
          href: "/docs/mcp-clients",
        },
      },
      {
        heading: "Recall returns weak context",
        body: [
          "Try a specific query with a project, decision, person, or exact phrase, and check the active Space. Compare the result with the source you expected. If the stored material is stale or duplicated, review and correct it.",
        ],
        link: {
          label: "Review stored material",
          href: "/docs/review-and-trust",
        },
      },
      {
        heading: "When to open an issue",
        body: [
          "If the checks do not resolve the issue, collect a reproducible report and redact private data before sharing it.",
        ],
        link: {
          label: "Prepare diagnostics and an issue report",
          href: "/docs/diagnostics-and-issue-reports",
        },
      },
    ],
    nextSlug: "diagnostics-and-issue-reports",
  },
  {
    slug: "diagnostics-and-issue-reports",
    group: "Reference",
    eyebrow: "Diagnostics",
    title: "Diagnostics and Issue Reports",
    description:
      "Run the right checks before asking for help, separate daemon problems from client problems, and share only redacted output.",
    metaTitle: "Wenlan Diagnostics and Issue Reports | Docs",
    metaDescription:
      "Use /wenlan, wenlan status, wenlan doctor, MCP dry-run output, and port checks to diagnose Wenlan setup issues before opening a redacted GitHub issue.",
    keywords: [
      "Wenlan diagnostics",
      "wenlan doctor",
      "Wenlan issue report",
      "Wenlan logs",
      "MCP diagnostics",
    ],
    publishedAt: "2026-07-09",
    updatedAt: "2026-10-27",
    author: DEFAULT_AUTHOR,
    readingTime: "2 min read",
    summary: [
      "Start diagnostics with /wenlan, wenlan status, wenlan doctor, and an MCP dry-run for the client that fails.",
      "Good issue reports include environment and redacted diagnostics, not private memory contents or full ~/.wenlan archives.",
    ],
    sections: [
      {
        heading: "Run the short checklist",
        body: [
          "In Claude Code, run /wenlan for connection status. In a macOS or Linux terminal, record the runtime version, status, doctor output, and a dry run for the affected client. The example uses Codex; substitute the supported client you use. The port check identifies a listener; do not stop it until you know what it is.",
        ],
        code: {
          label: "Terminal (macOS or Linux; Codex example)",
          code: "~/.wenlan/bin/wenlan --version\n~/.wenlan/bin/wenlan status\n~/.wenlan/bin/wenlan doctor\n~/.wenlan/bin/wenlan connect codex --dry-run\nlsof -nP -iTCP:7878 -sTCP:LISTEN",
        },
      },
      {
        heading: "Read the failure layer",
        body: [
          "Record whether the daemon check fails or the daemon is healthy but the client lacks tools. This distinction helps someone reproduce the problem; follow the troubleshooting guide for safe fixes.",
        ],
        link: {
          label: "Troubleshoot setup",
          href: "/docs/troubleshooting",
        },
      },
      {
        heading: "Port 7878 conflicts",
        body: [
          "If the report involves port 7878, record which process is listening and whether it is a Wenlan daemon. Do not stop an unidentified process.",
        ],
      },
      {
        heading: "What to include in an issue",
        body: [
          "Include your Wenlan version, affected AI tool name and version, operating system, installation method, exact steps to reproduce, expected and actual result, and redacted diagnostics. Note whether the problem occurs in another AI tool.",
        ],
        link: {
          label: "Open a GitHub issue",
          href: "https://github.com/wenlan-app/wenlan/issues",
        },
      },
      {
        heading: "What to redact",
        body: [
          "Do not paste private captures, customer or organization names, repo names, API keys, tokens, full session logs, or full ~/.wenlan archives into public issues.",
          "Replace sensitive project text with placeholders while keeping the structure of the failure visible. If the report is security-sensitive, use the private advisory path instead.",
        ],
        link: {
          label: "Security reporting",
          href: "/docs/security",
        },
      },
    ],
    nextSlug: "faq",
  },
  {
    slug: "faq",
    group: "Reference",
    eyebrow: "FAQ",
    title: "FAQ",
    description:
      "Short answers to the adoption questions people ask before and after installing Wenlan.",
    metaTitle: "Wenlan FAQ | Docs",
    metaDescription:
      "Answer common Wenlan questions about product positioning, install paths, desktop app status, local data, Markdown artifacts, uninstall behavior, and verification.",
    keywords: [
      "Wenlan FAQ",
      "what is Wenlan",
      "Wenlan install path",
      "Wenlan desktop app",
      "Wenlan local data",
    ],
    updatedAt: "2026-10-23",
    author: DEFAULT_AUTHOR,
    readingTime: "4 min read",
    summary: [
      "Wenlan gives you, your team, and your agents a shared knowledge base. Keep docs up to date and sync rules and skills to the files your agents read. Turn notes and memories into source-backed pages and reuse artifacts across sessions.",
      "Use this page when you need the short answer, then follow the linked docs for setup, data, packages, troubleshooting, or project scope.",
    ],
    sections: [
      {
        heading: "Is Wenlan just memory?",
        body: [
          "Wenlan includes a local memory substrate, but that is not the product headline. The product is a source-backed LLM wiki where decisions, context, handoffs, and pages remain useful across sessions and tools.",
          "That distinction matters because Wenlan is designed around the work loop: brief, capture, recall, handoff, distill, inspect, and keep going.",
        ],
        link: {
          label: "Read project scope",
          href: "/docs/project-scope",
        },
      },
      {
        heading: "Which install path should I use?",
        body: [
      "Use the Claude Code plugin if Claude Code is your main work surface. It gives you /wenlan, /brief, /capture, /handoff, /wenlan distill, and the plugin-level workflow.",
          "Use npx -y wenlan setup when you want Wenlan from Codex, Cursor, Claude Desktop, Gemini CLI, VS Code, or another MCP client.",
        ],
        link: {
          label: "Compare package names",
          href: "/docs/packages-and-registries",
        },
      },
      {
        heading: "Do I need the desktop app?",
        body: [
          "No. The daemon, CLI, and MCP connector are the product path. The desktop app is optional and lives in the main repository's AGPL-3.0-only app/ crate.",
          "If you only want agents to use Wenlan, install the plugin or runtime setup and verify the MCP route. You do not need a GUI.",
        ],
        link: {
          label: "Read desktop status",
          href: "/docs/desktop-app",
        },
      },
      {
        heading: "Where does data live?",
        body: [
          "Wenlan keeps the daemon database in the operating system's application data directory and keeps readable artifacts under ~/.wenlan.",
          "The core loop is local-first. Optional model or API-key choices can add more language features, but they are explicit configuration decisions.",
        ],
        link: {
          label: "Read data and privacy",
          href: "/docs/data-and-privacy",
        },
      },
      {
        heading: "Is Markdown the database?",
        body: [
          "No. Wenlan uses a local database and index for retrieval, graph context, pages, and daemon state. Markdown artifacts are the human-readable projection, not the whole storage system.",
          "This gives agents fast retrieval while still giving humans files they can inspect, version, back up, and move.",
        ],
        link: {
          label: "Read about source-backed pages",
          href: "/docs/source-backed-pages",
        },
      },
      {
        heading: "Does uninstall delete memory?",
        body: [
          "No. wenlan background off stops Wenlan and removes the per-user service registration. It does not delete ~/.wenlan or the daemon data directory.",
          "That separation is intentional because local memory may be the only record of project decisions, handoffs, private preferences, and generated pages.",
        ],
        link: {
          label: "Read updates and uninstall",
          href: "/docs/updates-and-uninstall",
        },
      },
      {
        heading: "How do I know it works?",
        body: [
          "Run /wenlan in Claude Code or wenlan doctor from the terminal. Then capture one small durable fact and recall it from the client you plan to use.",
          "If daemon health passes and a capture/recall round trip works, the client is connected to the same Wenlan daemon.",
        ],
        link: {
          label: "Read troubleshooting",
          href: "/docs/troubleshooting",
        },
      },
    ],
    nextSlug: "security",
  },
  {
    slug: "security",
    group: "Project",
    eyebrow: "Security",
    title: "Security and Reporting",
    description:
      "Report Wenlan vulnerabilities privately, redact diagnostic output, and understand the local daemon security boundary.",
    metaTitle: "Wenlan Security and Vulnerability Reporting | Docs",
    metaDescription:
      "Learn how to report Wenlan security issues privately, use security.txt, avoid leaking private memory contents, and keep the local daemon on the intended boundary.",
    keywords: [
      "Wenlan security",
      "Wenlan vulnerability reporting",
      "Wenlan security policy",
      "AI memory security",
      "local memory privacy",
    ],
    publishedAt: "2026-07-09",
    updatedAt: "2026-10-27",
    author: DEFAULT_AUTHOR,
    readingTime: "4 min read",
    summary: [
      "Quick answer: use GitHub Issues for normal bugs, but report vulnerabilities through the private advisory or email path.",
      "Redact private memory contents, API keys, client names, daemon databases, and ~/.wenlan archives before sharing diagnostics.",
    ],
    sections: [
      {
        heading: "Quick answer: where to report",
        body: [
          "Normal setup bugs, docs issues, and feature requests belong in GitHub Issues with redacted diagnostic output.",
          "If you discover a vulnerability, do not open a public issue. Use the private GitHub Security Advisory path or the email address in SECURITY.md with the description, reproduction steps, affected version, and potential impact.",
        ],
        bullets: [
          "Public bugs: include client, OS, command, expected behavior, actual behavior, and redacted /wenlan, doctor, or wenlan status output.",
          "Security reports: include impact, reproduction steps, affected version or commit, and only the minimum redacted data needed to reproduce.",
          "Never attach ~/.wenlan, the daemon database, private captures, API keys, or unredacted project logs to a public issue.",
        ],
        link: {
          label: "Open a private advisory",
          href: "https://github.com/wenlan-app/wenlan/security/advisories/new",
        },
      },
      {
        heading: "Local-first boundary",
        body: [
          "Wenlan keeps its working data local by default: the daemon database, Markdown artifacts, sessions, and page revisions live on your machine.",
          "That does not make every connected workflow offline. Your AI client may send prompts to its own provider, and Wenlan can optionally use configured model or API paths for daemon-side language work.",
        ],
      },
      {
        heading: "Secrets and memory contents",
        body: [
          "Treat memory as sensitive application data. It can contain project decisions, personal preferences, private codebase details, client names, and old versions preserved in page revisions or your own Git history.",
          "If a bug involves a sensitive memory, create a minimal reproduction with fake content instead of sharing the real record.",
        ],
      },
      {
        heading: "Network exposure",
        body: [
          "The daemon binds to 127.0.0.1:7878 by default. That keeps the HTTP API local to the machine for normal use.",
          "Changing WENLAN_BIND_ADDR to a non-loopback address is an explicit security decision. Do it only for deliberate Docker, VM, or development scenarios where you understand who can reach the daemon.",
        ],
      },
      {
        heading: "Security policy",
        body: [
          "The public website publishes /.well-known/security.txt for automated discovery. The source repository's security policy commits to acknowledgment within 48 hours and a fix timeline within 7 days. The latest released version is supported; older releases are best-effort.",
          "If in doubt, choose the private advisory or email path first. A maintainer can move non-sensitive follow-up work into a public issue later.",
        ],
        link: {
          label: "Read security.txt",
          href: "/.well-known/security.txt",
        },
      },
    ],
    nextSlug: "evaluation",
  },
  {
    slug: "evaluation",
    group: "Project",
    eyebrow: "Evaluation",
    title: "Evaluation",
    description:
      "What Wenlan's published retrieval numbers mean, how they are generated, and what they do not claim.",
    metaTitle: "Wenlan Evaluation and Benchmarks | Docs",
    metaDescription:
      "Read Wenlan's benchmark methodology, current LME_Oracle and LME_S retrieval snapshot, eval scope, and how to rerun LongMemEval locally.",
    keywords: [
      "Wenlan evaluation",
      "Wenlan benchmarks",
      "LongMemEval",
      "LME_S",
      "AI memory retrieval benchmark",
    ],
    updatedAt: "2026-10-23",
    author: DEFAULT_AUTHOR,
    readingTime: "6 min read",
    summary: [
      "The public numbers are retrieval metrics, not end-to-end answer quality claims.",
      "The current CE-reranker retrieval snapshot reports LME_Oracle at 93.6% Recall@5 / 0.857 MRR / 0.883 NDCG@10 and LME_S at 87.7% Recall@5 / 0.815 MRR / 0.822 NDCG@10.",
    ],
    sections: [
      {
        heading: "Current snapshot",
        body: [
          "Wenlan publishes a compact retrieval snapshot for the shipped hybrid retrieval path. The snapshot uses BGE-Base-EN-v1.5-Q embeddings, FTS5, Reciprocal Rank Fusion, and the local BGE reranker when enabled.",
          "The numbers below should be read as retrieval-only metrics over the stated fixtures. LME_S is the deep LongMemEval substrate; the current representative snapshot uses the stratified N=90 fixture, with 84 gradeable retrieval rows.",
        ],
        code: {
          label: "README snapshot",
          code: evalSnapshot,
        },
      },
      {
        heading: "What full replay, retrieval, and tokens mean",
        body: [
          "Full replay supplies all conversation text as background for a question. Retrieval searches saved material and returns matching passages. It is a step before answer generation, not the AI answer itself. Document retrieval applies the same idea to files and pages; the historical token comparison below used conversation memory.",
          "A token is a small unit of text processed by a model: a word, part of a word, or punctuation. The retrieval harness counts text with cl100k_base. Context-token counts measure supplied background, excluding the generated answer, other instructions, and the costs of indexing or retrieval. They are not a total bill or an answer-quality score.",
        ],
      },
      {
        heading: "Earlier LoCoMo context-size comparison",
        body: [
          "The README at commit 43d905dceb92b7f6f454443c1097f090c3b61170 reported 4,505 context tokens per query for full replay and 168 for retrieval on LoCoMo. This is a historical published result, separate from the 500-question LME_Oracle retrieval score above.",
          "The original raw token-run artifact and exact run settings were not recovered for this website update, and the test was not rerun. The README preserves the attribution, but does not establish current performance, a CE-reranked 500-question protocol, or a general cost-saving guarantee.",
        ],
        link: {
          label: "Read the historical README result",
          href: "https://github.com/7xuanlu/wenlan/blob/43d905dceb92b7f6f454443c1097f090c3b61170/README.md#evaluation",
        },
      },
      {
        heading: "What is measured",
        body: [
          "Recall@5 is the fraction of labeled relevant documents found among the first five results, averaged across questions. The 93.6% LME_Oracle result is this retrieval score, not the percentage of correct AI answers. MRR and NDCG@10 describe how well the results are ranked.",
          "This is useful because Wenlan's job is to bring the right memories, pages, decisions, and graph context into the next agent session. It does not prove that a downstream model will always answer correctly.",
        ],
      },
      {
        heading: "What is not measured",
        body: [
          "The published table is not a full product-quality score, a guarantee of answer quality, or a latency benchmark. It is also not a cross-product claim unless the comparison page explicitly states the protocol.",
          "Single-run snapshots are useful for development direction. Public claims that compare improvements should be regenerated under the current schema and, for headline claims, backed by repeated runs or documented methodology.",
        ],
      },
      {
        heading: "Where the harness lives",
        body: [
          "The eval harness lives in crates/wenlan-core/src/eval. The workflow docs live in docs/eval in the Wenlan repository.",
          "Slow GPU or API-backed evals are manual. Normal CI avoids running heavy model benchmarks because hosted runners do not provide the right hardware, secrets, or cost profile.",
        ],
        bullets: [
          "LongMemEval retrieval runs use Recall@5, MRR, and NDCG@10 headline fields. The LME_S row comes from docs/eval/results/lme_s_90_bge_base_pool20.summary.json in the Wenlan repo.",
          "The README updater reads a local metrics JSON and writes the tracked README snapshot.",
          "Raw local baseline artifacts stay outside git; the repository keeps the methodology and curated snapshot.",
        ],
      },
      {
        heading: "How to rerun",
        body: [
          "Clone the repository, follow the eval docs, and run the appropriate ignored eval harness command for the benchmark you want to reproduce. Expect slow runs when local models or judges are involved.",
          "When comparing two retrieval modes, regenerate both sides under the same schema and fixture revision. Cross-schema comparisons are treated as invalid by the repository's eval discipline.",
        ],
        link: {
          label: "Open eval docs on GitHub",
          href: "https://github.com/wenlan-app/wenlan/tree/main/docs/eval",
        },
      },
    ],
    nextSlug: "desktop-app",
  },
  {
    slug: "desktop-app",
    group: "Project",
    eyebrow: "Desktop",
    title: "Use the Wenlan Desktop App",
    description:
      "Add material, find and edit pages, inspect sources, review updates, and connect AI tools in the Wenlan desktop app.",
    metaTitle: "Use the Wenlan Desktop App | Docs",
    metaDescription:
      "Learn how to add and find material, check sources, review proposed updates, and connect AI tools in the Wenlan desktop app.",
    keywords: [
      "Wenlan desktop app",
      "Wenlan GUI",
      "Wenlan app",
      "Wenlan Tauri",
      "Wenlan desktop status",
    ],
    publishedAt: "2026-10-23",
    updatedAt: "2027-01-01",
    author: DEFAULT_AUTHOR,
    readingTime: "3 min read",
    summary: [
      "Use the desktop app to add material, find and edit pages, inspect sources, and review changes.",
      "The app is optional; connected AI tools also use the local daemon."
    ],
    sections: [
      {
        heading: "Start with the desktop app",
        aliases: ["is-the-desktop-app-required"],
        body: [
          "The desktop app is optional: wenlan open shows the same library in your browser. Install it for your platform and open your library to add material, read pages, and connect AI tools. Your library remains local; connected tools may send retrieved material to their provider.",
        ],
        link: {
          label: "Get started with Wenlan",
          href: "/docs/get-started",
        },
      },
      {
        heading: "Add material",
        body: [
          "To import existing material, open Settings > Sources. Choose a connected source, Paste or import, or a chat history import, and follow the prompts for the material you chose. You can also write a page yourself.",
          "Importing adds material; it does not guarantee a page is created immediately. In On demand mode, use /wenlan steep in Claude Code or $wenlan steep in Codex to turn saved material into pages.",
        ],
        link: {
          label: "Import and portability",
          href: "/docs/import-and-portability",
        },
      },
      {
        heading: "Find, open, and edit a page",
        body: [
          "Use Search and enter a name or phrase; results can include pages, memories, and sources. Open a page result to read it. Use the page editor to make a change. Changes save automatically; if saving fails, use the retry control.",
          "If the expected result is missing, check your search terms and the active Space.",
        ],
        link: {
          label: "Read about Spaces",
          href: "/docs/spaces",
        },
      },
      {
        heading: "Check sources",
        body: [
          "Open a page and select a citation or its Sources view to inspect the material behind it. Compare the source with the claim, especially before using an important result. A page may have uncited or unverified content.",
        ],
        link: {
          label: "Read source-backed pages",
          href: "/docs/source-backed-pages",
        },
      },
      {
        heading: "Review updates",
        aliases: ["steeping-review-and-repository-pages"],
        body: [
          "In Settings, choose Automatic or On demand steeping. When Ask me first on pages I wrote is enabled, proposed AI changes to pages you edit wait for review. Open Review changes, inspect the proposed revision, and accept it only if it reflects the source.",
        ],
        link: {
          label: "Review and trust",
          href: "/docs/review-and-trust",
        },
      },
      {
        heading: "Give a page or home an HTML view",
        body: [
          "A connected AI tool can draw an HTML view for one of your pages: a layout that shows the page's own text, its links, and the other pages in its Space. Ask the tool to read the page with read_page_look and save the view with set_page_look. The page file does not change, and the view cannot load anything from the internet. On a page with a view, the pencil in the top bar shows the text for editing.",
          "Home can have one too: ask the tool to do the same for @home. Home's view belongs to the theme in use. It is saved as home.html in that theme's folder, so choosing another theme changes home with it. Settings > Appearance shows this theme's home under the theme cards, where you can remove the view (with Undo) or copy a request for your AI tool.",
        ],
      },
      {
        heading: "Connect an AI tool",
        aliases: ["web-access-for-chatgpt-claude-ai-and-muse"],
        body: [
          "In Settings > Connections, use Add a tool for a supported local AI client. To connect a web client, turn on experimental Web access, choose what to share, and approve only a pairing you started. Search and write permits the client to add, edit, and delete memories and pages in that scope; Search only permits searching. Your computer must be online to serve web requests.",
        ],
        link: {
          label: "Connect AI clients",
          href: "/docs/mcp-clients",
        },
      },
      {
        heading: "Local library and architecture",
        aliases: ["data-model"],
        body: [
          "The desktop app uses Wenlan's local daemon and library. Read the architecture guide for storage, search, and API details.",
        ],
        link: {
          label: "Read the architecture guide",
          href: "/docs/architecture",
        },
      },
      {
        heading: "App source and license",
        aliases: ["license-boundary", "what-the-main-repo-owns", "where-the-desktop-app-lives"],
        body: [
          "The desktop app and backend live in the Wenlan repository. The app source has its own license terms; check them before reusing its code.",
        ],
        link: {
          label: "Read the app license",
          href: "https://github.com/wenlan-app/wenlan/blob/v0.24.10/app/Cargo.toml",
        },
      },
    ],
    nextSlug: "changelog",
  },
  {
    slug: "changelog",
    group: "Project",
    eyebrow: "Releases",
    title: "Wenlan Changelog and Releases",
    description:
      "See the current Wenlan release, shipped changes, recent milestones, and how to distinguish tagged releases from unreleased main work.",
    metaTitle: "Wenlan Changelog and Current Release | Docs",
    metaDescription:
      "Check Wenlan's current stable version, shipped changes, release dates, recent milestones, and the canonical GitHub changelog.",
    keywords: [
      "Wenlan changelog",
      "Wenlan releases",
      "Wenlan version 0.24.10",
      "wenlan-mcp release notes",
    ],
    publishedAt: "2026-10-23",
    updatedAt: "2027-01-01",
    author: DEFAULT_AUTHOR,
    readingTime: "5 min read",
    summary: [
      "Find the latest stable release and its downloads on GitHub Releases. The highlights below cover the current release and earlier milestones.",
      "The unified release publishes native runtime archives plus macOS Apple Silicon, Windows x64, and Linux x64 desktop builds and updater artifacts.",
    ],
    sections: [
      {
        heading: "Current stable release",
        body: [
          "Wenlan v0.24.10 was released on 2027-01-01. Check GitHub Releases for the latest stable version and downloads.",
        ],
        bullets: [
          "A yes to a rule change no longer vanishes without a word. If your rules or AI tools changed since it was suggested, the change keeps waiting and its row says why. A suggestion that came from one of your pages can still leave the list.",
          "An AI tool you removed no longer blocks a skill change saved by another AI tool. It goes to the tools that are there, and the reply names the one left out. An edit you make by hand in one tool's folder can still wait.",
          "A reply says what actually changed. wenlan handoff no longer says \"saved\" when every change was refused, and your AI tool is told which details were not saved.",
          "Forgetting a chat or file while Wenlan is still taking it in holds more often. Some of the ways it could come back are closed; others are still open.",
          "Your library comes back by itself after signing in again, also when the internet dropped or Wenlan restarted. Steps only you can do, such as allowing the repository, still wait for you.",
          "An edited memory is saved when you close its tab.",
          "Opening an older change in a page's history shows what was added and removed.",
        ],
        link: {
          label: "What you may notice after updating",
          href: "/docs/upgrade-notes#changes-in-v0-24-10",
        },
      },
      {
        heading: "v0.24.9 highlights",
        body: [
          "v0.24.9, dated 2026-12-31, brings back the last words you typed in a page, and keeps what you forget forgotten when its source is read again.",
        ],
        bullets: [
          "Your last words come back. If you close a tab while an AI tool is changing the page, reopen the page in the same browser to get back what wasn't saved yet. The cursor usually stays where you left it.",
          "What you forget stays forgotten. Background AI no longer brings back a memory you asked Wenlan to forget, also when its note, file or chat is read again. If you rename or move a note, its text can still come in as new.",
          "A new page is ready while you write. Once it has a name and some text, your AI tools can find it without you leaving the page.",
          "About you is in Settings too, and Claude Code and Codex can get your facts as a chat starts. When an older memory disagrees about you, they're told to go by this page.",
          "Chinese words are easier to find, and on a long page Wenlan shows the AI tool the passage around the words it found.",
          "When you turn down a change to a sentence, the next AI tool that reads the page sees the sentence and the suggestion.",
          "The card of a picture, video or sound names the other pages that use it, and says when one dropped it.",
          "wenlan setup is shorter. It tells you which AI tools it connected and what each got from the others, and running it again puts back a missing Wenlan connection in Claude Code or Codex.",
        ],
        link: {
          label: "What changed in v0.24.9",
          href: "/docs/upgrade-notes#changes-in-v0-24-9",
        },
      },
      {
        heading: "v0.24.8 highlights",
        body: [
          "v0.24.8, dated 2026-12-29, puts Spaces, folders and pages in one sidebar, and gives your AI tools one short page about you.",
        ],
        bullets: [
          "Spaces, folders and pages are in one sidebar. Recent holds your last three pages, and you can drag rows into your own order.",
          "About you: one short page of facts about you that your connected AI tools start with, so you say them once. The AI tools you connect receive it, web apps only with Search and write on your whole library. It is never shared with a team, synced to your other computers, or put in a search or export.",
          "When an AI tool changes something in Wenlan, its chat can show one short card with what changed and Undo. A terminal shows no card; the AI tool says there what changed.",
          "Rule changes, skills and memories that wait for your yes can be answered in your AI tool's own question box, and fewer of them ask.",
          "AI tools say where an answer comes from, for example \"(saved from Claude Code)\".",
          "Your last words in a page are kept when you close the tab, and changes to different paragraphs both stay. In v0.24.8 the last words could still be lost when an AI tool changed the page you were typing in. v0.24.9 fixes that.",
          "A project usually gets its own Space the first time project work is saved from your git repository.",
          "Setup ends with Wenlan running, and reinstalling no longer doubles your rules.",
          "Sync keeps going when your computer is warm or short of memory.",
          "Very long pages no longer slow every search.",
        ],
        link: {
          label: "What changed in v0.24.8",
          href: "/docs/upgrade-notes#changes-in-v0-24-8",
        },
      },
      {
        heading: "v0.24.7 highlights",
        body: [
          "v0.24.7, dated 2026-12-28, stops updates from rewriting your pages, and lets shared rules carry on after you change one by hand.",
        ],
        bullets: [
          "An update no longer rewrites a page that draws on your memories. When a source changes, Claude adds a short passage or corrects a sentence a source contradicts, and Wenlan keeps the rest.",
          "Adding a memory to a page no longer cuts its links to sources in your other Spaces. Links that are already lost don't come back by themselves.",
          "Shared rules no longer get stuck after you reword or delete a rule you added by hand.",
          "An AI tool asks you before it gives a rule you kept to some tools to all of them, and the question says who would get it.",
          "Claude Code asks about your small hand edits in its question box again.",
          "An AI tool connected from another computer sees only names, not full folder paths, for the files and code a page relies on.",
          "Clicking a page on Wenlan's card in an AI app on the same computer opens it in your browser.",
        ],
        link: {
          label: "What changed in v0.24.7",
          href: "/docs/upgrade-notes#changes-in-v0-24-7",
        },
      },
      {
        heading: "v0.24.6 highlights",
        body: [
          "v0.24.6, dated 2026-12-28, starts every rule question on the answer that changes nothing, and shows videos, pictures and sounds on pages.",
        ],
        bullets: [
          "Enter alone approves no rule change. In v0.24.5, Claude Code could hide part of a change, and one Enter approved it all. Now every question starts on the answer that changes nothing.",
          "A rule change that doesn't fit the question box waits in Wenlan, and your AI tool tells you where.",
          "A library that didn't open again after Wenlan stopped before its search model had loaded now opens. Nothing was lost.",
          "A tab in a rule no longer makes all your saved rules unreadable. If that happened to you, they can be read again after the update.",
          "A new memory only adds text to a page. It no longer rewrites what is there, except sentences that a new decision makes wrong. In our small tests, 2 of 13 off-topic memories still got in; Undo takes the text out. With automatic Steep on, a page could still be rewritten when its sources changed; v0.24.7 fixes this.",
          "Something you only wondered about no longer takes the place of what you had settled.",
          "A card on a page can show a video, picture or sound by its name and preview, and says when the original changed or is gone.",
          "Drop in or attach an mp3, m4a, wav, flac, ogg or aac file and play it on the page.",
          "Removing a skill leaves your own copy in its tool alone, and a removed skill can be shared again under the same name.",
        ],
        link: {
          label: "What changed in v0.24.6",
          href: "/docs/upgrade-notes#changes-in-v0-24-6",
        },
      },
      {
        heading: "v0.24.5 highlights",
        body: [
          "v0.24.5, dated 2026-12-27, corrects outdated sentences before Claude Code or Codex answers, and keeps one page per Obsidian note across two computers.",
        ],
        bullets: [
          "With automatic Steep off (where new installs start), your next Claude Code or Codex conversation after you replace a decision corrects the sentences it made wrong just before it answers your first request. Short conversations often skipped this before.",
          "A corrected sentence points to the new decision, except in a few places, such as tables. In v0.24.4 it lost its source number.",
          "If two computers sync one Wenlan library and both link the same Obsidian vault, each note no longer becomes two pages.",
          "A linked vault's note with an open Git conflict waits, and its page stays as it was, until you settle the conflict.",
          "AI tools see a question you only asked as open, not as a saved fact.",
          "When an AI tool hands Codex a task through acpx, Wenlan no longer reads the text as your decision.",
          "If you turned off reading AI tools' notes, going back to an earlier backup keeps that off.",
          "PDFs that don't bring their own Chinese font show their text instead of an empty page.",
          "If automatic Steep is on but stuck for a day, the menu bar panel says since when no page has changed, with See why.",
        ],
        link: {
          label: "What you may notice after updating",
          href: "/docs/upgrade-notes#changes-in-v0-24-5",
        },
      },
      {
        heading: "v0.24.4 highlights",
        body: [
          "v0.24.4, dated 2026-12-26, corrects pages after a changed decision, saves decisions as you make them, and makes a daily backup.",
        ],
        bullets: [
          "With automatic Steep off (where new installs start), your next Claude Code or Codex conversation after you replace a decision checks the pages written from the old one and the few closest to it in the same Space, and corrects only the sentences the new decision made wrong. Your own sentences and locked pages get a suggestion instead. With automatic Steep on and Claude writing your pages, Wenlan does this in the background; if an on-device model writes them, or a model at an address you set, a page that cites the old decision is marked outdated until you run Steep in your AI tool.",
          "With automatic Steep off, your next Claude Code or Codex conversation does that check after your request, and says in one line what changed and how to undo it. A chat with only one short question may end before this happens; a later chat then does it.",
          "Codex, and claude.ai or ChatGPT when you let them write in your whole library, save a decision you settle in the chat and tell you in one line.",
          "Your next Claude Code or Codex conversation reads the notes both tools keep on this computer, even with automatic Steep off.",
          "\"Source checked\" now means an AI read the source, not only that the words were similar.",
          "Wenlan makes a daily backup when something changed and keeps the last seven. wenlan backup lists them, and wenlan backup restore goes back.",
          "Type right in a table's cells, and format selected text from a small bar over it.",
          "Fix now works with Codex on a Mac or Linux computer that never had Claude Code, and from the terminal with wenlan fix.",
          "Running wenlan setup again keeps your saved key, model and Steep choices.",
        ],
        link: {
          label: "What you may notice after updating",
          href: "/docs/upgrade-notes#changes-in-v0-24-4",
        },
      },
      {
        heading: "v0.24.3 highlights",
        body: [
          "v0.24.3, dated 2026-12-25, shows what your AI tools changed, lets you put it back, and puts reading and writing on one page.",
        ],
        bullets: [
          "Activity lists changes first and says who made each one. What waits for you is at the top, and what your tools only read is under Action > Read.",
          "Open a change to see it word by word, put the earlier text back, or restore any older version of the page.",
          "Fix now: select text on a page of your own, say what should change, and your Claude Code rewrites only that part, with Undo beside it. The selected text, its paragraph, and your note go to Claude Code. It needs Claude Code 2.1.299 or newer, signed in on this computer. Say what should change, like \"it moved to Tuesday\": a very vague note can give an odd result, and Undo puts the text back.",
          "Read and write on one page: click anywhere and type, and the text around your cursor doesn't move.",
          "Rename or delete a folder, drag a page into one, and make the folder column wider.",
          "A team opens on its own Activity, in its own color, and shows only what happened in the team's Spaces.",
          "Search tells your AI tools the day each result last changed and which pages are waiting for an update.",
          "An AI tool you turned off is now refused when it asks Wenlan to read, not only when it saves.",
        ],
        link: {
          label: "What you may notice after updating",
          href: "/docs/upgrade-notes#changes-in-v0-24-3",
        },
      },
      {
        heading: "v0.24.2 highlights",
        body: [
          "v0.24.2, dated 2026-12-24, keeps each Space to itself, clears more on a permanent delete, and turns on the new sidebar.",
        ],
        bullets: [
          "An AI tool, a terminal, or a web AI app limited to one Space reads and changes only that Space. Recaps, topics, suggested links, and page updates never mix Spaces.",
          "Deleting a memory for good now also removes its text from the shared folder, refused captures, and the delete record. The words of a search are erased after 90 days.",
          "A new sidebar puts Search, Activity, Pages, Rules, Skills, starred pages, and your Spaces in one place. To use the old one, turn off Settings > Experiments > New sidebar and reload.",
          "The web editor saves while you type and tries again after a failed save. Between your computers the newer text wins, and text typed offline stays.",
          "Imports keep ChatGPT answers after a search, new messages in a chat you imported before, and short pasted memories.",
          "On Windows, fixes for starting again after a hard stop and for finding Claude Code and Codex installed with npm.",
        ],
        link: {
          label: "What you may notice after updating",
          href: "/docs/upgrade-notes#changes-in-v0-24-2",
        },
      },
      {
        heading: "v0.24.1 highlights",
        body: [
          "v0.24.1, dated 2026-12-23, makes search fast on a big library and fixes rules, skills, and settings on Windows.",
        ],
        bullets: [
          "Search stays fast on a big library: on a test library with 6,000 memories and 2,100 pages, it went from 9.8 seconds to 0.15.",
          "On Windows, rules, skills, and settings now reach your AI tools, and a team hosted on Windows can save its rules.",
          "A linked Obsidian note that cannot be read no longer counts as deleted, and Wenlan keeps the other copies when a large part of a vault disappears at once.",
          "The Bring in step changes nothing until you approve its preview, and Restore leaves a file alone if you changed your own rules in it.",
          "wenlan recall finds pages too, and Activity says whether you or a teammate made a change.",
        ],
      },
      {
        heading: "v0.24.0 highlights",
        body: [
          "v0.24.0, dated 2026-12-22, sorts memories by project and topic, and shows what changed, who did it, and how to undo it.",
        ],
        bullets: [
          "Memories are grouped by project. With a background model, a project with at least 20 memories sorts itself into topics.",
          "wenlan activity and the Activity screen list what changed and what your AI tools read, newest first, with where to open it and how to undo it.",
          "Answers to skill suggestions can be undone for 14 days.",
          "Changing the address of an external AI service removes the key saved for the old address, so enter it again.",
          "Only a person can join a team, not an AI tool.",
        ],
      },
      {
        heading: "v0.23.x highlights",
        body: [
          "The v0.23.x line, from 2026-12-08 to 2026-12-16, lets rules and skills look after themselves.",
        ],
        bullets: [
          "A plain line added to a rules file, or a new skill that is one text file, goes to your other tools by itself, and you can undo it.",
          "Questions that need you appear inside your AI tool.",
          "Plugins, Skills, and Connectors each have a tab that shows which tools have what.",
          "A memory is held only when two AI tools disagree about the same thing.",
        ],
        link: {
          label: "Keep rules and skills in sync",
          href: "/docs/rules-and-skills",
        },
      },
      {
        heading: "v0.21.x and v0.22.x highlights",
        body: [
          "v0.21.0 was released on 2026-11-07 and v0.22.0 on 2026-11-16.",
        ],
        bullets: [
          "Wenlan runs in the browser as well as in the desktop app, for you and for team members.",
          "You can start, invite to, join, and leave a team from the terminal.",
          "Linux x64 has a desktop app, as an AppImage and a .deb.",
          "You can find and install skills from skills.sh, and bring in skills already on your computer.",
        ],
        link: {
          label: "Share Wenlan with a team",
          href: "/docs/teams",
        },
      },
      {
        heading: "v0.20.2 highlights",
        body: [
          "v0.20.2 was released on 2026-10-27.",
        ],
        bullets: [
          "After an import, the app offers to write the first pages with the AI tool you choose, eight at a time, and the CLI prints the same next step. On demand, your AI tool also organizes the sources of the new pages it writes.",
          "The Kimi desktop app connects with Wenlan, and the Connections page lists connected tools first.",
          "Citation and link preview cards show the type, the name, a short excerpt, and Open.",
        ],
      },
      {
        heading: "v0.20.1 highlights",
        body: [
          "v0.20.1, dated 2026-10-25, lets an AI tool suggest changes to your Obsidian notes, written only when you accept, connects Kimi Code and six more AI tools with Wenlan's skills, and lets AI-tool search find a rare word in a large library.",
        ],
        bullets: [
          "An AI tool can suggest changes to your Obsidian notes. They are written to the vault only when you accept, one AI changes setting covers pages and notes, and the home and the menu bar show vault notes an AI wants to change.",
          "Wenlan's pages can move into an Obsidian vault.",
          "Kimi Code connects with Wenlan's skills, and so do Antigravity, GitHub Copilot, VS Code, Windsurf, Kiro, and OpenCode.",
          "AI-tool search finds a rare word in a large library, and a big first vault import is searchable in minutes.",
          "Pages show images and videos. A link pasted into a page is saved as a source, with icons for X, Threads, Instagram, and RedNote, and social posts and YouTube videos show as a card, a playable video, or the site's own post.",
          "The daily repository wiki update can run on GitHub, set up from the app, and can use Cursor or GitHub Copilot. Renamed code files are followed, and a README.md in the wiki folder lists the pages in reading order.",
        ],
      },
      {
        heading: "v0.20.0 highlights",
        body: [
          "v0.20.0, dated 2026-10-23, makes steeping Automatic or On demand, renames /wenlan map to /wenlan wiki, locks pages you wrote for review, and puts a Space's code pages into its repository as a pull request.",
        ],
        bullets: [
          "Steeping is Automatic or On demand, never off. Automatic steeps in the background with the models you assign. On demand, the default for new installs, lets your AI tool steep as it saves or writes; /wenlan steep finishes the rest and also writes new pages from imported material.",
          "/wenlan map is renamed /wenlan wiki, with no alias. Wiki plans its pages from the repository and writes only the missing ones; steep keeps them current, including pages whose code changed.",
          "Lock pages I've written, a steeping setting that is on for new installs, locks the pages you write or edit so AI changes to them wait for your review, while pages AI wrote keep updating.",
          "A GitHub button on a Space puts its code pages into the repository as a pull request, from the button or a daily run, and that pull request also fixes the repository's own docs where they no longer match the code.",
          "Pages draw Mermaid diagrams. Wiki adds them where a picture helps, steep keeps them, and Wenlan checks each diagram when an AI tool writes the page.",
          "When an AI tool writes a page with numbered [n] citations, Wenlan checks that each cited source supports the sentence before saving it.",
          "A Logseq graph can be a source and is followed for changes. A folder or vault can be imported once or kept in sync, and a chat export keeps a last message nobody answered.",
        ],
        link: {
          label: "See the latest release",
          href: "https://github.com/wenlan-app/wenlan/releases/latest",
        },
      },
      {
        heading: "v0.19.3 highlights",
        body: [
          "v0.19.3, dated 2026-10-21, lets a page rely on lines of code and on other pages, and tells you when what it relies on changes.",
        ],
        bullets: [
          "A page can rely on lines of code. When an AI writes a page from code, it says which lines it relied on; Wenlan remembers them and marks the page when those lines change. Edits that only move the lines or change whitespace do not count.",
          "The app shows the code lines a page relies on, with the lines as they were and as they are now when they changed, and names the agent behind each edit in a page's basis diff. You can confirm no impact, edit the page, or stop relying on the code.",
          "/wenlan map writes repository orientation pages tied to the code lines they describe, so a later reader knows where to look and whether the page is still current. v0.20.0 renames it /wenlan wiki.",
          "A page can rely on other pages and is told when they change. Typing [[ in the editor links to a page and relies on it, and the app lists and manages a page's bases.",
          "save_source keeps documents an AI read in other apps together with their link, and Wenlan remembers which AI conversation a memory or page came from.",
          "Obsidian vaults follow changes in the background, checked about every 30 seconds, instead of needing a manual refresh.",
          "Web access can let an app you allow search and write, not only search: it can add, edit, and delete memories and pages in what you share.",
          "Wiki documents are called pages everywhere in the English app.",
        ],
      },
      {
        heading: "v0.19.2 highlights",
        body: [
          "v0.19.2, dated 2026-10-19, adds a getting-started home, one /wenlan entry for the plugins, Muse and Muse Code connections, and direct note editing by agents.",
        ],
        bullets: [
          "New users get a getting-started home: Wenlan asks how you want to start, then a checklist tracks writing a note, connecting an AI tool, bringing in sources, and letting an AI use what you saved.",
          "The Claude Code plugin has one entry, /wenlan. The slash menu shows /wenlan, /brief, /capture, /recall, and /handoff; setup, distill, pages, lint, curate, and forget run as words after /wenlan, such as /wenlan lint. In Codex the entry is $wenlan.",
          "/handoff brings the notes a session used up to date without overwriting edits made in the meantime.",
          "The desktop app connects Muse Code with one click, and the Web access card is a single switch again. Muse connects through Other apps and is named in the Allow dialog.",
          "Agents can edit notes directly when they work from the latest version. Turn on Review every change in a note's menu to send every AI change to review first.",
          "Brief keeps a history, so you can read earlier versions with wenlan brief history.",
          "Review cards say why a change needs review and who wrote each version.",
        ],
      },
      {
        heading: "v0.19.1 highlights",
        body: [
          "v0.19.1, dated 2026-10-14, is a fix release on top of v0.19.0.",
        ],
        bullets: [
          "Unconfirmed pages appear in search, and AI-written pages no longer require a configured model.",
          "Notes written about an entity appear in the Wiki Folders tree, which now shows a note count.",
          "The reader centres the open note and folds the labelled sidebar when Info needs room.",
          "The capture skill reads the receipt the daemon actually returns.",
          "New installs no longer turn ~/.wenlan into a git repository. Page history lives in Wenlan's own revisions; run git init in ~/.wenlan/pages yourself if you also want a git history of the Markdown files.",
        ],
      },
      {
        heading: "v0.19.0 highlights",
        body: [
          "v0.19.0, dated 2026-10-12, makes notes the default workspace and makes background AI explicitly optional.",
        ],
        bullets: [
          "Notes are the default workspace, organized in real folders, with direct page editing and safe autosave.",
          "Reading, sources, and settings are unified for notes-first workflows; a source library adds safe web excerpts and DOCX ingestion.",
          "Background AI is opt-in rather than assumed.",
          "Knowledge checks find problems and apply verified repairs.",
          "Web apps can be given the whole library or one Space, with one-click pairing and a short-code fallback.",
          "MCP instructions are wiki-first, with read_page, list_pages, and update_brief tools.",
          "Wenlan connect shows when a local tool has actually connected and names each client.",
        ],
      },
      {
        heading: "v0.18.4 to v0.18.5 highlights",
        body: [
          "These patches improve graph exploration and desktop update controls, add recovery for a stale background service after an update, and prevent overlapping recovery prompts.",
        ],
        bullets: [
          "Graph exploration and desktop update UX improvements shipped in v0.18.5.",
          "Background service recovery and tray stop controls shipped in v0.18.4.",
          "Idle detected entities are archived by default.",
        ],
      },
      {
        heading: "v0.18.1 to v0.18.3 highlights",
        body: [
          "These patches improve import visibility and entity housekeeping, make milestone notifications dismissible, and fix local-provider and shared Claude/Codex harness behavior.",
        ],
        bullets: [
          "Import reports real phase progress and batch status.",
          "Entity housekeeping gains an idle-archive rule; detected entities are presented as an index rather than a to-do list.",
          "Milestone notifications support explicit and automatic dismissal.",
          "Local provider presets can send an API key; upstream LLM refusals return a 502 response.",
          "Shared Claude/Codex hook and runner gaps are closed.",
          "These releases shipped through 2026-09-08.",
        ],
      },
      {
        heading: "v0.18.0 highlights",
        body: [
          "The v0.18.0 release improves the desktop home around the library you are actually viewing, removes the \"Where AI looked\" section, fits the empty-state ghost cards at the default window size, keeps startup moving when a global shortcut is occupied, and holds the window in place with a starting status until the daemon answers.",
        ],
        bullets: [
          "Each library gets one home page with an honest empty state when it has no pages yet.",
          "The home page no longer shows a \"Where AI looked\" section.",
          "Empty-state ghost cards fit at the default window size.",
          "Startup continues when another app already owns the global shortcut.",
          "The window stays still after launch and shows a starting status until the daemon answers.",
          "Stable release date: 2026-09-04.",
        ],
      },
      {
        heading: "v0.17.5 highlights",
        body: [
          "The v0.17.5 patch release keeps the v0.17.4 desktop and runtime improvements and hardens Remote Access by stopping its secret from being written to the app log.",
        ],
        bullets: [
          "Remote Access no longer writes its secret into the app log.",
          "The v0.17.4 desktop and runtime improvements remain part of the current release line: notarized macOS Apple Silicon DMG, source-opening citations, signed cloudflared updates, and the open and relay security fixes.",
          "The v0.17 line still includes verified exact-release installation, source-revision write fences, and the Atlas knowledge view.",
          "Stable release date: 2026-08-30.",
        ],
      },
      {
        heading: "v0.17.4 highlights",
        body: [
          "The v0.17.4 release notarized the macOS DMG, made document citations open their backing file, prevented cloudflared from replacing its signed binary, and closed the remaining open and relay security findings.",
        ],
        bullets: [
          "The macOS Apple Silicon DMG opens with a normal first launch.",
          "Document citations can show and open the file path behind the cited source.",
          "The app keeps the signed cloudflared binary from replacing itself during updates.",
          "Open and relay paths closed the three remaining security-audit findings, and five transitive npm packages moved past their advisories.",
        ],
      },
      {
        heading: "v0.14.x highlights",
        body: [
          "The v0.14.x releases strengthen the write and review lifecycle for source-backed pages while making model routing explicit and vendor-neutral.",
        ],
        bullets: [
          "Every Page write routes through one gate, including a draft lifecycle and wire contract.",
          "Page Map v1 adds schema, accessors, routes, and an improve pass.",
          "Per-job source pins and a resolved-routing endpoint avoid vendor privilege.",
          "Read scopes and approval-gated lint repair are enforced.",
          "v0.14.1 preserves the exact canonical page source.",
          "Stable release date: 2026-07-20.",
        ],
      },
      {
        heading: "v0.13.x highlights",
        body: [
          "The v0.13.x releases expanded diagnostics and external-LLM configuration while hardening release and maintenance behavior.",
        ],
        bullets: [
          "External-LLM API key, config hot-swap, and external status.",
          "Whole-system and deep semantic lint diagnostics.",
          "Directory sync keeps the daemon responsive.",
          "Evidence-driven lint maintenance paths are hardened.",
        ],
      },
      {
        heading: "v0.12.0 highlights",
        body: [
          "The v0.12.0 release reworks how wiki pages are synthesized and cited. Distill becomes one refresh operation with canonical PageWrite births, and synthesis is gated on citations so page claims stay traceable to sources.",
        ],
        bullets: [
          "Distill redesign: one refresh op, canonical PageWrite births, citation-gated synthesis.",
          "Per-claim verified citations for wiki pages.",
          "Loopback daemon guarded against cross-origin browser access.",
          "Server binds its port before any data-dir work.",
          "Release date: 2026-07-08.",
        ],
      },
      {
        heading: "v0.10.0 to v0.11.0 highlights",
        body: [
          "The v0.10.x and v0.11.0 releases focused on getting documents into the store and letting them talk back to it.",
        ],
        bullets: [
          "Folder and multi-format document ingest.",
          "Doc-grounded revisions: documents propose rewrites to conflicting captures.",
          "Pages skill ported to the Codex plugin.",
        ],
      },
      {
        heading: "v0.9.1 to v0.9.6 highlights",
        body: [
          "The rest of the v0.9.x line covered the public Wenlan cutover cleanup and made distilled wiki pages first-class across recall and search surfaces, with CLI-first browsing through wenlan pages and a reworked /wenlan curate revision queue.",
        ],
        bullets: [
          "Public rename cleanup completed across docs, plugin, and scripts.",
          "Distilled wiki pages surfaced across recall and search, space and tier gated.",
          "wenlan pages CLI and CLI-first /wenlan pages and /wenlan curate browsing.",
        ],
      },
      {
        heading: "v0.9.0 highlights",
        body: [
          "The v0.9.0 release is the first stable Wenlan-branded release after the public rename. It moves distribution identities to Wenlan while preserving the local-first daemon, CLI, MCP connector, and Claude Code plugin workflow.",
        ],
        bullets: [
          "Public package, binary, crate, and repository names now use Wenlan identities.",
          "The Claude Code plugin and setup path install through wenlan package names.",
          "WENLAN_RERANKER_MODE became configurable in this release; the current CLI path is wenlan models reranker <off|lite|full>.",
        ],
      },
      {
        heading: "v0.7.0 highlights",
        body: [
          "The v0.7.0 release broadened Wenlan from a macOS-first runtime into a cross-platform local daemon with explicit spaces and stronger evaluation discipline.",
        ],
        bullets: [
          "Cross-platform runtime support for macOS, Linux, and Windows.",
          "Space subcommands and doctor resolver state; the current CLI path is wenlan spaces.",
          "Plugin and server space resolver plumbing.",
          "KG-faithfulness and page-distillation faithfulness benchmarks.",
          "Structured binary judge and reproducibility foundations for evals.",
          "Release pipeline fixes for crates, npm, Homebrew, and version sync.",
        ],
      },
      {
        heading: "Earlier milestones",
        body: [
          "The v0.6.x line introduced the domain-to-space transition, curation workflows, pending revisions, and stronger daemon/client boundaries.",
          "The v0.5.x line merged the MCP server and Claude Code plugin into the monorepo, established the locked skill set, and made the public packages line up with the repo runtime.",
        ],
      },
      {
        heading: "Unreleased main work",
        body: [
          "A merged change on main does not by itself establish that it is included in a released version. Check the tagged release notes for the version you use.",
          "Some released switches remain experimental. Check the experimental flags reference and the matching release source for their status.",
        ],
      },
      {
        heading: "Where to follow releases",
        body: [
          "GitHub releases are the canonical place to inspect release artifacts. CHANGELOG.md is generated by release-please and records the release history in the source repo.",
        ],
        link: {
          label: "View full changelog",
          href: "https://github.com/wenlan-app/wenlan/blob/main/CHANGELOG.md",
        },
      },
    ],
    nextSlug: "releases-and-versioning",
  },
  {
    slug: "releases-and-versioning",
    group: "Project",
    eyebrow: "Releases",
    title: "Releases and Versioning",
    description:
      "Understand how Wenlan turns merged work into tagged releases, package versions, binaries, npm packages, and crates.",
    metaTitle: "Wenlan Releases and Versioning | Docs",
    metaDescription:
      "Learn Wenlan's release-please flow, pre-1.0 version bump rules, package publishing surfaces, and how users should distinguish released behavior from main-branch work.",
    keywords: [
      "Wenlan releases",
      "Wenlan versioning",
      "release-please Wenlan",
      "wenlan-mcp npm release",
      "Wenlan crates.io release",
    ],
    updatedAt: DOCS_UPDATED_AT,
    author: DEFAULT_AUTHOR,
    readingTime: "5 min read",
    summary: [
      "CHANGELOG.md and GitHub Releases are the user-facing record for shipped behavior.",
      "release-please prepares the release PR; tag workflows publish the local runtime packages and binaries.",
    ],
    sections: [
      {
        heading: "Release source of truth",
        body: [
          "For users, the shipped record is the GitHub release, CHANGELOG.md, and the packages installed by the Claude Code plugin or npx setup.",
          "Merged PRs can describe useful work, but they are not the same as a release until a tag and changelog entry publish that behavior.",
        ],
        link: {
          label: "Read the changelog",
          href: "/docs/changelog",
        },
      },
      {
        heading: "How a release moves",
        body: [
          "Wenlan uses release-please to maintain a release PR from merged commits. When that release PR is merged, tag-based workflows build and publish the local runtime.",
          "The release workflow ships the daemon CLI, wenlan-server, wenlan-mcp, standalone binaries, npm packages, crates, Homebrew tap updates, and the optional desktop app from the unified Wenlan repository.",
        ],
        code: {
          label: "Release flow",
          code: releaseFlow,
        },
      },
      {
        heading: "Version bump rules",
        body: [
          "Wenlan is pre-1.0, so release bump semantics are intentionally conservative. In this repo, feat commits bump the minor version before 1.0; fix commits bump patch.",
          "Squash merge titles matter because the squash commit message is what release-please reads. A PR titled feat: should only land that way when a minor release is intended.",
        ],
        code: {
          label: "Commit prefixes",
          code: releaseBumpRules,
        },
      },
      {
        heading: "What gets published",
        body: [
          "The release pipeline publishes the pieces users install: wenlan for the Claude Code plugin and setup path, wenlan-mcp for MCP clients, wenlan-types for Rust consumers, release archives, and Homebrew artifacts.",
          "Version files in the repo stay aligned so the CLI, daemon, MCP connector, npm packages, and crates all describe the same runtime generation.",
        ],
        link: {
          label: "Read package names",
          href: "/docs/packages-and-registries",
        },
      },
      {
        heading: "How users should upgrade",
        body: [
          "Users should read the changelog, rerun npx setup or their client's setup command (/wenlan in Claude Code or $wenlan in Codex), verify wenlan doctor, and restart MCP clients after package or connector changes.",
          "If a page says a feature is on main, opt-in, or experimental, do not assume it is available in your installed runtime until a release page says so.",
        ],
        link: {
          label: "Read upgrade notes",
          href: "/docs/upgrade-notes",
        },
      },
    ],
    nextSlug: "roadmap",
  },
  {
    slug: "roadmap",
    group: "Project",
    eyebrow: "Roadmap",
    title: "Check Whether a Feature Has Shipped",
    description: "Check whether a feature is in your download, still in development, or only proposed.",
    metaTitle: "Check Your Wenlan Version and Feature Status | Docs",
    metaDescription: "Use Wenlan release notes to check shipped features and GitHub issues to follow proposed work. A merged change is not necessarily in your installed version.",
    keywords: [
      "Wenlan roadmap",
      "Wenlan project status",
      "AI work memory roadmap",
      "Wenlan future releases"
    ],
    publishedAt: "2026-10-23",
    updatedAt: "2026-10-26",
    author: DEFAULT_AUTHOR,
    readingTime: "1 min read",
    summary: [
      "Use the release matching your installed version to check what is available.",
      "Issues and merged pull requests show ongoing work, not a delivery promise."
    ],
    sections: [
      {
        heading: "Is this feature in my version?",
        body: [
          "Check the version reported by the app you use, or run wenlan --version for the command-line runtime. If you have both installed, check both rather than assuming they match. Then open the release notes for that version.",
          "A commit on the main branch or an updated README may describe work that has not shipped yet."
        ],
        id: "status-model",
        aliases: [
          "released-now"
        ],
        link: {
          label: "Find your version in GitHub Releases",
          href: "https://github.com/wenlan-app/wenlan/releases"
        }
      },
      {
        heading: "What is being worked on?",
        body: [
          "Follow the linked GitHub issue or pull request for the feature you care about. Look for the problem being solved, its current status, and any release information.",
          "An open issue is a proposal or report. A merged pull request means the code has landed; check the release notes before expecting it in your app."
        ],
        id: "current-development-themes",
        aliases: [
          "how-to-judge-progress"
        ],
        link: {
          label: "Browse current issues",
          href: "https://github.com/wenlan-app/wenlan/issues"
        }
      },
      {
        heading: "Can’t find instructions for a feature?",
        body: [
          "Search the documentation for the task you want to complete. If a step is missing, report the task, your installed version, and where you got stuck. That is more useful than a general request for more documentation."
        ],
        id: "near-term-documentation-gaps",
        link: {
          label: "Browse documentation",
          href: "/docs"
        }
      }
    ],
    nextSlug: "project-scope"
  },
  {
    slug: "project-scope",
    group: "Project",
    eyebrow: "Scope",
    title: "Project Scope",
    description:
      "What Wenlan is for, what it deliberately avoids, and how to decide whether it fits your AI work.",
    metaTitle: "Wenlan Project Scope | Docs",
    metaDescription:
      "Understand what Wenlan is and is not: local-first AI work memory, not a life OS, not a workflow suite, not a memory SDK, and not for one-off chats.",
    keywords: [
      "Wenlan project scope",
      "what Wenlan is not",
      "AI work memory scope",
      "local memory tool",
      "MCP memory scope",
    ],
    updatedAt: "2026-10-23",
    author: DEFAULT_AUTHOR,
    readingTime: "5 min read",
    summary: [
      "Wenlan focuses on AI work context that spans sessions, projects, tools, and weeks.",
      "It deliberately avoids becoming a life OS, broad workflow suite, hosted memory SDK, or transcript archive.",
    ],
    sections: [
      {
        heading: "What Wenlan is for",
        body: [
          "Wenlan is for serious AI work where decisions, lessons, gotchas, project constraints, and handoffs need to survive beyond one chat.",
          "The product shape is narrow on purpose: one local daemon, shared memory across MCP clients, source-backed pages, review before trust, and readable local artifacts.",
        ],
      },
      {
        heading: "Not a life OS",
        body: [
          "Wenlan does not try to own habits, calendars, journaling, personal planning, or a full life-management system.",
          "Those domains can produce useful memories, but Wenlan's scope is the AI work artifact: what an agent needs to continue work correctly.",
        ],
      },
      {
        heading: "Not a workflow suite",
        body: [
          "Wenlan is not trying to bundle dozens of agents, research loops, and productivity workflows. It gives those workflows a source-backed place to capture, refine, inspect, and recall what matters.",
          "That tradeoff keeps the product easier to understand: capture, recall, handoff, distill, inspect, and continue.",
        ],
      },
      {
        heading: "Not a memory SDK",
        body: [
          "Wenlan exposes a local daemon and MCP connector, but it is not positioned as backend infrastructure for other apps to add cloud memory features.",
          "The intended user is someone using AI tools daily who wants local, inspectable, shared work context.",
        ],
      },
      {
        heading: "Not for one-off chats",
        body: [
          "If a conversation is disposable, Wenlan may add more ceremony than value. The product starts paying off when work crosses sessions, tools, people, or weeks.",
          "A simple test: if the next agent should know it without you explaining it again, it probably belongs in Wenlan.",
        ],
      },
    ],
    nextSlug: "build-from-source",
  },
  {
    slug: "build-from-source",
    group: "Project",
    eyebrow: "Development",
    title: "Build from Source",
    description:
      "Build the Wenlan daemon, CLI, MCP server, shared types, core crate, and plugin from the public repository.",
    metaTitle: "Build Wenlan from Source | Docs",
    metaDescription:
      "Learn how to build Wenlan from source, run the daemon locally, understand workspace crates, and run contributor verification commands.",
    keywords: [
      "build Wenlan from source",
      "Wenlan development setup",
      "wenlan-server cargo build",
      "Wenlan Rust workspace",
      "contribute to Wenlan",
    ],
    updatedAt: "2026-07-26",
    author: DEFAULT_AUTHOR,
    readingTime: "5 min read",
    summary: [
      "The main repo is a Rust workspace with wenlan-core, wenlan-server, wenlan CLI, wenlan-mcp, and wenlan-types.",
      "Use the source build path for development; most users should install through the plugin or npx setup.",
    ],
    sections: [
      {
        heading: "When to build",
        body: [
          "Build from source when you are developing Wenlan, testing a branch, debugging the daemon, or preparing a contribution.",
          "If you only want to use Wenlan, install through the Claude Code plugin or npx setup instead. The release path installs prebuilt binaries into ~/.wenlan/bin.",
        ],
      },
      {
        heading: "Workspace build",
        body: [
          "The repository is a Cargo workspace. First builds can take several minutes, especially on macOS where llama.cpp compiles with Metal support.",
          "Run the daemon directly during development. For product-path testing, build release binaries and use wenlan setup, background on, status, and doctor.",
        ],
        code: {
          label: "Source build",
          code: buildFromSourceCommands,
        },
      },
      {
        heading: "Crate boundaries",
        body: [
          "wenlan-core owns business logic and must stay free of Axum and Tauri dependencies. wenlan-server frames HTTP requests. wenlan-types stays lightweight because downstream clients consume it.",
          "wenlan-mcp bridges MCP clients to the daemon. wenlan CLI manages setup, background service state, recall, search, capture, memories, spaces, models, keys, and doctor checks.",
        ],
      },
      {
        heading: "Platform notes",
        body: [
          "Wenlan's current prebuilt runtime supports macOS Apple Silicon, Linux x86_64/aarch64 with glibc, and Windows x86_64. macOS Intel has source/dev paths but no current prebuilt runtime. The service manager differs by platform: launchd, systemd user units, or a Task Scheduler logon task.",
          "Linux builds are CPU-only by default. macOS keeps Metal acceleration for local model paths, while v0.15.0 bundles the Vulkan loader for supported Windows GPU acceleration.",
        ],
      },
      {
        heading: "Before opening a PR",
        body: [
          "Keep changes focused and evidence-backed. Add or update tests for behavior changes, run the relevant checks, and avoid unrelated refactors.",
          "Docs changes should remove ambiguity or stale public language. Eval changes should follow the repository's citation discipline instead of publishing unsupported headline claims.",
        ],
        link: {
          label: "Read CONTRIBUTING.md",
          href: "https://github.com/wenlan-app/wenlan/blob/main/.github/CONTRIBUTING.md",
        },
      },
    ],
    nextSlug: "testing-and-ci",
  },
  {
    slug: "testing-and-ci",
    group: "Project",
    eyebrow: "Quality",
    title: "Testing and CI",
    description:
      "Understand which Wenlan checks run locally, which run in GitHub Actions, and which evals stay manual.",
    metaTitle: "Wenlan Testing and CI | Docs",
    metaDescription:
      "Learn Wenlan's local test workflow, pre-commit and pre-push hooks, PR CI, coverage policy, manual eval boundaries, and verification expectations for contributors.",
    keywords: [
      "Wenlan tests",
      "Wenlan CI",
      "Wenlan contributor checks",
      "Wenlan coverage",
      "Wenlan eval tests",
    ],
    updatedAt: DOCS_UPDATED_AT,
    author: DEFAULT_AUTHOR,
    readingTime: "5 min read",
    summary: [
      "Wenlan splits checks by cost and signal: fast local checks gate development; heavy evals stay manual.",
      "PR CI must prove daemon correctness, but retrieval-quality claims need separate eval discipline.",
    ],
    sections: [
      {
        heading: "Why checks are layered",
        body: [
          "Wenlan is a local daemon, CLI, MCP server, core library, and shared type crate. A single slow mega-check would make normal contribution work worse.",
          "The repo separates correctness checks from quality measurement. Tests and clippy gate normal changes; coverage and evals inform decisions without pretending to be cheap smoke tests.",
        ],
        code: {
          label: "Check layers",
          code: testLayerMap,
        },
      },
      {
        heading: "Local verification",
        body: [
          "Use targeted crate tests while iterating, then run full formatting, clippy, and tests before opening or merging a PR.",
          "The public contributor path expects evidence. If a change affects behavior, include the smallest relevant test rather than relying on manual inspection.",
        ],
        code: {
          label: "Contributor checks",
          code: contributorVerificationCommands,
        },
      },
      {
        heading: "Git hooks",
        body: [
          "The repo includes hooks for routine local guardrails. Pre-commit handles formatting and changed-crate clippy. Pre-push runs workspace clippy plus library tests.",
          "Hooks reduce CI churn, but they do not replace the final PR checks. Treat them as early feedback.",
        ],
        code: {
          label: "Hook setup",
          code: hookSetupCommands,
        },
      },
      {
        heading: "CI and coverage",
        body: [
          "GitHub Actions runs the required PR gate: formatting, linting, and tests across the daemon workspace. Coverage runs separately as informational signal.",
          "Coverage is not a pre-push percentage gate. The project intentionally avoids local coverage gates that are slow, brittle, and not mirrored by the required CI lane.",
        ],
      },
      {
        heading: "Manual evals",
        body: [
          "LoCoMo, LongMemEval, KG faithfulness, page faithfulness, and API-backed judge runs have different cost and hardware requirements. Some run only as ignored tests or manual eval workflows.",
          "Do not cite new retrieval or quality numbers from a casual run. Public benchmark claims should follow the eval docs and state the fixture, model, run count, and limits.",
        ],
        link: {
          label: "Read evaluation",
          href: "/docs/evaluation",
        },
      },
      {
        heading: "Before asking for review",
        body: [
          "A good PR says what changed, why it matters, and how it was tested. Include the commands that prove the change instead of saying it should work.",
          "Docs-only changes still need a build. Code changes should include relevant tests or a clear explanation of why the behavior is covered elsewhere.",
        ],
        link: {
          label: "Read development conventions",
          href: "/docs/development-conventions",
        },
      },
    ],
    nextSlug: "development-conventions",
  },
  {
    slug: "development-conventions",
    group: "Project",
    eyebrow: "Development",
    title: "Development Conventions",
    description:
      "Codebase rules that keep Wenlan's daemon, CLI, MCP connector, shared types, and core logic maintainable.",
    metaTitle: "Wenlan Development Conventions | Docs",
    metaDescription:
      "Learn Wenlan contributor conventions for crate boundaries, SQL safety, async state snapshots, typed MCP wrappers, dev/prod isolation, and worktree gotchas.",
    keywords: [
      "Wenlan development conventions",
      "Wenlan crate boundaries",
      "Wenlan SQL safety",
      "Wenlan async locks",
      "Wenlan MCP wrappers",
    ],
    updatedAt: "2026-10-23",
    author: DEFAULT_AUTHOR,
    readingTime: "5 min read",
    summary: [
      "Wenlan's maintainer rules keep the local daemon simple, testable, and careful around private work context.",
      "Use these conventions when you change daemon behavior, MCP tools, storage, typed clients, or release-facing paths.",
    ],
    sections: [
      {
        heading: "Why conventions matter",
        body: [
          "Wenlan's daemon owns the local store that multiple AI clients read from and write to. A small boundary mistake can leak framework dependencies into core logic, change a public response shape, or make private data harder to inspect safely.",
          "The conventions are intentionally practical: keep business logic in the core crate, keep public wire types stable, keep state snapshots short-lived, and keep user data out of public bug reports.",
        ],
      },
      {
        heading: "Crate boundaries",
        body: [
          "wenlan-core owns storage, retrieval, graph logic, pages, evals, and other business behavior. It should not depend on Axum or Tauri. wenlan-server should frame HTTP requests and call core logic instead of becoming a second business layer.",
          "wenlan-types stays lightweight because it is shared by the daemon, MCP connector, CLI-adjacent tooling, desktop app, and downstream Rust clients. wenlan-mcp should deserialize daemon responses into typed structs so envelope drift fails loudly.",
        ],
        code: {
          label: "Boundary map",
          code: developmentBoundaryRules,
        },
        link: {
          label: "Read architecture",
          href: "/docs/architecture",
        },
      },
      {
        heading: "Data safety",
        body: [
          "Use parameterized SQL instead of interpolated query strings. Preserve Option<T> as SQL NULL so unset values stay distinguishable from empty strings.",
          "Rust strings are UTF-8, so avoid byte indexing for user content. Wrap multi-row mutations in transactions, and redact memory contents before copying diagnostics into public issues.",
        ],
        code: {
          label: "Storage rules",
          code: developmentSafetyRules,
        },
      },
      {
        heading: "Async and state",
        body: [
          "Do not hold long-lived state guards across awaits. Route handlers should clone the small pieces they need, drop the lock, and then call storage, LLM, or eval code.",
          "This matters most around LLM calls, imports, distillation, eval paths, and any request that can take longer than a normal local HTTP round trip.",
        ],
      },
      {
        heading: "Development gotchas",
        body: [
          "A source checkout can talk to the same product daemon and data directory that your installed Wenlan uses. For isolated development, run the daemon on a different port with a temporary data directory.",
          "Worktrees have their own gitignored caches and generated artifacts. After squash merges, git cherry can mislead; verify integration by commit message, PR body, or the actual diff instead.",
        ],
        code: {
          label: "Common gotchas",
          code: developmentGotchas,
        },
        link: {
          label: "Read environment variables",
          href: "/docs/environment-variables",
        },
      },
      {
        heading: "Before changing shared behavior",
        body: [
          "Add the smallest relevant test before changing daemon behavior, public wire shapes, MCP tool outputs, or retrieval semantics. Keep PRs narrow enough that reviewers can reason about them.",
          "If a change affects what users install, run, cite, or troubleshoot, update the matching docs page in the same PR.",
        ],
        link: {
          label: "Read typed clients",
          href: "/docs/typed-clients",
        },
      },
    ],
    nextSlug: "contributing",
  },
  {
    slug: "contributing",
    group: "Project",
    eyebrow: "Open source",
    title: "Contributing",
    description:
      "How to contribute useful bug reports, docs, eval cases, and code changes to Wenlan.",
    metaTitle: "Contributing to Wenlan | Docs",
    metaDescription:
      "Learn how to contribute to Wenlan: development setup, architecture boundaries, tests, linting, PR process, licensing, and useful issue reports.",
    keywords: [
      "contribute to Wenlan",
      "Wenlan open source",
      "Wenlan development setup",
      "Wenlan GitHub issues",
    ],
    updatedAt: DOCS_UPDATED_AT,
    author: DEFAULT_AUTHOR,
    readingTime: "5 min read",
    summary: [
      "Bug reports, docs, eval cases, and focused code changes are welcome in the Apache-2.0 Wenlan repo.",
      "The daemon, CLI, MCP server, core, shared types, and Claude Code plugin live in the main repo; the desktop app lives separately.",
    ],
    sections: [
      {
        heading: "What belongs in the main repo",
        body: [
          "The main Wenlan repo contains wenlan-server, wenlan-core, wenlan CLI, wenlan-mcp, wenlan-types, and the Claude Code plugin. Runtime, memory behavior, MCP tooling, docs, evals, and release infrastructure belong there.",
          "The desktop app is the AGPL-3.0-only app/ crate in the main repository. If an issue is about the local runtime, CLI, MCP server, plugin, or desktop interface, the Wenlan repository is the right place.",
        ],
      },
      {
        heading: "Useful contributions",
        body: [
          "The most useful contributions are focused and evidence-backed. A good issue includes the client, operating system, exact command, expected behavior, actual behavior, and redacted diagnostic output from /wenlan, doctor, or wenlan status.",
          "For code, keep PRs narrow. One logical change is easier to review, test, and release than a large bundle.",
        ],
        bullets: [
          "Bug fixes with a repro and the smallest relevant test.",
          "Docs that remove setup ambiguity or stale product language.",
          "Eval fixtures, methodology improvements, or clearer benchmark reporting.",
          "MCP/client setup fixes for supported clients.",
          "Platform-specific install and service-management fixes.",
        ],
      },
      {
        heading: "Development setup",
        body: [
          "Wenlan is a Rust workspace. You need Rust stable and the platform build tools for your OS. macOS builds may take several minutes on the first run while llama.cpp compiles for Metal.",
          "For local development, build the workspace and run wenlan-server directly. To test the product path, build the release binaries and use wenlan setup, background on, status, and doctor.",
        ],
        code: {
          label: "Local development",
          code: "git clone https://github.com/wenlan-app/wenlan.git\ncd wenlan\ncargo build --workspace\ncargo run -p wenlan-server",
        },
      },
      {
        heading: "Verification",
        body: [
          "Before opening a PR, run the relevant tests and lint checks. The full workspace can be expensive, so use targeted crate tests while iterating and full checks before asking for merge.",
        ],
        code: {
          label: "Core checks",
          code: "cargo fmt --check --all\ncargo clippy --workspace --all-targets -- -D warnings\ncargo test --workspace",
        },
      },
      {
        heading: "Architecture rules",
        body: [
          "Keep the core crate framework-independent, keep wenlan-types lightweight, deserialize MCP responses into typed structs, and avoid holding long-lived locks across awaits.",
          "The full convention list lives in the Development Conventions doc so this contributing page can stay focused on the contribution path.",
        ],
        link: {
          label: "Read development conventions",
          href: "/docs/development-conventions",
        },
      },
      {
        heading: "License",
        body: [
          "The main repo is Apache-2.0. By contributing, you agree that your changes are licensed under the license that applies to the files you modify.",
          "The desktop app lives under app/ in the unified Wenlan repository, and that crate is AGPL-3.0-only. Check this license boundary when contributing to the desktop app.",
        ],
        link: {
          label: "Read CONTRIBUTING.md",
          href: "https://github.com/wenlan-app/wenlan/blob/main/.github/CONTRIBUTING.md",
        },
      },
      {
        heading: "Community behavior",
        body: [
          "The repository includes a Code of Conduct. Contributions, issues, reviews, and community discussion should follow that policy as well as the technical contribution rules.",
          "Keep public threads focused, specific, and redacted. Sensitive security details belong in the private reporting path.",
        ],
        link: {
          label: "Read the Code of Conduct",
          href: "https://github.com/wenlan-app/wenlan/blob/main/.github/CODE_OF_CONDUCT.md",
        },
      },
    ],
  },
];

export function getDocPage(slug: string) {
  return docPages.find((page) => page.slug === slug);
}

export function docUrl(slug: string) {
  return `${SITE_URL}/docs/${slug}`;
}

export function formatDocDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
