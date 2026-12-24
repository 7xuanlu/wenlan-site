import { resourceLinks } from "@/components/resource-navigation";
import { SiteHeader } from "@/components/site-header";
import {
  ArrowRightIcon,
  DownloadSimpleIcon,
  GitHubLogoIcon,
} from "@/components/icons";
import type { WenlanRelease } from "@/lib/release-manifest";
import { storyCopyByLocale } from "@/components/home/home-story-copy";
import { AlreadyUse, CheckedSources, HeroPicture, Problem, RulesSync, StaysCurrent, TeamSharing, Trust } from "@/components/home/shared-brain-sections";
import { BentoSection } from "@/components/home/bento";
import { StartCommand } from "@/components/home/start-command";
import { homeSectionTitleClass } from "@/components/home/section-title";
import { HomeMotion } from "@/components/home/home-motion";
import { HomeReadableText } from "@/components/home/readable-text";
import { TrackedLink, TrackedLocalizedLink } from "@/components/tracked-link";
import { getCoreContent, type HomeContent, type LinkContent } from "@/i18n/content";
import type { Locale } from "@/i18n/locales";
import { LocalizedLink, localizedHrefForLocale } from "@/i18n/navigation";
import { SITE_URL } from "@/i18n/routing";
import { SoftwareApplicationData } from "@/components/software-application-data";

export function HomePage({ locale, release }: { locale: Locale; release?: WenlanRelease }) {
  const content = getCoreContent(locale).home.content;
  const siteNavigationSchema = buildSiteNavigationSchema(locale, content.nav);
  const redesign = content.redesign;
  const cta = content.sections.openSourceCta;
  const story = storyCopyByLocale[locale];

  return (
    <main className="home-page relative min-h-screen">
      <SoftwareApplicationData locale={locale} release={release} />
      <HomeMotion />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteNavigationSchema) }}
      />
      <SiteHeader locale={locale} home />

      {/* One opening: promise, actions, then the existing interactive product. */}
      <section className="home-hero relative px-4 pb-6 sm:px-6 sm:pb-8" aria-labelledby="home-heading">
        <div className="mx-auto max-w-6xl">
          <div className="home-hero-copy mx-auto max-w-4xl min-w-0 text-center">
            {redesign.hero.eyebrow ? (
              <p className="home-hero-eyebrow mx-auto mb-5 max-w-xl text-balance text-[15px] leading-relaxed text-[var(--o-warm)]">
                {redesign.hero.eyebrow}
              </p>
            ) : null}
            <h1 id="home-heading" className={`home-hero-title animate-fade-up motion-reduce:animate-none font-sans font-medium tracking-tight break-words text-balance ${locale === "en" ? "home-hero-title--en" : "home-hero-title--cjk"}`}>
              <span className="block">{redesign.hero.headline.pre}</span>
              {locale === "en" ? " " : null}
              <span className="block text-[var(--o-warm)]">{redesign.hero.headline.emphasis}</span>
              {redesign.hero.headline.post}
            </h1>
            <p className="mt-6 text-xl font-medium text-balance text-[var(--o-text)] sm:text-2xl">{story.heroHook}</p>
            <p className="home-hero-description mx-auto max-w-4xl text-balance text-[var(--o-text-secondary)]">
              {story.heroDescription.split(/(?<=\.) |(?<=。)/u).map((sentence, index) => (
                <span key={sentence} className="sm:block">
                  {locale === "en" && index > 0 ? " " : null}
                  {locale === "en" ? sentence : <HomeReadableText>{sentence}</HomeReadableText>}
                </span>
              ))}
            </p>
          </div>
          <div className="home-hero-actions" role="group" aria-label={locale === "en" ? "Get Wenlan" : locale === "zh-TW" ? "取得文瀾" : "获取文澜"}>
            <StartCommand copy={story.start} />
            <HomeCta link={{ id: "download", href: "/download", label: story.heroPrimaryCta }} locale={locale} placement="home-hero" variant="secondary" />
          </div>
          <ul className="home-hero-trust" aria-label={locale === "en" ? "Why you can try it" : locale === "zh-TW" ? "可以放心試用" : "可以放心试用"}>
            {story.heroTrust.map((item, index) => (
              <li key={item}>{index === 1 ? (
                <TrackedLink href="https://github.com/wenlan-app/wenlan" eventName="github_outbound" placement="home-hero" locale={locale} context="home" target="_blank" rel="noopener noreferrer" className="underline decoration-[var(--o-border)] underline-offset-4 hover:decoration-current">{item}</TrackedLink>
              ) : item}</li>
            ))}
          </ul>
          <p className="mx-auto mt-3 max-w-3xl text-center text-sm leading-6 text-balance text-[var(--o-text-secondary)]">{story.worksWith}</p>
          <HeroPicture locale={locale} />
        </div>
      </section>

      <Problem locale={locale} />

      <StaysCurrent locale={locale} />

      <CheckedSources locale={locale} />

      <RulesSync locale={locale} />

      <TeamSharing locale={locale} />

      <AlreadyUse locale={locale} />

      <div id="capabilities" data-home-capabilities className="scroll-mt-24">
        <BentoSection cells={startingPoints(redesign.bento.cells)} title={story.bring.title} intro={story.bring.body} locale={locale} />
      </div>

      <Trust locale={locale} />

      {/* The download is the sole closing action; release updates live in the homepage footer. */}
      <section id="get-wenlan" aria-labelledby="download-heading" className="scroll-mt-24 px-6 pt-12 pb-12 text-center sm:pt-16 sm:pb-16">
        <h2 id="download-heading" className={homeSectionTitleClass}>
          {story.start.title}
        </h2>
        <div className="mt-6 flex w-full justify-center"><StartCommand copy={story.start} /></div>
        <ol className="mx-auto mt-8 grid max-w-6xl gap-4 text-left md:grid-cols-3">
          {story.start.steps.map((step, index) => (
            <li key={step.title} className="home-panel min-w-0 rounded-lg border border-[var(--o-border)] bg-[var(--o-bg-alt)] p-5">
              <h3 className="text-base font-medium">{index + 1}. {step.title}</h3>
              {"prompt" in step
                ? <p className="mt-3 rounded-lg border border-white/15 bg-[#1a1a2e] px-4 py-3 text-sm leading-6 text-white">{step.prompt}</p>
                : <p className="mt-2 text-base leading-7 text-pretty text-[var(--o-text-secondary)]">{step.body}</p>}
            </li>
          ))}
        </ol>
        <div className="mt-6 flex justify-center [&>a]:min-h-12">
          <HomeCta link={{ ...cta.primaryCta, label: story.start.download }} locale={locale} placement="home-footer" variant="secondary" />
        </div>
      </section>
    </main>
  );
}

// The homepage shows where people can start; the docs cover everything else Wenlan does.
const startingPointIds = ["sources", "repo-wiki"];

function startingPoints(cells: HomeContent["redesign"]["bento"]["cells"]) {
  return startingPointIds.flatMap((id) => cells.filter((cell) => cell.id === id));
}

function HomeCta({
  link,
  locale,
  placement,
  showGithubIcon = false,
  hideIcon = false,
  variant,
}: {
  link: LinkContent;
  locale: Locale;
  placement: "home-hero" | "home-footer";
  showGithubIcon?: boolean;
  hideIcon?: boolean;
  variant: "primary" | "secondary";
}) {
  const className =
    variant === "primary"
      ? "flex items-center gap-2 rounded-xl bg-[var(--o-text)] px-4 py-3 text-sm sm:px-6 font-semibold text-[var(--o-bg)] transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.98]"
      : "flex items-center gap-2 rounded-xl border border-[var(--o-border)] px-4 py-3 text-sm sm:px-6 font-medium text-[var(--o-text-secondary)] transition-all duration-150 hover:border-[var(--o-text-dim)] hover:text-[var(--o-text)]";

  const children = (
    <>
      {showGithubIcon && <GitHubLogoIcon className="size-5" />}
      {link.label}
      {!showGithubIcon && !hideIcon && (link.id === "download"
        ? <DownloadSimpleIcon className="size-4" />
        : <ArrowRightIcon className="size-4" />)}
    </>
  );

  if (isExternalHref(link.href)) {
    return (
      <TrackedLink
        href={link.href}
        eventName="github_outbound"
        placement={placement}
        locale={locale}
        context="home"
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </TrackedLink>
    );
  }

  return (
    <TrackedLocalizedLink
      href={link.href}
      eventName={link.id === "download" ? "setup_path_click" : "get_started_click"}
      placement={placement}
      locale={locale}
      context="home"
      className={className}
    >
      {children}
    </TrackedLocalizedLink>
  );
}

function buildSiteNavigationSchema(locale: Locale, nav: HomeContent["nav"]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: nav.schemaName,
    itemListElement: [...nav.links.filter(({ id }) => id !== "docs" && id !== "learn"), ...resourceLinks(locale, nav)].map((link, index) => ({
      "@type": "SiteNavigationElement",
      position: index + 1,
      name: link.label,
      url: isExternalHref(link.href)
        ? link.href
        : `${SITE_URL}${localizedHrefForLocale(locale, link.href) === "/" ? "" : localizedHrefForLocale(locale, link.href)}`,
    })),
  };
}

function isExternalHref(href: string): boolean {
  return /^https?:\/\//.test(href);
}
