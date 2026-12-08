"use client";

import Link from "next/link";
import { ArrowUpRight, GitBranch, Globe, Star } from "lucide-react";
import { PROFILE, PROJECTS, type ProjectItem } from "@/lib/portfolio-data";
import type { GitHubRepoSummary } from "@/lib/github";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { TechIconRow } from "@/components/TechIcons";
import { ProjectPreviewVisual } from "@/components/ProjectPreviewVisual";
import { cn } from "@/lib/utils";

interface ProjectsSectionProps {
  repos: GitHubRepoSummary[];
}

export function ProjectsSection({ repos }: ProjectsSectionProps) {
  const getRepoMeta = (repoName: string) =>
    repos.find((r) => r.name.toLowerCase() === repoName.toLowerCase());

  return (
    <section id="work" className="scroll-mt-24 space-y-6">
      <ScrollReveal>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
            Projects
          </h2>
          <a
            href={`${PROFILE.links.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="arrow-link w-fit text-xs font-medium text-muted-foreground hover:text-foreground sm:text-sm"
          >
            All repositories
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </ScrollReveal>

      {/* Kunal-style 2x2 editorial grid with dashed dividers */}
      <div className="grid grid-cols-1 border-t border-b border-dashed border-border md:grid-cols-2">
        {PROJECTS.map((project, index) => {
          const isLeftCol = index % 2 === 0;
          const isSecondRow = index >= 2;

          return (
            <ScrollReveal
              key={project.id}
              delayMs={index * 60}
              className={cn(
                "flex flex-col py-6 md:py-7",
                isLeftCol
                  ? "md:border-r md:border-dashed md:border-border md:pr-7"
                  : "md:pl-7",
                isSecondRow && "border-t border-dashed border-border",
                !isSecondRow &&
                  index > 0 &&
                  "max-md:border-t max-md:border-dashed max-md:border-border"
              )}
            >
              <ProjectCard
                project={project}
                repoMeta={getRepoMeta(project.repoName)}
              />
            </ScrollReveal>
          );
        })}

        {/* 4th Grid Cell: View more projects on GitHub */}
        <ScrollReveal
          delayMs={PROJECTS.length * 60}
          className="flex flex-col border-t border-dashed border-border py-6 md:py-7 md:pl-7"
        >
          <GitHubMoreCard repoCount={repos.length} />
        </ScrollReveal>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  repoMeta,
}: {
  project: ProjectItem;
  repoMeta?: GitHubRepoSummary;
}) {
  const detailHref = `/projects/${project.id}`;

  return (
    <article className="flex h-full flex-col">
      {/* Interactive Preview Frame (Kunal-style hover reveal -> navigates to /projects/[slug]) */}
      <Link
        href={detailHref}
        aria-label={`View details for ${project.name}`}
        className="group/card relative mb-4 block aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-secondary/40 text-left outline-none focus-visible:ring-2 focus-visible:ring-foreground"
      >
        {/* Blurred ambient image backdrop that fades in on hover */}
        {project.image ? (
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-0 transition-opacity duration-500 motion-reduce:transition-none group-hover/card:opacity-100"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt=""
              className="h-full w-full scale-110 object-cover blur-2xl brightness-50 saturate-150"
            />
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(120,120,135,0.22),transparent_70%)] opacity-0 transition-opacity duration-500 motion-reduce:transition-none group-hover/card:opacity-100"
          />
        )}

        {/* Diagonal hatch pattern that fades out on hover */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[repeating-linear-gradient(315deg,var(--hatch-color)_0,var(--hatch-color)_1px,transparent_0,transparent_50%)] bg-[length:10px_10px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_80%)] opacity-80 transition-opacity duration-500 motion-reduce:transition-none group-hover/card:opacity-0"
        />

        {/* Category label: top-left -> slides to top-center on hover */}
        <span className="absolute left-3 top-2.5 z-10 whitespace-nowrap text-xs font-medium text-muted-foreground transition-[left,transform,color] duration-300 motion-reduce:transition-none group-hover/card:left-1/2 group-hover/card:-translate-x-1/2 group-hover/card:text-white group-hover/card:[text-shadow:0_1px_2px_rgb(0_0_0/0.6)]">
          {project.category}
        </span>

        {/* Inset framed screenshot / preview window */}
        <div className="absolute bottom-0 left-1/2 h-[78%] w-[85%] -translate-x-1/2 rounded-t-[10px] border border-b-0 border-border bg-surface/80 p-1 pb-0 shadow-[0_-12px_32px_-12px_rgba(0,0,0,0.3)] backdrop-blur-sm transition-[height] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none md:h-[76%] md:group-hover/card:h-[70%] dark:shadow-[0_-12px_32px_-8px_rgba(0,0,0,0.75)]">
          <div className="relative h-full w-full overflow-hidden rounded-t-md border border-border/60 bg-background">
            <ProjectPreviewVisual
              id={project.id}
              name={project.name}
              image={project.image}
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:scale-[1.02] dark:brightness-95"
            />
          </div>
        </div>
      </Link>

      <div className="flex h-full flex-col">
        {/* Title & Action Icons */}
        <div className="mb-1.5 flex items-center justify-between gap-3">
          <Link
            href={detailHref}
            className="text-left text-lg font-semibold tracking-[-0.015em] text-foreground transition-opacity hover:opacity-75 sm:text-xl"
          >
            {project.name}
          </Link>

          <div className="flex shrink-0 items-center gap-3 text-muted-foreground">
            {repoMeta && repoMeta.stars > 0 && (
              <span className="inline-flex items-center gap-1 text-xs tabular-nums">
                <Star className="h-3.5 w-3.5" aria-hidden="true" />
                {repoMeta.stars}
              </span>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live site for ${project.name}`}
                className="transition-colors hover:text-foreground"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repository for ${project.name}`}
              className="transition-colors hover:text-foreground"
            >
              <GitBranch className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Description */}
        <p className="mb-4 max-w-prose text-sm leading-relaxed text-muted-foreground">
          {project.tagline}
        </p>

        {/* Bottom Row: Tech Icons + View Project */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-1">
          <TechIconRow icons={project.techIcons} />

          <Link
            href={detailHref}
            className="arrow-link shrink-0 text-xs font-medium text-muted-foreground hover:text-foreground sm:text-sm"
          >
            View project
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

function GitHubMoreCard({ repoCount }: { repoCount: number }) {
  const githubReposUrl = `${PROFILE.links.github}?tab=repositories`;

  return (
    <article className="flex h-full flex-col">
      <a
        href={githubReposUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="View more projects on GitHub"
        className="group/card relative mb-4 block aspect-[16/10] w-full overflow-hidden rounded-xl border border-dashed border-border bg-secondary/25 text-left outline-none transition-colors hover:border-foreground/30 focus-visible:ring-2 focus-visible:ring-foreground"
      >
        {/* Subtle radial glow on hover */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(140,140,155,0.18),transparent_70%)] opacity-0 transition-opacity duration-500 motion-reduce:transition-none group-hover/card:opacity-100"
        />

        {/* Diagonal hatch pattern */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[repeating-linear-gradient(315deg,var(--hatch-color)_0,var(--hatch-color)_1px,transparent_0,transparent_50%)] bg-[length:10px_10px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_85%)] opacity-80 transition-opacity duration-500 motion-reduce:transition-none group-hover/card:opacity-40"
        />

        <span className="absolute left-3 top-2.5 z-10 text-xs font-medium text-muted-foreground">
          Open Source &amp; Archive
        </span>

        {/* Centered GitHub Lockup */}
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-3 px-6 pt-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-surface/90 text-foreground shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:-translate-y-0.5 group-hover/card:scale-105">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
            </svg>
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-foreground">
              @{PROFILE.handle}
            </p>
            {repoCount > 0 && (
              <p className="text-xs text-muted-foreground">
                {repoCount} public repositories
              </p>
            )}
          </div>
        </div>
      </a>

      <div className="flex h-full flex-col">
        <div className="mb-1.5 flex items-center justify-between gap-3">
          <a
            href={githubReposUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-left text-lg font-semibold tracking-[-0.015em] text-foreground transition-opacity hover:opacity-75 sm:text-xl"
          >
            View more of my projects
          </a>

          <a
            href={githubReposUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Vansh Harit GitHub repositories"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            <GitBranch className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <p className="mb-4 max-w-prose text-sm leading-relaxed text-muted-foreground">
          Explore more backend systems, AI prototypes, and full-stack
          experiments on GitHub.
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-1">
          <span className="font-mono text-xs text-muted-foreground">
            github.com/{PROFILE.handle}
          </span>

          <a
            href={githubReposUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="arrow-link shrink-0 text-xs font-medium text-muted-foreground hover:text-foreground sm:text-sm"
          >
            Explore GitHub
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
