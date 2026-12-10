"use client";

import { useEffect, useRef } from "react";
import { getTechMeta } from "@/components/TechIcons";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import type { TechIconKey } from "@/lib/portfolio-data";

const ROW_ONE: TechIconKey[] = [
  "python",
  "typescript",
  "javascript",
  "nextjs",
  "react",
  "nodejs",
  "tailwindcss",
  "openai",
  "tigergraph",
];

const ROW_TWO: TechIconKey[] = [
  "postgresql",
  "supabase",
  "cloudflare",
  "redis",
  "express",
  "mongodb",
  "vite",
  "streamlit",
  "n8n",
  "git",
];

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24 space-y-6">
      <ScrollReveal>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
            Skills
          </h2>
          <p className="text-xs text-muted-foreground sm:text-sm">
            Tools &amp; technologies I ship with · drag or swipe to explore
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal delayMs={60}>
        <div className="space-y-3 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
          <InteractiveMarqueeRow items={ROW_ONE} direction="left" />
          <InteractiveMarqueeRow items={ROW_TWO} direction="right" />
        </div>
      </ScrollReveal>
    </section>
  );
}

function InteractiveMarqueeRow({
  items,
  direction,
}: {
  items: TechIconKey[];
  direction: "left" | "right";
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const repeated = [...items, ...items];

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const halfWidth = () => el.scrollWidth / 2;
    const initial = direction === "right" ? halfWidth() : 0;
    posRef.current = initial;
    el.scrollLeft = initial;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 40;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!pausedRef.current && !draggingRef.current) {
        const half = halfWidth();
        if (half > 0) {
          const delta =
            (direction === "left" ? 1 : -1) * speedPxPerSec * dt;
          let next = posRef.current + delta;
          if (next >= half) next -= half;
          if (next <= 0) next += half;
          posRef.current = next;
          el.scrollLeft = next;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, [direction]);

  const scheduleResume = (delayMs = 1000) => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      if (scrollerRef.current) {
        posRef.current = scrollerRef.current.scrollLeft;
      }
      pausedRef.current = false;
    }, delayMs);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = scrollerRef.current;
    if (!el) return;
    draggingRef.current = true;
    pausedRef.current = true;
    startXRef.current = e.clientX;
    startScrollLeftRef.current = el.scrollLeft;
    el.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const el = scrollerRef.current;
    if (!el) return;
    const dx = e.clientX - startXRef.current;
    const half = el.scrollWidth / 2;
    let next = startScrollLeftRef.current - dx;
    if (half > 0) {
      if (next >= half) {
        next -= half;
        startXRef.current = e.clientX;
        startScrollLeftRef.current = next;
      } else if (next <= 0) {
        next += half;
        startXRef.current = e.clientX;
        startScrollLeftRef.current = next;
      }
    }
    posRef.current = next;
    el.scrollLeft = next;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    const el = scrollerRef.current;
    if (el && el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
    scheduleResume(1000);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el) return;
    const delta =
      Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (delta === 0) return;
    e.preventDefault();
    pausedRef.current = true;
    const half = el.scrollWidth / 2;
    let next = el.scrollLeft + delta;
    if (half > 0) {
      if (next >= half) next -= half;
      if (next <= 0) next += half;
    }
    posRef.current = next;
    el.scrollLeft = next;
    scheduleResume(1200);
  };

  return (
    <div
      ref={scrollerRef}
      role="region"
      aria-label="Technical skills"
      tabIndex={0}
      onMouseEnter={() => {
        pausedRef.current = true;
        if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
      }}
      onMouseLeave={() => {
        if (!draggingRef.current) scheduleResume(300);
      }}
      onTouchStart={() => {
        pausedRef.current = true;
        if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
      }}
      onTouchEnd={() => scheduleResume(1200)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
      className="flex w-full cursor-grab touch-pan-x select-none overflow-x-auto py-1 [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
    >
      <div className="flex w-max shrink-0 items-center gap-3">
        {repeated.map((key, idx) => {
          const meta = getTechMeta(key);
          return (
            <div
              key={`${key}-${idx}`}
              aria-hidden={idx >= items.length ? true : undefined}
              className="inline-flex shrink-0 items-center gap-2.5 rounded-xl border border-border bg-surface/75 px-3.5 py-2 text-sm font-medium text-foreground/90 shadow-xs transition-colors hover:border-foreground/25 hover:bg-surface"
            >
              <span className="text-muted-foreground">{meta.icon}</span>
              <span className="whitespace-nowrap text-xs sm:text-[13px]">
                {meta.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
