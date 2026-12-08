import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, GitBranch, Globe } from "lucide-react";
import { PROJECTS, PROFILE } from "@/lib/portfolio-data";
import { Navbar } from "@/components/Navbar";
import { ContactFooter } from "@/components/ContactFooter";
import { TechIconRow } from "@/components/TechIcons";
import { ProjectPreviewVisual } from "@/components/ProjectPreviewVisual";
import { ProjectScreenshots } from "@/components/ProjectScreenshots";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);
  if (!project) return { title: PROFILE.name };

  return {
    title: `${project.name} — ${PROFILE.name}`,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.id === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const prevProject = index > 0 ? PROJECTS[index - 1] : null;
  const nextProject = index < PROJECTS.length - 1 ? PROJECTS[index + 1] : null;

  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 space-y-12 px-4 py-8 sm:px-6 sm:py-12">
        {/* Back Link */}
        <div>
          <Link
            href="/#work"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All projects
          </Link>
        </div>

        {/* Hero Header */}
        <header className="space-y-6">
          <div className="space-y-2.5">
            <p className="text-xs font-medium text-muted-foreground sm:text-sm">
              {project.category}
            </p>
            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
              {project.name}
            </h1>
            <p className="max-w-[65ch] text-base leading-relaxed text-muted-foreground sm:text-[17px]">
              {project.overview}
            </p>
          </div>

          {/* Role / Timeline / Status */}
          <dl className="grid grid-cols-2 gap-4 border-y border-dashed border-border py-4 sm:grid-cols-3">
            <div>
              <dt className="text-xs text-muted-foreground">Role</dt>
              <dd className="mt-0.5 text-sm font-medium text-foreground">
                {project.role}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Timeline</dt>
              <dd className="mt-0.5 text-sm font-medium tabular-nums text-foreground">
                {project.year}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Status</dt>
              <dd className="mt-0.5 text-sm font-medium text-foreground">
                {project.status}
              </dd>
            </div>
          </dl>

          {/* Links + Tech Icons */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-5 text-sm font-medium">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="arrow-link text-foreground"
                >
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  Live site
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="arrow-link text-muted-foreground hover:text-foreground"
              >
                <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <TechIconRow icons={project.techIcons} />
          </div>
        </header>

        {/* Factual Key Metrics Grid */}
        <section aria-label="Key technical specs" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-border bg-surface/65 p-4"
            >
              <p className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                {metric.value}
              </p>
              <p className="mt-1 text-xs leading-snug text-muted-foreground">
                {metric.label}
              </p>
            </div>
          ))}
        </section>

        {/* Visual Showcase / Screenshots Carousel */}
        {project.screenshots && project.screenshots.length > 0 ? (
          <ProjectScreenshots screenshots={project.screenshots} />
        ) : (
          <div className="overflow-hidden rounded-2xl border border-border bg-surface/60 shadow-sm">
            <div className="aspect-[16/10] w-full overflow-hidden">
              <ProjectPreviewVisual
                id={project.id}
                name={project.name}
                image={project.image}
              />
            </div>
          </div>
        )}

        {/* What It Does */}
        <section className="space-y-3 border-t border-dashed border-border pt-8">
          <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            What it does
          </h2>
          <p className="max-w-[68ch] text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            {project.whatItDoes}
          </p>
        </section>

        {/* How I Built It */}
        <section className="space-y-6 border-t border-dashed border-border pt-8">
          <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            How I built it
          </h2>
          <div className="divide-y divide-dashed divide-border border-y border-dashed border-border">
            {project.architecture.map((item) => (
              <div key={item.title} className="py-5">
                <h3 className="text-base font-medium text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1.5 max-w-[68ch] text-sm leading-relaxed text-muted-foreground">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Built With */}
        <section className="space-y-3">
          <h2 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
            Built with
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-border bg-surface/75 px-3 py-1 text-xs font-medium text-foreground/90"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Project navigation"
          className="flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-border pt-8"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.id}`}
              className="group inline-flex flex-col gap-0.5 text-left"
            >
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" />
                Previous
              </span>
              <span className="text-sm font-medium text-foreground group-hover:underline">
                {prevProject.name}
              </span>
            </Link>
          ) : (
            <span />
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.id}`}
              className="group inline-flex flex-col items-end gap-0.5 text-right"
            >
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                Next
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="text-sm font-medium text-foreground group-hover:underline">
                {nextProject.name}
              </span>
            </Link>
          ) : (
            <span />
          )}
        </nav>

        <ContactFooter />
      </main>
    </div>
  );
}
