"use client";

import type { Locale } from "@/i18n/locales";
import { nativeDemoIconPaths } from "./native-demo-icon-paths";

export type DemoDestination = "note" | "search" | "activity" | "pages" | "rules" | "skills" | "spaces" | "graph";
export const shellCopy = {
  en: { navigation: "Navigation", note: "Pages", search: "Search", activity: "Activity", pages: "Pages", rules: "Rules", skills: "Skills", recent: "Recent", spaces: "Spaces", allSpaces: "All Spaces", settings: "Settings", graph: "Graph", memories: "Memories", topics: "Topics", query: "Search pages, memories, sources…", none: "No matching content", back: "Back" },
  "zh-TW": { navigation: "導覽", note: "頁面", search: "搜尋", activity: "活動", pages: "頁面", rules: "規則", skills: "技能", recent: "最近", spaces: "空間", allSpaces: "所有空間", settings: "設定", graph: "圖譜", memories: "記憶", topics: "主題", query: "搜尋頁面、記憶、來源…", none: "沒有符合的內容", back: "返回" },
  "zh-CN": { navigation: "导航", note: "页面", search: "搜索", activity: "活动", pages: "页面", rules: "规则", skills: "技能", recent: "最近", spaces: "空间", allSpaces: "所有空间", settings: "设置", graph: "图谱", memories: "记忆", topics: "主题", query: "搜索页面、记忆、来源…", none: "没有匹配的内容", back: "返回" },
} as const;

export function ShellIcon({ name }: { name: "wiki" | "search" | "graph" | "sources" | "memories" | "topics" | "back" }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-[22px] shrink-0">
    {name === "wiki" ? <><path d="m3 8 9-5 9 5-9 5-9-5Zm0 5 9 5 9-5M3 18l9 5 9-5" /></>
      : name === "search" ? <><circle cx="10.5" cy="10.5" r="7" /><path d="m16 16 5 5" /></>
      : name === "graph" ? <><circle cx="5" cy="6" r="2" /><circle cx="19" cy="6" r="2" /><circle cx="12" cy="18" r="2" /><path d="M7 6h10M6 8l5 8M18 8l-5 8" /></>
      : name === "sources" ? <><path d="M8 3h9l4 4v12h-4M17 3v5h4" /><rect x="3" y="7" width="13" height="15" rx="1" /><path d="M7 13h5m-5 4h5" /></>
      : name === "topics" ? <><circle cx="17" cy="6" r="3" /><path d="m2 15 4-10 4 10H2Zm11-1h8v8h-8z" /></>
      : name === "memories" ? <><path d="M12 6c-1-6-8-3-7 2-4 2-3 8 1 8-1 5 6 6 6 1V6Zm0 0c1-6 8-3 7 2 4 2 3 8-1 8 1 5-6 6-6 1M5 8l4 2m10-2-4 2" /></>
      : <path d="m10 5-7 7 7 7M3 12h18" />}
  </svg>;
}

// Phosphor glyphs as in the App (PrimaryNavigation, TopicIcon, SpaceMark).
export function NativeRailIcon({ name, size = 22, className }: { name: keyof typeof nativeDemoIconPaths | "spaces" | "graph" | "memories"; size?: number; className?: string }) {
  if (name !== "spaces" && name !== "graph" && name !== "memories") {
    return <svg aria-hidden="true" focusable="false" data-native-rail-icon={name} width={size} height={size} className={className} viewBox="0 0 256 256" fill="currentColor">{nativeDemoIconPaths[name].map((d) => <path key={d} d={d} />)}</svg>;
  }
  return <svg aria-hidden="true" focusable="false" data-native-rail-icon={name} width={size} height={size} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    {name === "spaces" ? <><path d="M18.816 13.58c2.292 2.138 3.546 4 3.092 4.9c-.745 1.46 -5.783 -.259 -11.255 -3.838c-5.47 -3.579 -9.304 -7.664 -8.56 -9.123c.464 -.91 2.926 -.444 5.803 .805" /><path d="M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" /></>
      : name === "graph" ? <><circle cx="5" cy="6" r="2" /><circle cx="19" cy="6" r="2" /><circle cx="12" cy="18" r="2" /><path d="M7 6h10M6 8l5 8M18 8l-5 8" /></>
      : <><path d="M15.5 13a3.5 3.5 0 0 0 -3.5 3.5v1a3.5 3.5 0 0 0 7 0v-1.8" /><path d="M8.5 13a3.5 3.5 0 0 1 3.5 3.5v1a3.5 3.5 0 0 1 -7 0v-1.8" /><path d="M17.5 16a3.5 3.5 0 0 0 0 -7h-.5" /><path d="M19 9.3v-2.8a3.5 3.5 0 0 0 -7 0" /><path d="M6.5 16a3.5 3.5 0 0 1 0 -7h.5" /><path d="M5 9.3v-2.8a3.5 3.5 0 0 1 7 0v10" /></>}
  </svg>;
}

const sections = [["search", "search"], ["activity", "activity"], ["pages", "wiki"], ["rules", "rules"], ["skills", "skills"]] as const;

/** The App's left side: five rows, Recent, Spaces and Settings. Narrow screens show the icons only. */
export function DemoSidebar({ locale, active, activeNoteId, activeSpaceId, recent, spaces, onNavigate, onOpenNote, onOpenSpace }: {
  locale: Locale;
  active: DemoDestination;
  activeNoteId: string;
  activeSpaceId: string | null;
  recent: readonly { id: string; title: string }[];
  spaces: readonly { id: string; title: string }[];
  onNavigate: (destination: DemoDestination) => void;
  onOpenNote: (id: string) => void;
  onOpenSpace: (id: string) => void;
}) {
  const copy = shellCopy[locale];
  return <nav data-demo-sidebar aria-label={copy.navigation} className="wiki-demo-sidebar">
    {sections.map(([name, icon]) => <button key={name} type="button" data-demo-nav={name} aria-label={copy[name]} title={copy[name]} aria-current={active === name || (name === "pages" && active === "graph") ? "page" : undefined} onClick={() => onNavigate(name)} className="wiki-demo-sidebar-row"><NativeRailIcon name={icon} size={18} /><span>{copy[name]}</span></button>)}
    <section aria-label={copy.recent}>
      <p aria-hidden="true">{copy.recent}</p>
      {recent.map((note) => <button key={note.id} type="button" data-demo-note={note.id} aria-current={active === "note" && activeNoteId === note.id ? "page" : undefined} onClick={() => onOpenNote(note.id)} className="wiki-demo-sidebar-row"><span>{note.title}</span></button>)}
    </section>
    <section data-demo-spaces aria-label={copy.spaces}>
      <p aria-hidden="true">{copy.spaces}</p>
      {spaces.map((space) => <button key={space.id} type="button" data-demo-sidebar-space={space.id} title={space.title} aria-current={active === "spaces" && activeSpaceId === space.id ? "page" : undefined} onClick={() => onOpenSpace(space.id)} className="wiki-demo-sidebar-row"><NativeRailIcon name="spaces" size={18} /><span>{space.title}</span></button>)}
      <button type="button" data-demo-nav="spaces" title={copy.allSpaces} aria-label={copy.allSpaces} aria-current={active === "spaces" && !activeSpaceId ? "page" : undefined} onClick={() => onNavigate("spaces")} className="wiki-demo-sidebar-row"><span>{copy.allSpaces}</span><span aria-hidden="true" className="wiki-demo-sidebar-more">…</span></button>
    </section>
    <span title={copy.settings} className="wiki-demo-sidebar-row wiki-demo-sidebar-settings"><NativeRailIcon name="settings" size={18} /><span>{copy.settings}</span></span>
  </nav>;
}
