import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRightIcon, NotionBrandIcon, ObsidianBrandIcon } from "@/components/icons";
import { homeSectionHeadClass, homeSectionTitleClass } from "@/components/home/section-title";
import type { Locale } from "@/i18n/locales";
import { LocalizedLink } from "@/i18n/navigation";
import { EvidenceImage } from "./evidence-image";
import { storyCopyByLocale } from "./home-story-copy";
import { HomeComparisonLink } from "./home-story";
import { ProductClip } from "./product-clip";
import { HomeReadableText } from "./readable-text";

function SectionHead({ id, title, body, locale, link }: {
  readonly id: string;
  readonly title: string;
  readonly body: string;
  readonly locale: Locale;
  readonly link?: { readonly href: string; readonly label: string };
}) {
  return (
    <div className={homeSectionHeadClass}>
      <h2 id={id} className={`max-w-xl ${homeSectionTitleClass}`}>
        {locale === "en" ? title.split(/(?<=\.) /).map((sentence, index) => (
          <span key={sentence} className="sm:block">{index > 0 ? " " : null}{sentence}</span>
        )) : title.split(/(?<=，)/u).map((phrase) => (
          <span key={phrase} className="inline-block"><HomeReadableText>{phrase}</HomeReadableText></span>
        ))}
      </h2>
      <div>
        <p className="max-w-[42ch] text-base leading-7 text-pretty text-[var(--o-text-secondary)]">{body}</p>
        {link && (
          <LocalizedLink href={link.href} locale={locale} className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[var(--o-warm)] underline decoration-[var(--o-border)] underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4">
            {link.label}<ArrowRightIcon className="size-4 shrink-0" />
          </LocalizedLink>
        )}
      </div>
    </div>
  );
}

function Points({ points }: { readonly points: readonly { readonly title: string; readonly body: string }[] }) {
  return (
    <div className={`mt-8 grid gap-8 ${points.length === 3 ? "md:grid-cols-3 md:gap-10" : "md:grid-cols-2 md:gap-16"}`}>
      {points.map((point) => (
        <div key={point.title} className="min-w-0">
          <h3 className="text-base font-medium">{point.title}</h3>
          <p className="mt-2 max-w-[52ch] text-base leading-7 text-pretty text-[var(--o-text-secondary)]">{point.body}</p>
        </div>
      ))}
    </div>
  );
}

// The README's picture, so both tell the same story. Phones get its two terminals
// and the cited line stacked, because the full picture is unreadable at that width.
export function HeroPicture({ locale }: { readonly locale: Locale }) {
  const copy = storyCopyByLocale[locale].sharedBrain;
  const wide = `/images/home/shared-brain/${locale}.webp`;
  const narrow = `/images/home/shared-brain/${locale}-narrow.webp`;

  return (
    <div id="shared-brain" className="mx-auto mt-10 max-w-5xl scroll-mt-24 sm:mt-12">
      <EvidenceImage src={wide} width={2240} height={1800} locale={locale} alt={copy.alt} caption={copy.caption}
        showCaption={false} showExpandAction={false} mobileZoomWidth={1120} detailZoomWidth={1680}
        preview={<>
          <Image src={narrow} width={1160} height={1800} alt={copy.narrowAlt} loading="eager" sizes="calc(100vw - 32px)" className="block h-auto w-full rounded-xl sm:hidden" />
          <Image src={wide} width={2240} height={1800} alt={copy.alt} loading="eager" sizes="(max-width: 1071px) calc(100vw - 48px), 1024px" className="hidden h-auto w-full rounded-xl sm:block" />
        </>} />
      <p className="mt-3 text-left text-xs leading-relaxed text-[var(--o-text-secondary)]">{copy.caption}</p>
    </div>
  );
}

// Real captures on sample data. Phones get the app's own narrow
// layout, so the shared-rule line stays readable without zooming.
export function RulesSync({ locale }: { readonly locale: Locale }) {
  const copy = storyCopyByLocale[locale].rulesSync;
  const wide = `/images/home/rules/${locale}-rules.webp`;
  const narrow = `/images/home/rules/${locale}-rules-narrow.webp`;

  return (
    <section id="rules-and-skills" aria-labelledby="rules-and-skills-heading" className="scroll-mt-24 px-6 pt-8 pb-12 sm:pt-12 sm:pb-20">
      <div className="mx-auto max-w-6xl min-w-0">
        <SectionHead id="rules-and-skills-heading" title={copy.title} body={copy.body} locale={locale} link={{ href: "/docs/rules-and-skills", label: copy.link }} />
        <div className="mt-8 rounded-xl border border-[#e3e7ee] bg-white p-3 shadow-[0_8px_28px_-18px_#1a1a2e30] sm:p-5">
          <EvidenceImage src={wide} width={2484} height={1212} locale={locale} alt={copy.alt} caption={copy.caption}
            showCaption={false} showExpandAction={false} mobileZoomWidth={960} detailZoomWidth={1656}
            preview={<>
              <Image src={narrow} width={1206} height={1344} alt={copy.alt} loading="lazy" sizes="calc(100vw - 72px)" className="block aspect-[1206/590] h-auto w-full rounded-md object-cover object-top sm:hidden" />
              <Image src={wide} width={2484} height={1212} alt={copy.alt} loading="lazy" sizes="(max-width: 1199px) calc(100vw - 88px), 1110px" className="hidden aspect-[2484/460] h-auto w-full rounded-md object-cover object-top sm:block" />
            </>} />
        </div>
        <p className="mt-3 text-xs leading-relaxed text-[var(--o-text-secondary)]">{copy.caption}</p>
      </div>
    </section>
  );
}

// The problem in the visitor's words, before the page shows how Wenlan answers it.
export function Problem({ locale }: { readonly locale: Locale }) {
  const copy = storyCopyByLocale[locale].problem;

  return (
    <section aria-labelledby="problem-heading" className="px-6 pt-12 pb-10 text-center sm:pt-20 sm:pb-14">
      <h2 id="problem-heading" className={`mx-auto max-w-3xl ${homeSectionTitleClass}`}><HomeReadableText>{copy.title}</HomeReadableText></h2>
      <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-balance text-[var(--o-text-secondary)]"><HomeReadableText>{copy.body}</HomeReadableText></p>
      <div className="mx-auto max-w-6xl text-left sm:pt-4"><Points points={copy.points} /></div>
    </section>
  );
}

export function StaysCurrent({ locale }: { readonly locale: Locale }) {
  const copy = storyCopyByLocale[locale].staysCurrent;

  return (
    <section id="stays-current" aria-labelledby="stays-current-heading" className="scroll-mt-24 px-6 pt-8 pb-12 sm:pt-12 sm:pb-20">
      <div className="mx-auto max-w-6xl min-w-0">
        <SectionHead id="stays-current-heading" title={copy.title} body={copy.body} locale={locale} link={{ href: "/docs/source-backed-pages", label: copy.link }} />
        <div className="mt-8"><ProductClip locale={locale} name="pages-stay-current" playLabel={storyCopyByLocale[locale].playClip} label={copy.clip} /></div>
        <p className="mt-3 text-xs leading-relaxed text-[var(--o-text-secondary)]">{copy.caption}</p>
        <Points points={copy.points} />
      </div>
    </section>
  );
}

// Two real citations from one page: the first matches its source, the second doesn't.
export function CheckedSources({ locale }: { readonly locale: Locale }) {
  const copy = storyCopyByLocale[locale].checked;

  return (
    <section id="checked-sources" aria-labelledby="checked-sources-heading" className="scroll-mt-24 px-6 pt-8 pb-12 sm:pt-12 sm:pb-20">
      <div className="mx-auto max-w-6xl min-w-0">
        <SectionHead id="checked-sources-heading" title={copy.title} body={copy.body} locale={locale} />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {copy.items.map((item) => (
            <figure key={item.id} className="min-w-0">
              <div className="overflow-hidden rounded-xl border border-[#e3e7ee] bg-white shadow-[0_8px_28px_-18px_#1a1a2e30]">
                <Image src={`/images/home/citations/${locale}-${item.id}.webp`} width={1380} height={666} alt={item.alt} loading="lazy" sizes="(max-width: 767px) calc(100vw - 48px), 560px" className="block h-auto w-full" />
              </div>
              <figcaption className="mt-3 text-base font-medium">{item.title}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-2 text-xs leading-relaxed text-[var(--o-text-secondary)]">{copy.caption}</p>
      </div>
    </section>
  );
}

export function TeamSharing({ locale }: { readonly locale: Locale }) {
  const copy = storyCopyByLocale[locale].team;

  return (
    <section id="team" aria-labelledby="team-heading" className="scroll-mt-24 px-6 pt-8 pb-12 sm:pt-12 sm:pb-20">
      <div className="mx-auto max-w-6xl min-w-0">
        <SectionHead id="team-heading" title={copy.title} body={copy.body} locale={locale} link={{ href: "/docs/teams", label: copy.link }} />
        <div className="mt-8"><ProductClip locale={locale} name="share-with-team" playLabel={storyCopyByLocale[locale].playClip} label={copy.clip} /></div>
        <p className="mt-3 text-xs leading-relaxed text-[var(--o-text-secondary)]">{copy.caption}</p>
      </div>
    </section>
  );
}

export function AlreadyUse({ locale }: { readonly locale: Locale }) {
  const copy = storyCopyByLocale[locale].alreadyUse;
  const icons: Record<(typeof copy.items)[number]["id"], ReactNode> = {
    notion: <NotionBrandIcon className="size-5 shrink-0" />,
    obsidian: <ObsidianBrandIcon className="size-5 shrink-0" />,
  };

  return (
    <section id="already-use" aria-labelledby="already-use-heading" className="scroll-mt-24 px-6 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHead id="already-use-heading" title={copy.title} body={copy.body} locale={locale} />
        <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-16">
          {copy.items.map((item) => (
            <div key={item.id} className="min-w-0">
              <h3 className="flex items-center gap-2 text-base font-medium">{icons[item.id]}{item.name}</h3>
              <p className="mt-3 max-w-[48ch] text-base leading-7 text-pretty text-[var(--o-text-secondary)]">{item.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-4"><HomeComparisonLink locale={locale} /></div>
      </div>
    </section>
  );
}

export function Trust({ locale }: { readonly locale: Locale }) {
  const copy = storyCopyByLocale[locale].trust;

  return (
    <section id="your-data" aria-labelledby="your-data-heading" className="scroll-mt-24 px-6 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHead id="your-data-heading" title={copy.title} body={copy.body} locale={locale} />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {copy.items.map((item) => (
            <div key={item.title} className="home-panel min-w-0 rounded-lg border border-[var(--o-border)] bg-[var(--o-bg-alt)] p-5">
              <h3 className="text-base font-medium">{item.title}</h3>
              <p className="mt-2 text-base leading-7 text-pretty text-[var(--o-text-secondary)]">{item.body}</p>
            </div>
          ))}
        </div>
        <a href="https://github.com/wenlan-app/wenlan/blob/main/docs/PRIVACY.md" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[var(--o-warm)] underline decoration-[var(--o-border)] underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4">
          {copy.link}<ArrowRightIcon className="size-4 shrink-0" />
        </a>
      </div>
    </section>
  );
}
