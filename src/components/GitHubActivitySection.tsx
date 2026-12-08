import { Suspense } from "react";
import { ArrowUpRight, GitCommitHorizontal } from "lucide-react";
import type { GitHubActivityData } from "@/lib/github";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { ContributionHeatmap } from "./ContributionHeatmap";

interface GitHubActivitySectionProps {
  activity: GitHubActivityData;
}

function formatRelativeTime(isoDate: string, referenceIso: string): string {
  const refTime = referenceIso ? new Date(referenceIso).getTime() : 0;
  if (!refTime) {
    return isoDate.slice(0, 10);
  }
  const diffMs = Math.max(0, refTime - new Date(isoDate).getTime());
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

export function GitHubActivitySection({
  activity,
}: GitHubActivitySectionProps) {
  return (
    <section id="activity" className="scroll-mt-24 space-y-6">
      <ScrollReveal>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
            GitHub Activity
          </h2>
          <div className="flex items-center gap-3 text-xs text-muted-foreground sm:text-sm">
            <span className="tabular-nums">
              {activity.publicReposCount} public repositories
            </span>
            <span>·</span>
            <a
              href={`https://github.com/${activity.username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="arrow-link font-medium text-foreground"
            >
              @{activity.username}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal delayMs={60}>
        <div className="rounded-2xl border border-border bg-surface/60 p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between text-xs text-muted-foreground">
            <span>Contributions</span>
            <span className="tabular-nums">Last 12 months</span>
          </div>

          <Suspense
            fallback={
              <div className="h-[136px] w-full animate-pulse rounded-lg bg-secondary/50" />
            }
          >
            <ContributionHeatmap username={activity.username} />
          </Suspense>

          <div className="mt-6 border-t border-border pt-5">
            <div className="mb-3 flex items-center justify-between text-xs text-muted-foreground">
              <span>Recent commits</span>
              <span>Synced from GitHub</span>
            </div>

            {activity.commits.length > 0 ? (
              <div className="divide-y divide-border/70">
                {activity.commits.map((commit) => (
                  <a
                    key={commit.id}
                    href={commit.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-1.5 py-2.5 first:pt-0.5 last:pb-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <GitCommitHorizontal
                        className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
                        aria-hidden="true"
                      />
                      <span className="shrink-0 text-xs font-medium text-muted-foreground">
                        {commit.repo}
                      </span>
                      <span className="truncate text-sm text-foreground/90 transition-colors group-hover:text-foreground">
                        {commit.message}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5 pl-6 font-mono text-[11px] tabular-nums text-muted-foreground sm:pl-0">
                      <span>{commit.sha}</span>
                      <span>
                        {formatRelativeTime(commit.createdAt, activity.fetchedAt)}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <p className="py-1 text-xs text-muted-foreground">
                View commit history on{" "}
                <a
                  href={`https://github.com/${activity.username}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4"
                >
                  github.com/{activity.username}
                </a>
                .
              </p>
            )}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
