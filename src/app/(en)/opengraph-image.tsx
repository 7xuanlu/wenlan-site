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
        description="Tell one agent, and the others know it. Wenlan remembers your decisions, keeps docs current with sources, and syncs rules and skills to your agents."
        titleSize={44}
      />
    );
}
