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
            Tools &amp; technologies I ship with
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal delayMs={60}>
        <div className="space-y-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
          <MarqueeRow items={ROW_ONE} direction="left" />
          <MarqueeRow items={ROW_TWO} direction="right" />
        </div>
      </ScrollReveal>
    </section>
  );
}

function MarqueeRow({
  items,
  direction,
}: {
  items: TechIconKey[];
  direction: "left" | "right";
}) {
  const repeated = [...items, ...items];

  return (
    <div className="group/marquee flex w-full overflow-hidden py-1">
      <div
        className={`flex w-max shrink-0 items-center gap-3 group-hover/marquee:[animation-play-state:paused] ${
          direction === "left"
            ? "animate-marquee-left"
            : "animate-marquee-right"
        }`}
      >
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
