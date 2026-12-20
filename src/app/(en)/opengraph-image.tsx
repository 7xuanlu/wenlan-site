import { createOgImage, OgTemplate, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og-template";

export const alt = "Wenlan. One brain for you, your team, and your agents.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return createOgImage(
      <OgTemplate
        eyebrow="Wenlan"
        title={
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div>One brain for you,</div>
            <div>your team, and your agents.</div>
          </div>
        }
        description="Keep docs up to date and sync rules and skills to the files your agents read. Turn notes and memories into source-backed pages and reuse artifacts across sessions."
        titleSize={44}
      />
    );
}
