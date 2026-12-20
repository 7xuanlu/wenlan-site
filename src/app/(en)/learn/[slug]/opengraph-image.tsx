import { createOgImage } from "@/lib/og-template";
import { articles, getArticle } from "../articles";
import { OgTemplate, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og-template";

export const alt = "Wenlan Learn article";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export const dynamicParams = false;

type Params = { params: Promise<{ slug: string }> };

export default async function Image({ params }: Params) {
  const { slug } = await params;
  const article = getArticle(slug);
  const title = article?.title ?? "Wenlan Learn";
  const description = article?.description ?? "One brain for you, your team, and your agents. An open-source LLM wiki.";
  const eyebrow = article?.eyebrow ?? "Learn";

  return createOgImage(
      <OgTemplate
        eyebrow={eyebrow}
        title={title}
        description={description}
      />
    );
}
