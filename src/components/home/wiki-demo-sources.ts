import type { DemoResource } from "./wiki-demo-data";

export type DemoSourceKind = "file" | "url" | "obsidian";

// Memories may support a page, but they are not imported source documents.
export function isDemoSource(resource: DemoResource): resource is DemoResource & { kind: DemoSourceKind } {
  return resource.kind === "file" || resource.kind === "url" || resource.kind === "obsidian";
}
