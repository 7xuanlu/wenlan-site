// Audited source/documentation snapshot and cold-cache fallback only.
// Live download UI resolves the latest complete stable release in release-server.ts.
// Updating this snapshot is NOT required for publishing future App releases.
const WENLAN_RELEASE_DOWNLOAD_BASE =
  "https://github.com/wenlan-app/wenlan/releases/download/v0.24.6";

export const WENLAN_RELEASE = {
  version: "0.24.6",
  tag: "v0.24.6",
  publishedAt: "2026-12-28T15:51:31Z",
  releaseUrl: "https://github.com/wenlan-app/wenlan/releases/tag/v0.24.6",
  setupGuideUrl:
    "https://github.com/wenlan-app/wenlan/blob/v0.24.6/docs/setup-with-ai.md#install-the-runtime",
  assets: [
    {
      id: "windows-desktop-x64",
      href: `${WENLAN_RELEASE_DOWNLOAD_BASE}/Wenlan_0.24.6_x64-setup.exe`,
      format: "EXE",
      size: "100.2 MiB",
      guideHref:
        "https://github.com/wenlan-app/wenlan/blob/v0.24.6/README.md#desktop-app",
    },
    {
      id: "windows-x64",
      href: `${WENLAN_RELEASE_DOWNLOAD_BASE}/wenlan-windows-x64.zip`,
      format: "ZIP",
      size: "129.9 MiB",
    },
    {
      id: "macos-arm64",
      href: `${WENLAN_RELEASE_DOWNLOAD_BASE}/Wenlan_0.24.6_aarch64.dmg`,
      format: "DMG",
      size: "139.8 MiB",
      guideHref:
        "https://github.com/wenlan-app/wenlan/blob/v0.24.6/README.md#desktop-app",
    },
    {
      id: "macos-runtime-arm64",
      href: `${WENLAN_RELEASE_DOWNLOAD_BASE}/wenlan-darwin-arm64.tar.gz`,
      format: "TAR.GZ",
      size: "107.3 MiB",
    },
    {
      id: "linux-x64",
      href: `${WENLAN_RELEASE_DOWNLOAD_BASE}/wenlan-linux-x64.tar.gz`,
      format: "TAR.GZ",
      size: "127.2 MiB",
    },
    {
      id: "linux-arm64",
      href: `${WENLAN_RELEASE_DOWNLOAD_BASE}/wenlan-linux-arm64.tar.gz`,
      format: "TAR.GZ",
      size: "124.3 MiB",
    },
  ],
} as const;

export type { WenlanReleaseAssetId } from "./release-asset-ids";
