"use client";

import { useEffect, useRef, useState } from "react";
import { copyTextSafely } from "@/lib/copy-text";

const COMMAND = "npx -y wenlan setup";

export function StartCommand({ copy }: { readonly copy: { readonly copy: string; readonly copied: string; readonly failed: string } }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  async function copyCommand() {
    if (timer.current) clearTimeout(timer.current);
    const copied = await copyTextSafely(COMMAND, (value) => navigator.clipboard.writeText(value));
    setState(copied ? "copied" : "failed");
    if (copied) timer.current = setTimeout(() => setState("idle"), 2000);
  }

  return (
    <div className="w-full max-w-sm">
      <div className="flex items-center justify-between gap-3 rounded-xl bg-[#1a1a2e] py-px pr-px pl-5 text-white">
        <code className="min-w-0 overflow-x-auto font-mono text-sm whitespace-nowrap">{COMMAND}</code>
        <button type="button" onClick={copyCommand} className="min-h-11 shrink-0 cursor-pointer rounded-[11px] bg-white/10 px-4 text-sm font-medium hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--o-warm)]">
          {state === "copied" ? copy.copied : copy.copy}
        </button>
      </div>
      <p role="status" className={state === "failed" ? "mt-3 text-sm text-[var(--o-text-secondary)]" : "sr-only"}>{state === "failed" ? copy.failed : state === "copied" ? copy.copied : ""}</p>
    </div>
  );
}
