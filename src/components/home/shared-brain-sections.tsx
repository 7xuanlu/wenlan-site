import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRightIcon, NotionBrandIcon, ObsidianBrandIcon } from "@/components/icons";
import { homeSectionHeadClass, homeSectionTitleClass } from "@/components/home/section-title";
import type { Locale } from "@/i18n/locales";
import { LocalizedLink } from "@/i18n/navigation";
import { EvidenceImage } from "./evidence-image";
import { storyCopyByLocale } from "./home-story-copy";
import { HomeComparisonLink } from "./home-story";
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

// The README's picture, so both tell the same story. Phones get its two terminals
// and the cited line stacked, because the full picture is unreadable at that width.
export function SharedBrain({ locale }: { readonly locale: Locale }) {
  const copy = storyCopyByLocale[locale].sharedBrain;
  const wide = `/images/home/shared-brain/${locale}.webp`;
  const narrow = `/images/home/shared-brain/${locale}-narrow.webp`;

  return (
    <section id="shared-brain" aria-labelledby="shared-brain-heading" className="scroll-mt-24 px-6 pt-8 pb-12 sm:pt-12 sm:pb-20">
      <div className="mx-auto max-w-6xl min-w-0">
        <SectionHead id="shared-brain-heading" title={copy.title} body={copy.body} locale={locale} />
        <div className="mt-8">
          <EvidenceImage src={wide} width={2240} height={1800} locale={locale} alt={copy.alt} caption={copy.caption}
            showCaption={false} showExpandAction={false} mobileZoomWidth={1120} detailZoomWidth={1680}
            preview={<>
              <Image src={narrow} width={1160} height={1800} alt={copy.narrowAlt} loading="lazy" sizes="calc(100vw - 48px)" className="block h-auto w-full rounded-xl sm:hidden" />
              <Image src={wide} width={2240} height={1800} alt={copy.alt} loading="lazy" sizes="(max-width: 1199px) calc(100vw - 48px), 1152px" className="hidden h-auto w-full rounded-xl sm:block" />
            </>} />
        </div>
        <p className="mt-3 text-xs leading-relaxed text-[var(--o-text-secondary)]">{copy.caption}</p>
      </div>
    </section>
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
              <Image src={narrow} width={1206} height={1344} alt={copy.alt} loading="lazy" sizes="calc(100vw - 72px)" className="block h-auto w-full rounded-md sm:hidden" />
              <Image src={wide} width={2484} height={1212} alt={copy.alt} loading="lazy" sizes="(max-width: 1199px) calc(100vw - 88px), 1110px" className="hidden h-auto w-full rounded-md sm:block" />
            </>} />
        </div>
        <p className="mt-3 text-xs leading-relaxed text-[var(--o-text-secondary)]">{copy.caption}</p>
      </div>
    </section>
  );
}

export function TeamSharing({ locale }: { readonly locale: Locale }) {
  const copy = storyCopyByLocale[locale].team;

  return (
    <section id="team" aria-labelledby="team-heading" className="scroll-mt-24 px-6 pt-4 pb-8 sm:pt-8">
      <div className="mx-auto max-w-6xl py-8">
        <SectionHead id="team-heading" title={copy.title} body={copy.body} locale={locale} link={{ href: "/docs/teams", label: copy.link }} />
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
