import { DEFAULT_LOCALE, LOCALE_CONFIG, type Locale } from "@/i18n/locales";
import { rootHomeSeo } from "@/i18n/metadata";
import { canonicalUrl } from "@/i18n/routing";
import { WENLAN_RELEASE } from "@/lib/releases";
import type { WenlanRelease } from "@/lib/release-manifest";

const englishSoftwareApplicationFeatures = [
  "Hybrid retrieval on libSQL: vector + FTS5 + reciprocal-rank fusion + knowledge-graph context with a CE reranker. LME_Oracle: 93.6% Recall@5, 0.857 MRR, 0.883 NDCG@10 (500 Q). LME_S: 87.7% Recall@5, 0.815 MRR, 0.822 NDCG@10 (deep, N=90). Retrieval uses ~168 tokens per recall query versus full replay at 4,505 tokens per query.",
  "Real git versioning: readable pages, sessions, handoffs, and status artifacts commit into ~/.wenlan/.git/ so Markdown artifacts can be inspected, diffed, reverted, or branched.",
  "Pages with sources (an LLM wiki for AI work): source-backed pages keep source memory IDs. The daemon rejects pages with empty source_memory_ids (HTTP 422), and pages can grow or refresh without losing their source chain.",
  "Auditable memory: low-confidence captures, contradictions, supersession chains, and protected-memory conflicts surface for review instead of silently entering context.",
  "Composition over storage: memories are organized into pages. Sessions track workflow. An entity graph links people, projects, tools, and relations. ~30 MCP tools across one daemon, not 100+ skills bolted on.",
  "Explicit spaces: tag memories, pages, and recalls with space=work | personal | client-X. Auto-detected from current repo or workspace.",
  "Cross-platform daemon: current prebuilt runtime artifacts cover macOS Apple Silicon, Linux x86_64/aarch64 glibc, and Windows x86_64. The Windows archive bundles ONNX Runtime and the Vulkan loader for supported GPU acceleration. macOS Intel is source/dev-only until a public release workflow publishes that artifact again.",
  "Desktop app: a Tauri 2 + React 19 source-cited desktop app in github.com/wenlan-app/wenlan/tree/v0.24.10/app (AGPL-3.0-only). The current release ships a notarized macOS Apple Silicon DMG, a Windows x64 setup executable, and a Linux x64 AppImage and .deb. It talks to the same local daemon over HTTP at localhost:7878, is version-locked to the Wenlan workspace, and ships through the unified release manifest. It also provides authenticated Web access for ChatGPT, Claude.ai, and Muse through https://relay.wenlan.app/mcp. Choose the whole library or one Space in Wenlan, approve the pairing request, keep the device online to connect, and revoke access when it is no longer needed.",
  "Client surfaces: Claude Code and Codex plugins, local MCP for Cursor, Claude Desktop, VS Code, Gemini CLI, and other clients, plus Streamable HTTP MCP for ChatGPT, Claude.ai, and Muse.",
  "No cloud sync or telemetry by default. Local models and Anthropic keys are opt-in for automatic page organizing, recaps, and richer graph work.",
  "Markdown artifacts you can read: pages in ~/.wenlan/pages/, session logs and project status under ~/.wenlan/sessions/. Symlink into Obsidian.",
] as const;

export function softwareApplicationSchema(locale: Locale, release: WenlanRelease = WENLAN_RELEASE) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Wenlan",
    alternateName: [
      "Wenlan AI Work Memory",
      "Wenlan Local AI Work Memory",
      "Wenlan MCP",
    ],
    description: rootHomeSeo(locale).description,
    url: canonicalUrl(locale, "/"),
    inLanguage: LOCALE_CONFIG[locale].hreflang,
    applicationCategory: "DeveloperApplication",
    operatingSystem: ["macOS", "Linux", "Windows"],
    softwareVersion: release.version,
    softwareRequirements:
      "macOS Apple Silicon, Linux x86_64 or aarch64 (glibc), Windows x86_64; macOS Intel is source/dev-only without a current prebuilt runtime",
    installUrl: "https://github.com/wenlan-app/wenlan#quickstart",
    downloadUrl: release.releaseUrl,
    screenshot: "https://wenlan.app/og.png",
    ...(locale === DEFAULT_LOCALE
      ? { featureList: [...englishSoftwareApplicationFeatures] }
      : {}),
    license: "https://github.com/wenlan-app/wenlan/blob/main/LICENSE",
    sameAs: ["https://github.com/wenlan-app/wenlan"],
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: { "@id": "https://wenlan.app/#organization" },
    codeRepository: "https://github.com/wenlan-app/wenlan",
  };
}
