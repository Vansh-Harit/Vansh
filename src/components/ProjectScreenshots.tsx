"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectScreenshot } from "@/lib/portfolio-data";

export function ProjectScreenshots({
  screenshots,
}: {
  screenshots: ProjectScreenshot[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollTo = (nextIndex: number) => {
    const clamped = Math.max(0, Math.min(screenshots.length - 1, nextIndex));
    setActiveIndex(clamped);
    const track = trackRef.current;
    if (!track) return;
    const child = track.children[clamped] as HTMLElement | undefined;
    child?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  };

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-baseline gap-2">
          <h2 className="text-sm font-medium text-foreground sm:text-base">
            Screenshots
          </h2>
          <span className="text-xs tabular-nums text-muted-foreground">
            {screenshots.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollTo(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous screenshot"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted-foreground transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollTo(activeIndex + 1)}
            disabled={activeIndex === screenshots.length - 1}
            aria-label="Next screenshot"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted-foreground transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={() => {
          const track = trackRef.current;
          if (!track) return;
          const width = track.clientWidth;
          if (width > 0) {
            const idx = Math.round(track.scrollLeft / (width * 0.8));
            setActiveIndex(Math.max(0, Math.min(screenshots.length - 1, idx)));
          }
        }}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
      >
        {screenshots.map((shot) => (
          <figure
            key={shot.src}
            className="w-[88%] shrink-0 snap-start space-y-2 sm:w-[82%]"
          >
            <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-surface/60">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={shot.src}
                alt={shot.alt}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <figcaption className="text-xs text-muted-foreground">
              {shot.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
