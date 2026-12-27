import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import test from "node:test";
import { promisify } from "node:util";
import { selectedReleaseTag } from "./release-check.mjs";
import { getDocPage } from "../src/app/(en)/docs/docs.ts";

const repoRoot = resolve(import.meta.dirname, "..");
const execFileAsync = promisify(execFile);

test("relay privacy summary preserves consent, recipients and retention boundaries", () => {
  const page = getDocPage("data-and-privacy");
  const section = page.sections.find((item) => item.heading === "Authenticated Web Access (released desktop feature)");
  assert.ok(section);
  const content = [...section.body, ...section.bullets].join("\n");
  for (const text of ["https://relay.wenlan.app/mcp", "OAuth", "whole library", "one existing Space",
    "newly created Spaces stay private", "recall still records",
    "Cloudflare and Wenlan's relay administrator can read", "not end-to-end encryption",
    "must stay online", "not a physical-deletion time", "pending disconnect",
    "5 minutes", "24 hours", "15 minutes", "30 days", "90 days"]) {
    assert.ok(content.includes(text), `Missing relay disclosure: ${text}`);
  }
  assert.ok(page.sections.some((item) => item.heading === "Public website analytics"));
});

const englishRouteGroupAliases = new Map([
  ["src/app/llms-full.txt/route.ts", "src/app/(en)/llms-full.txt/route.ts"],
]);

function sourcePath(path) {
  if (englishRouteGroupAliases.has(path)) {
    return englishRouteGroupAliases.get(path);
  }
  if (path.startsWith("src/app/docs/")) {
    return path.replace("src/app/docs/", "src/app/(en)/docs/");
  }

  return path;
}

async function readRepo(path) {
  return readFile(resolve(repoRoot, sourcePath(path)), "utf8");
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function repositoryUrl(value) {
  return value.replace(/^git\+/, "").replace(/\.git$/, "");
}

function cargoVersion(cargoToml) {
  const match = cargoToml.match(/^version = "([^"]+)"/m);
  assert.ok(match, "app/Cargo.toml is missing a package version");
  return match[1];
}

function appBackendPin(pinFile) {
  const lines = pinFile
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const keyed = lines.some((line) => line.includes("="));
  if (!keyed) {
    assert.equal(lines.length, 2, "legacy backend pin must contain exactly tag and sha256");
    return {
      tag: lines[0],
      sha256: lines[1],
    };
  }

  assert.ok(
    lines.every((line) => line.includes("=")),
    "keyed backend pin cannot mix key/value and bare lines",
  );
  const entries = Object.fromEntries(
    lines.map((line) => {
      const separator = line.indexOf("=");
      return [line.slice(0, separator), line.slice(separator + 1)];
    }),
  );
  assert.equal(
    Object.keys(entries).length,
    lines.length,
    "keyed backend pin cannot contain duplicate fields",
  );
  assert.ok(entries.backend_tag, ".wenlan-backend-version is missing backend_tag");
  assert.ok(
    entries.backend_darwin_arm64_sha256,
    ".wenlan-backend-version is missing backend_darwin_arm64_sha256",
  );

  return {
    tag: entries.backend_tag,
    sha256: entries.backend_darwin_arm64_sha256,
  };
}

async function readTaggedFile(repo, tag, path) {
  const { stdout } = await execFileAsync("git", ["-C", repo, "show", `${tag}:${path}`], {
    maxBuffer: 10 * 1024 * 1024,
  });
  return stdout;
}

// The updater endpoint is read from the tagged source repo. Tags cut before the
// 7xuanlu/wenlan -> wenlan-app/wenlan transfer (through v0.18.16) still carry the old owner.
const UPDATER_ENDPOINTS = [
  "https://github.com/wenlan-app/wenlan/releases/latest/download/latest.json",
  "https://github.com/7xuanlu/wenlan/releases/latest/download/latest.json",
];

async function currentWenlanAppRelease() {
  const appRoot = process.env.WENLAN_REPO_ROOT
    ? resolve(process.env.WENLAN_REPO_ROOT)
    : resolve(repoRoot, "../wenlan");
  const versionPath = resolve(appRoot, "version.txt");
  try {
    await access(versionPath);
  } catch {
    throw new Error(
      [
        `WENLAN_REPO_ROOT does not contain a Wenlan checkout: ${appRoot}`,
        "Set WENLAN_REPO_ROOT to an explicit Wenlan checkout before validating public app facts.",
      ].join(" "),
    );
  }

  const releaseRef = selectedReleaseTag();
  assert.ok(
    releaseRef,
    "Wenlan checkout has no version tag; fetch tags before validating published app facts",
  );
  const [versionText, tauriText, cargoToml] = await Promise.all([
    readTaggedFile(appRoot, releaseRef, "version.txt"),
    readTaggedFile(appRoot, releaseRef, "app/tauri.conf.json"),
    readTaggedFile(appRoot, releaseRef, "app/Cargo.toml"),
  ]);
  const tauri = JSON.parse(tauriText);
  const version = versionText.trim();

  assert.equal(tauri.productName, "Wenlan");
  assert.equal(tauri.identifier, "com.wenlan.desktop");
  assert.equal(tauri.version, version);
  assert.equal(cargoVersion(cargoToml), version);
  assert.equal(releaseRef, `v${version}`);
  assert.ok(
    ["binaries/wenlan", "binaries/wenlan-server", "binaries/wenlan-mcp"].every((path) =>
      tauri.bundle.externalBin.includes(path),
    ),
  );
  assert.ok(
    tauri.plugins.updater.endpoints.some((endpoint) => UPDATER_ENDPOINTS.includes(endpoint)),
  );

  return {
    root: appRoot,
    releaseRef,
    version,
    tag: releaseRef,
    repository: "https://github.com/wenlan-app/wenlan",
    updaterEndpoint: tauri.plugins.updater.endpoints[0],
  };
}

test("wenlan-app backend pin parser accepts released and keyed manifests", () => {
  assert.deepEqual(
    appBackendPin(
      [
        "v0.14.0",
        "667e5cadafece24d520e098b1359e38d94adada8dbcf45913b836c925aa4c87e",
      ].join("\n"),
    ),
    {
      tag: "v0.14.0",
      sha256: "667e5cadafece24d520e098b1359e38d94adada8dbcf45913b836c925aa4c87e",
    },
  );
  assert.deepEqual(
    appBackendPin(
      [
        "backend_tag=v0.14.1",
        "backend_darwin_arm64_sha256=667e5cadafece24d520e098b1359e38d94adada8dbcf45913b836c925aa4c87e",
        "backend_windows_x64_sha256=94c0e49e69e9b2e2de13acd4518592a899918ebdae50367878dc0edc57e10e4c",
      ].join("\n"),
    ),
    {
      tag: "v0.14.1",
      sha256: "667e5cadafece24d520e098b1359e38d94adada8dbcf45913b836c925aa4c87e",
    },
  );
});

test("wenlan-app backend pin parser rejects mixed and incomplete manifests", () => {
  assert.throws(
    () =>
      appBackendPin(
        [
          "backend_tag=v0.14.1",
          "667e5cadafece24d520e098b1359e38d94adada8dbcf45913b836c925aa4c87e",
        ].join("\n"),
      ),
    /cannot mix key\/value and bare lines/,
  );
  assert.throws(
    () => appBackendPin("backend_tag=v0.14.1"),
    /missing backend_darwin_arm64_sha256/,
  );
  assert.throws(
    () =>
      appBackendPin(
        [
          "backend_tag=v0.14.1",
          "backend_tag=v0.14.1",
          "backend_darwin_arm64_sha256=667e5cadafece24d520e098b1359e38d94adada8dbcf45913b836c925aa4c87e",
        ].join("\n"),
      ),
    /duplicate fields/,
  );
  assert.throws(
    () =>
      appBackendPin(
        [
          "v0.14.0",
          "667e5cadafece24d520e098b1359e38d94adada8dbcf45913b836c925aa4c87e",
          "unexpected",
        ].join("\n"),
      ),
    /legacy backend pin must contain exactly tag and sha256/,
  );
});

test("Wenlan unified release metadata exposes the version-locked desktop app", async () => {
  const app = await currentWenlanAppRelease();
  const publishedTag = selectedReleaseTag();

  assert.equal(app.releaseRef, publishedTag);
  assert.equal(app.tag, publishedTag);
  assert.match(app.version, /^\d+\.\d+\.\d+$/);
  assert.match(app.tag, /^v\d+\.\d+\.\d+$/);
  assert.equal(app.repository, "https://github.com/wenlan-app/wenlan");
  assert.ok(UPDATER_ENDPOINTS.includes(app.updaterEndpoint), app.updaterEndpoint);
});

test("public desktop-app surfaces track the unified Wenlan source facts", async () => {
  const app = await currentWenlanAppRelease();
  const appSourceUrl = `https://github.com/wenlan-app/wenlan/tree/${app.tag}/app`;
  const appSourcePath = appSourceUrl.replace("https://", "");
  const desktopPage = getDocPage("desktop-app");
  const structuredData = await readRepo("src/app/structured-data.ts");
  const llms = await readRepo("public/llms.txt");
  const llmsFull = await readRepo("src/app/llms-full.txt/route.ts");

  for (const heading of ["Start with the desktop app", "Add material", "Find, open, and edit a page",
    "Check sources", "Review updates", "Connect an AI tool"]) {
    const section = desktopPage.sections.find((item) => item.heading === heading);
    assert.ok(section?.body.length, `Missing desktop workflow section: ${heading}`);
  }
  const licenseSection = desktopPage.sections.find((item) => item.heading === "App source and license");
  const licenseLink = licenseSection?.link?.href;
  const sourceMatch = licenseLink?.match(/^https:\/\/github\.com\/wenlan-app\/wenlan\/blob\/(v\d+\.\d+\.\d+)\/app\/Cargo\.toml$/);
  assert.ok(sourceMatch, "Desktop app license must link to a pinned source manifest");
  const pinnedCargo = await readTaggedFile(app.root, sourceMatch[1], "app/Cargo.toml");
  assert.equal(cargoVersion(pinnedCargo), sourceMatch[1].slice(1));
  assert.match(pinnedCargo, /^license = "AGPL-3\.0-only"$/m);

  assert.ok(structuredData.includes(appSourcePath));
  assert.match(structuredData, /Tauri 2 \+ React 19/);
  assert.match(structuredData, /localhost:7878/);
  assert.match(structuredData, /unified release manifest/);

  assert.match(llms, /Wenlan desktop app source/);
  assert.ok(llms.includes(appSourceUrl));
  assert.doesNotMatch(llms, /separate repository boundary/i);
  assert.ok(llmsFull.includes(appSourcePath));
});

test("public web-client guidance tracks the released wenlan-app remote access boundary", async () => {
  const app = await currentWenlanAppRelease();
  const [
    remotePanel,
    pairingDialog,
    remoteApps,
    remoteResources,
    remoteRuntime,
    docs,
    english,
    simplified,
    traditional,
  ] = await Promise.all([
    readTaggedFile(app.root, app.releaseRef, "app/ui/components/memory/RemoteAccessPanel.tsx"),
    readTaggedFile(app.root, app.releaseRef, "app/ui/components/memory/PairingApprovalDialog.tsx"),
    readTaggedFile(app.root, app.releaseRef, "app/ui/components/memory/RemoteAccessApps.tsx"),
    readTaggedFile(app.root, app.releaseRef, "app/ui/i18n/resources.ts"),
    readTaggedFile(app.root, app.releaseRef, "app/src/remote_access.rs"),
    readRepo("src/app/docs/docs.ts"),
    readRepo("src/i18n/content/en.ts"),
    readRepo("src/i18n/content/zh-CN.ts"),
    readRepo("src/i18n/content/zh-TW.ts"),
  ]);

  // v0.19 ships OAuth pairing scoped to the whole library or one Space. The
  // old no-auth tunnel guidance must not be promoted to the current flow.
  for (const pattern of [/inspectRemotePairing/, /approveRemotePairing/]) assert.match(pairingDialog, pattern);
  assert.match(remoteApps, /revokeRemoteGrant/);
  for (const pattern of [/needs to be on and online/i, /Allow \{\{name\}\} to use your library\?/, /Your other Spaces stay private/, /Share whole library/, /Share one Space/]) assert.match(remoteResources, pattern);
  assert.doesNotMatch(remotePanel, /remoteAccess\.noAuthWarning/);
  assert.match(remoteRuntime, /relay/);
  for (const source of [docs, english, simplified, traditional]) {
    assert.match(source, /https:\/\/relay\.wenlan\.app\/mcp/);
    assert.match(source, /OAuth/);
    assert.match(source, /Space/);
  }
  assert.match(docs, /approve.*pairing|pairing.*approve/i);
  assert.match(docs, /revok/i);
  for (const source of [docs, english]) assert.match(source, /whole library or one Space/);
  assert.match(simplified, /共享整个资料库或/);
  assert.match(traditional, /分享整個資料庫或/);
  assert.doesNotMatch(english, /secure Streamable HTTP MCP URL/i);
  assert.doesNotMatch(simplified, /安全的 Streamable HTTP MCP URL/);
  assert.doesNotMatch(traditional, /安全的 Streamable HTTP MCP URL/);
});
