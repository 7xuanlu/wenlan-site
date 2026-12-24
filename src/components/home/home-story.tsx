import { readmeVisualForLocale } from "@/lib/readme-visuals";
import { ArrowRightIcon } from "@/components/icons";
import { EvidenceImage } from "./evidence-image";
import { RealKnowledgeGraph } from "./real-knowledge-graph";
import { RetrievalStory, KnowledgeGraphStory } from "./knowledge-story-demos";
import type { Locale } from "@/i18n/locales";
import { TrackedLocalizedLink } from "@/components/tracked-link";
import { storyCopyByLocale } from "./home-story-copy";
import { WikiInteractiveDemo } from "./wiki-interactive-demo";
import { homeSectionHeadClass, homeSectionTitleClass } from "@/components/home/section-title";

export type ProductMediaSlot = "wiki" | "ai" | "updates" | "graph";

export function ProductMedia({ locale, slot }: { readonly locale: Locale; readonly slot: Exclude<ProductMediaSlot, "updates"> }) {
  if (slot === "ai") return <RetrievalStory locale={locale} />;
  if (slot === "graph") return <KnowledgeGraphStory locale={locale} />;
  return <WikiInteractiveDemo key={locale} locale={locale} />;
}

export function StoryIntro({ locale, slot, id, title, body, wide = false, showLabel = true }: {
  readonly locale: Locale;
  readonly slot: ProductMediaSlot | "cite-check";
  readonly id: string;
  readonly title: string;
  readonly body: string;
  readonly wide?: boolean;
  readonly showLabel?: boolean;
}) {
  return (
    <div data-story-intro={slot}>
      {showLabel && slot !== "cite-check" && <p className="mb-4 text-sm font-medium text-[var(--o-warm)]">
        {storyCopyByLocale[locale].steps[slot]}
      </p>}
      <div className={wide ? homeSectionHeadClass : "space-y-5"}>
        <h2 id={id} className={`max-w-xl ${homeSectionTitleClass}`}>{locale === "en" ? title : title.split(/(?<=[，。])/).filter(Boolean).map((phrase) => <span key={phrase} className="inline-block max-w-full">{phrase}</span>)}</h2>
        <p className="max-w-[38ch] text-base leading-7 text-pretty text-[var(--o-text-secondary)]">{body}</p>
      </div>
    </div>
  );
}

export function HomeComparisonLink({ locale }: { readonly locale: Locale }) {
  return (
    <TrackedLocalizedLink
      href="/learn/choose-ai-knowledge-base-tool#compare-tools"
      locale={locale}
      eventName="learn_article_click"
      placement="home-comparison"
      context="comparisons"
      className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[var(--o-warm)] underline decoration-[var(--o-border)] underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      {storyCopyByLocale[locale].comparisonLabel}<ArrowRightIcon className="size-4 shrink-0" />
    </TrackedLocalizedLink>
  );
}

export function KnowledgeUpdates({ locale }: { readonly locale: Locale }) {
  const copy = storyCopyByLocale[locale];
  const media = {
    en: {
      caption: "Illustrative workflow adapted from App material",
      open: "Enlarge the image",
      alt: "A source-file diff replaces test-only completion with desktop and mobile UI checks. The V1/V2 records show the revised completion criteria, and Steep updates an untouched AI-organized knowledge page automatically while leaving a user-edited page for review. Edited workflow illustration based on App material.",
    },
    "zh-TW": {
      caption: "依 App 素材編修的流程示意",
      open: "放大查看",
      alt: "來源文件劃掉僅以測試通過判定完成的舊要求，改為加驗桌面與手機畫面。V1／V2 顯示完成標準的變化，Steep 自動更新尚未手改的 AI 知識頁，並為使用者編輯過的頁面提出待審修訂。依 App 素材編修的流程示意。",
    },
    "zh-CN": {
      caption: "根据 App 素材编辑的流程示意",
      open: "放大查看",
      alt: "来源文件划掉仅以测试通过判定完成的旧要求，改为加验桌面与手机界面。V1／V2 显示完成标准的变化，Steep 自动更新尚未手动修改的 AI 知识页，并为用户编辑过的页面提出待审修订。根据 App 素材编辑的流程示意。",
    },
  }[locale];
  const asset = readmeVisualForLocale(locale, "updates");

  return (
    <section id="knowledge-updates" aria-labelledby="knowledge-updates-heading" className="scroll-mt-24 px-6 py-12 sm:py-20">
      <div className="mx-auto max-w-6xl min-w-0">
        <StoryIntro locale={locale} slot="updates" id="knowledge-updates-heading" title={copy.updates.title} body={copy.updates.body} wide showLabel={false} />
        <div className="home-evidence-frame mt-8 rounded-xl border border-[#e3e7ee] bg-[#fcfcfb] px-3 pt-3 pb-3 shadow-[0_8px_28px_-18px_#1a1a2e30] sm:px-6 sm:pt-5 sm:pb-5" data-native-knowledge-update>
          <EvidenceImage {...asset} alt={media.alt} caption={media.caption} locale={locale}
            lossless mobileZoomWidth={1200} detailZoomWidth={1600}
            expandLabel={media.open} showCaption={false} showExpandAction={false} />
        </div>
      </div>
    </section>
  );
}

// The first story after the hero: a real refused write, shown full width so the
// terminal text stays legible on desktop; phones read it through View full size.
export function CiteCheck({ locale }: { readonly locale: Locale }) {
  const copy = storyCopyByLocale[locale].citeCheck;

  return (
    <section id="cite-check" aria-labelledby="cite-check-heading" className="scroll-mt-24 px-6 pt-8 pb-12 sm:pt-12 sm:pb-20">
      <div className="mx-auto max-w-6xl min-w-0">
        <StoryIntro locale={locale} slot="cite-check" id="cite-check-heading" title={copy.title} body={copy.body} wide showLabel={false} />
        <div className="mt-8" data-cite-check-capture>
          <EvidenceImage src="/images/home/capabilities/cite-check.webp" width={1454} height={460} locale={locale}
            alt={copy.alt} caption={copy.caption} mobileZoomWidth={960} detailZoomWidth={1454} />
        </div>
      </div>
    </section>
  );
}

export function KnowledgeConnections({ locale }: { readonly locale: Locale }) {
  const copy = storyCopyByLocale[locale];

  return (
    <section id="knowledge-connections" aria-labelledby="knowledge-connections-heading" className="scroll-mt-24 px-6 py-12 sm:py-20">
      <div className="mx-auto max-w-6xl min-w-0">
        <StoryIntro locale={locale} slot="graph" id="knowledge-connections-heading" title={copy.graph.title} body={copy.graph.body} wide showLabel={false} />
        <div className="mt-8"><RealKnowledgeGraph locale={locale} /></div>
      </div>
    </section>
  );
}
