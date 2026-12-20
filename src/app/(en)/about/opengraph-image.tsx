import { createOgImage, OgTemplate, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og-template";

export const alt = "About Wenlan";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return createOgImage(
      <OgTemplate
        eyebrow="About"
        title="One brain for you, your team, and your agents."
        description="Keep docs up to date and sync rules and skills to the files your agents read. Turn notes and memories into source-backed pages and reuse artifacts across sessions."

        titleSize={56}
      />
    );
}
