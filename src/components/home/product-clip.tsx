"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { trackAnalyticsEvent } from "@/components/tracked-link";
import type { Locale } from "@/i18n/locales";

// Short, silent captures of the real app. Nothing loads or moves until the visitor presses play.
export function ProductClip({ locale, name, playLabel, label }: {
  readonly locale: Locale;
  readonly name: "pages-stay-current" | "share-with-team";
  readonly playLabel: string;
  readonly label: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function play() {
    trackAnalyticsEvent({ eventName: "video_play_click", placement: "home-demo", locale, context: "home" });
    setStarted(true);
    const video = videoRef.current;
    video?.focus({ preventScroll: true });
    void video?.play().catch(() => setStarted(false));
  }

  return (
    <div className="relative overflow-hidden rounded-xl border border-[#e3e7ee] bg-[#12182a] shadow-[0_8px_28px_-18px_#1a1a2e30]">
      <video ref={videoRef} src={`/videos/home/${name}.mp4`} poster={`/videos/home/${name}.webp`} width={1800} height={1270}
        muted playsInline preload="none" controls={started} aria-label={label} tabIndex={started ? 0 : -1} className="block h-auto w-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--o-warm)]" />
      {!started && (<>
        {/* On phones the whole screen is unreadable, so the still zooms in on the part that matters. */}
        <Image src={`/videos/home/${name}-narrow.webp`} width={900} height={635} alt="" sizes="100vw" className="absolute inset-0 h-full w-full object-cover sm:hidden" />
        <button type="button" onClick={play} aria-label={`${playLabel}: ${label}`} className="group absolute inset-0 flex cursor-pointer items-end justify-center p-3 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[var(--o-warm)] sm:p-6">
          <span className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1a1a2e] px-5 text-sm font-medium text-white shadow-lg transition-transform group-hover:scale-[1.03] motion-reduce:transition-none">
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="size-3.5 shrink-0"><path d="M6 4.2v11.6a.6.6 0 0 0 .92.5l9.1-5.8a.6.6 0 0 0 0-1L6.92 3.7A.6.6 0 0 0 6 4.2Z" /></svg>
            {playLabel}
          </span>
        </button>
      </>)}
    </div>
  );
}
