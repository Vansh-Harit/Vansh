"use client";

import { useRef } from "react";
import { flushSync } from "react-dom";

function playSwitchClick(audioCtxRef: React.MutableRefObject<AudioContext | null>) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = audioCtxRef.current ?? new AudioCtx();
    audioCtxRef.current = ctx;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.035);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.045);
  } catch {
    // Fail silently if audio is blocked or unsupported
  }
}

export function ThemeToggle() {
  const audioCtxRef = useRef<AudioContext | null>(null);

  const toggle = () => {
    playSwitchClick(audioCtxRef);

    const applyTheme = () => {
      const nextDark = !document.documentElement.classList.contains("dark");
      document.documentElement.classList.toggle("dark", nextDark);
      try {
        localStorage.setItem("theme", nextDark ? "dark" : "light");
      } catch {
        // Ignore storage failures
      }
    };

    if (
      typeof document !== "undefined" &&
      "startViewTransition" in document &&
      typeof document.startViewTransition === "function"
    ) {
      document.startViewTransition(() => {
        flushSync(applyTheme);
      });
    } else {
      applyTheme();
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle theme"
      className="flex size-8 cursor-pointer items-center justify-center rounded-full text-foreground/80 transition-transform duration-200 ease-out hover:scale-[1.08] hover:text-foreground active:scale-95"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-[18px]"
      >
        <g className="origin-center transition-[rotate,opacity] duration-300 ease-in-out motion-reduce:transition-none dark:rotate-180 dark:opacity-0">
          <circle cx="12" cy="12" r="5" />
          <path d="M12 2V4M12 20V22M4 12H2M22 12H20M4.22 4.22L5.64 5.64M18.36 18.36L19.78 19.78M19.78 4.22L18.36 5.64M5.64 18.36L4.22 19.78" />
        </g>
        <g className="origin-center -rotate-180 opacity-0 transition-[rotate,opacity] duration-300 ease-in-out motion-reduce:transition-none dark:rotate-0 dark:opacity-100">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
        </g>
      </svg>
    </button>
  );
}
