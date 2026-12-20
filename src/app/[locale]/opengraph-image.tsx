import { createOgImage } from "@/lib/og-template";
import type { TranslatedLocale } from "@/i18n/locales";
import { resolveLocalizedRouteLocale } from "@/i18n/resolve-locale";
import { OgTemplate, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og-template";

// One static alt serves both zh-TW and zh-CN, so it cannot be Traditional
// Chinese. Every other OG alt on the site is English too.
export const alt = "Wenlan. One brain for you, your team, and your agents.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

const copy: Record<
  TranslatedLocale,
  { eyebrow: string; title: string; description: string }
> = {
  "zh-TW": {
    eyebrow: "Wenlan 文瀾",
    title: "你、團隊與 AI 代理共用一個大腦。",
    description: "讓文件保持最新，把規則和技能同步到 AI 代理讀取的檔案。把筆記和記憶整理成可追溯來源的頁面，在下次對話中沿用先前的成果。",
  },
  "zh-CN": {
    eyebrow: "Wenlan 文澜",
    title: "你、团队和智能体共用一个大脑。",
    description: "让文档保持最新，把规则和技能同步到智能体读取的文件。把笔记和记忆整理成可追溯来源的页面，在下次对话中沿用之前的成果。",
  },
};

type Params = { params: Promise<{ locale: string }> };

export default async function Image({ params }: Params) {
  const { locale } = await params;
  const resolvedLocale = resolveLocalizedRouteLocale(locale);
  const text = copy[resolvedLocale];

  return createOgImage(
      <OgTemplate
        eyebrow={text.eyebrow}
        title={text.title}
        description={text.description}

        titleSize={56}
        cjk={resolvedLocale === "zh-TW" ? "tc" : "sc"}      />
    );
}
