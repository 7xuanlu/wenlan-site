// Audited source/documentation snapshot and cold-cache fallback only.
// Live download UI resolves the latest complete stable release in release-server.ts.
// Updating this snapshot is NOT required for publishing future App releases.
const WENLAN_RELEASE_DOWNLOAD_BASE =
  "https://github.com/wenlan-app/wenlan/releases/download/v0.24.10";

export const WENLAN_RELEASE = {
  version: "0.24.10",
  tag: "v0.24.10",
  publishedAt: "2027-01-01T01:48:46Z",
  releaseUrl: "https://github.com/wenlan-app/wenlan/releases/tag/v0.24.10",
  setupGuideUrl:
    "https://github.com/wenlan-app/wenlan/blob/v0.24.10/docs/setup-with-ai.md#install-the-runtime",
  assets: [
    {
      id: "windows-desktop-x64",
      href: `${WENLAN_RELEASE_DOWNLOAD_BASE}/Wenlan_0.24.10_x64-setup.exe`,
      format: "EXE",
      size: "105.0 MiB",
      guideHref:
        "https://github.com/wenlan-app/wenlan/blob/v0.24.10/README.md#desktop-app",
    },
    {
      id: "windows-x64",
      href: `${WENLAN_RELEASE_DOWNLOAD_BASE}/wenlan-windows-x64.zip`,
      format: "ZIP",
      size: "136.8 MiB",
    },
    {
      id: "macos-arm64",
      href: `${WENLAN_RELEASE_DOWNLOAD_BASE}/Wenlan_0.24.10_aarch64.dmg`,
      format: "DMG",
      size: "146.6 MiB",
      guideHref:
        "https://github.com/wenlan-app/wenlan/blob/v0.24.10/README.md#desktop-app",
    },
    {
      id: "macos-runtime-arm64",
      href: `${WENLAN_RELEASE_DOWNLOAD_BASE}/wenlan-darwin-arm64.tar.gz`,
      format: "TAR.GZ",
      size: "113.8 MiB",
    },
    {
      id: "linux-x64",
      href: `${WENLAN_RELEASE_DOWNLOAD_BASE}/wenlan-linux-x64.tar.gz`,
      format: "TAR.GZ",
      size: "134.7 MiB",
    },
    {
      id: "linux-arm64",
      href: `${WENLAN_RELEASE_DOWNLOAD_BASE}/wenlan-linux-arm64.tar.gz`,
      format: "TAR.GZ",
      size: "131.0 MiB",
    },
  ],
} as const;

export type { WenlanReleaseAssetId } from "./release-asset-ids";
