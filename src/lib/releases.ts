// Audited source/documentation snapshot and cold-cache fallback only.
// Live download UI resolves the latest complete stable release in release-server.ts.
// Updating this snapshot is NOT required for publishing future App releases.
const WENLAN_RELEASE_DOWNLOAD_BASE =
  "https://github.com/wenlan-app/wenlan/releases/download/v0.24.1";

export const WENLAN_RELEASE = {
  version: "0.24.1",
  tag: "v0.24.1",
  publishedAt: "2026-12-23T10:49:26Z",
  releaseUrl: "https://github.com/wenlan-app/wenlan/releases/tag/v0.24.1",
  setupGuideUrl:
    "https://github.com/wenlan-app/wenlan/blob/v0.24.1/docs/setup-with-ai.md#install-the-runtime",
  assets: [
    {
      id: "windows-desktop-x64",
      href: `${WENLAN_RELEASE_DOWNLOAD_BASE}/Wenlan_0.24.1_x64-setup.exe`,
      format: "EXE",
      size: "98.0 MiB",
      guideHref:
        "https://github.com/wenlan-app/wenlan/blob/v0.24.1/README.md#desktop-app",
    },
    {
      id: "windows-x64",
      href: `${WENLAN_RELEASE_DOWNLOAD_BASE}/wenlan-windows-x64.zip`,
      format: "ZIP",
      size: "127.6 MiB",
    },
    {
      id: "macos-arm64",
      href: `${WENLAN_RELEASE_DOWNLOAD_BASE}/Wenlan_0.24.1_aarch64.dmg`,
      format: "DMG",
      size: "136.3 MiB",
      guideHref:
        "https://github.com/wenlan-app/wenlan/blob/v0.24.1/README.md#desktop-app",
    },
    {
      id: "macos-runtime-arm64",
      href: `${WENLAN_RELEASE_DOWNLOAD_BASE}/wenlan-darwin-arm64.tar.gz`,
      format: "TAR.GZ",
      size: "104.0 MiB",
    },
    {
      id: "linux-x64",
      href: `${WENLAN_RELEASE_DOWNLOAD_BASE}/wenlan-linux-x64.tar.gz`,
      format: "TAR.GZ",
      size: "123.7 MiB",
    },
    {
      id: "linux-arm64",
      href: `${WENLAN_RELEASE_DOWNLOAD_BASE}/wenlan-linux-arm64.tar.gz`,
      format: "TAR.GZ",
      size: "120.8 MiB",
    },
  ],
} as const;

export type { WenlanReleaseAssetId } from "./release-asset-ids";
