import { ArrowUpRight, GitPullRequest } from "lucide-react";
import { OPEN_SOURCE_CONTRIBUTIONS } from "@/lib/portfolio-data";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function OpenSourceSection() {
  return (
    <section id="open-source" className="scroll-mt-24 space-y-6">
      <ScrollReveal>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
            Open Source
          </h2>
          <span className="text-xs text-muted-foreground sm:text-sm">
            External contributions
          </span>
        </div>
      </ScrollReveal>

      <div className="divide-y divide-dashed divide-border border-t border-b border-dashed border-border">
        {OPEN_SOURCE_CONTRIBUTIONS.map((item, idx) => (
          <ScrollReveal key={item.url} delayMs={idx * 60}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3.5 py-5 transition-opacity hover:opacity-90 sm:gap-4 sm:py-6"
            >
              {/* Repo / PR Logo Badge (matching Experience logo box) */}
              <div className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-transform duration-300 group-hover:scale-105 sm:size-12">
                <GitPullRequest className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-foreground" aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h3 className="text-base font-medium text-foreground sm:text-lg">
                      {item.repo}
                    </h3>
                    <span className="font-mono text-xs text-muted-foreground">
                      #{item.prNumber}
                    </span>
                    <span className="rounded-md border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-foreground/85">
                      {item.status}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs tabular-nums text-muted-foreground sm:text-sm">
                    {item.date}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </div>

                <p className="text-xs font-mono text-foreground/80 sm:text-[13px]">
                  {item.title}
                </p>
                <p className="max-w-[68ch] text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>
              </div>
            </a>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
