import type { Locale } from "@/i18n/locales";

const sectionCopy = {
  en: {
    activity: [
      { title: "Claude Code added a rule", detail: "“List risks first in code reviews.” Shared with Codex, Cursor, and Gemini CLI." },
      { title: "Agent Loop changed", detail: "Web and Markdown references added. Version 8.", note: "page-agent-loop" },
      { title: "Codex read Work handoff", detail: "Opened to continue the reading-layout work.", note: "work-handoff" },
    ],
    rules: [{ detail: "Use pnpm, not npm." }, { detail: "Keep answers short." }, { detail: "List risks first in code reviews." }],
    skills: [{ title: "release-notes", detail: "Write release notes from merged changes. Use when a version is about to ship." }],
  },
  "zh-TW": {
    activity: [
      { title: "Claude Code 新增了一條規則", detail: "「程式碼審查先列風險。」已分享給 Codex、Cursor 和 Gemini CLI。" },
      { title: "Agent Loop 有更新", detail: "補上網址與 Markdown 依據。第 8 版。", note: "page-agent-loop" },
      { title: "Codex 讀了「工作交接」", detail: "接著做閱讀排版的工作。", note: "work-handoff" },
    ],
    rules: [{ detail: "用 pnpm，不用 npm。" }, { detail: "回答要簡短。" }, { detail: "程式碼審查先列風險。" }],
    skills: [{ title: "release-notes", detail: "從已合併的改動寫出版本說明。準備發佈新版本時使用。" }],
  },
  "zh-CN": {
    activity: [
      { title: "Claude Code 新增了一条规则", detail: "“代码审查先列风险。”已分享给 Codex、Cursor 和 Gemini CLI。" },
      { title: "Agent Loop 有更新", detail: "补上网址与 Markdown 依据。第 8 版。", note: "page-agent-loop" },
      { title: "Codex 读了“工作交接”", detail: "接着做阅读排版的工作。", note: "work-handoff" },
    ],
    rules: [{ detail: "用 pnpm，不用 npm。" }, { detail: "回答要简短。" }, { detail: "代码审查先列风险。" }],
    skills: [{ title: "release-notes", detail: "从已合并的改动写出版本说明。准备发布新版本时使用。" }],
  },
} as const;

type SectionRow = { readonly title?: string; readonly detail: string; readonly note?: string };

/** Sample rows for the sections that are not pages: Activity, Rules and Skills. */
export function WikiDemoSection({ locale, section, onOpenNote }: { locale: Locale; section: "activity" | "rules" | "skills"; onOpenNote: (id: string) => void }) {
  const rows: readonly SectionRow[] = sectionCopy[locale][section];
  return <ul data-demo-section={section} className="wiki-demo-section-rows">
    {rows.map((row) => <li key={row.detail}>
      {row.note ? <button type="button" onClick={() => onOpenNote(row.note!)}><strong>{row.title}</strong><span>{row.detail}</span></button>
        : <>{row.title && <strong>{row.title}</strong>}<span>{row.detail}</span></>}
    </li>)}
  </ul>;
}
