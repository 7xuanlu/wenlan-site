// Audited source/documentation snapshot and cold-cache fallback only.
// Live download UI resolves the latest complete stable release in release-server.ts.
// Updating this snapshot is NOT required for publishing future App releases.
const WENLAN_RELEASE_DOWNLOAD_BASE =
  "https://github.com/wenlan-app/wenlan/releases/download/v0.24.5";

export const WENLAN_RELEASE = {
  version: "0.24.5",
  tag: "v0.24.5",
  publishedAt: "2026-12-27T16:09:51Z",
  releaseUrl: "https://github.com/wenlan-app/wenlan/releases/tag/v0.24.5",
  setupGuideUrl:
    "https://github.com/wenlan-app/wenlan/blob/v0.24.5/docs/setup-with-ai.md#install-the-runtime",
  assets: [
    {
      id: "windows-desktop-x64",
      href: `${WENLAN_RELEASE_DOWNLOAD_BASE}/Wenlan_0.24.5_x64-setup.exe`,
      format: "EXE",
      size: "100.1 MiB",
      guideHref:
        "https://github.com/wenlan-app/wenlan/blob/v0.24.5/README.md#desktop-app",
    },
    {
      id: "windows-x64",
      href: `${WENLAN_RELEASE_DOWNLOAD_BASE}/wenlan-windows-x64.zip`,
      format: "ZIP",
      size: "129.5 MiB",
    },
    {
      id: "macos-arm64",
      href: `${WENLAN_RELEASE_DOWNLOAD_BASE}/Wenlan_0.24.5_aarch64.dmg`,
      format: "DMG",
      size: "139.5 MiB",
      guideHref:
        "https://github.com/wenlan-app/wenlan/blob/v0.24.5/README.md#desktop-app",
    },
    {
      id: "macos-runtime-arm64",
      href: `${WENLAN_RELEASE_DOWNLOAD_BASE}/wenlan-darwin-arm64.tar.gz`,
      format: "TAR.GZ",
      size: "107.1 MiB",
    },
    {
      id: "linux-x64",
      href: `${WENLAN_RELEASE_DOWNLOAD_BASE}/wenlan-linux-x64.tar.gz`,
      format: "TAR.GZ",
      size: "126.9 MiB",
    },
    {
      id: "linux-arm64",
      href: `${WENLAN_RELEASE_DOWNLOAD_BASE}/wenlan-linux-arm64.tar.gz`,
      format: "TAR.GZ",
      size: "124.0 MiB",
    },
  ],
} as const;

export type { WenlanReleaseAssetId } from "./release-asset-ids";
