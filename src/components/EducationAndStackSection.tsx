import { PROFILE, TECH_STACK } from "@/lib/portfolio-data";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function EducationAndStackSection() {
  return (
    <section id="education" className="scroll-mt-24">
      <ScrollReveal>
        <div className="grid grid-cols-1 gap-8 border-t border-dashed border-border pt-10 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <h2 className="text-sm font-medium text-foreground">Education</h2>
            <div className="flex items-start gap-3.5 rounded-xl border border-border/80 bg-surface/60 p-4">
              <a
                href="https://bmiet.in/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${PROFILE.education.school} website`}
                className="shrink-0"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/bmiet-logo.png"
                  alt="BMIET logo"
                  width={48}
                  height={48}
                  className="size-12 rounded-lg border border-border/80 bg-white p-1 object-contain transition-transform duration-300 hover:scale-105"
                />
              </a>

              <div className="min-w-0 space-y-1">
                <a
                  href="https://bmiet.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm font-medium leading-snug text-foreground transition-opacity hover:opacity-80"
                >
                  {PROFILE.education.school}
                </a>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {PROFILE.education.degree}
                </p>
                <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px] tabular-nums text-muted-foreground">
                  <span className="rounded-md border border-border/80 bg-background/70 px-2 py-0.5 text-foreground/85">
                    {PROFILE.education.period}
                  </span>
                  <span className="rounded-md border border-border/80 bg-background/70 px-2 py-0.5 font-medium text-foreground/90">
                    CGPA {PROFILE.education.cgpa}
                  </span>
                  <span>{PROFILE.education.location}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3 md:col-span-7">
            <h2 className="text-sm font-medium text-foreground">Core Stack</h2>
            <div className="space-y-2 text-sm">
              {TECH_STACK.map((group) => (
                <div
                  key={group.category}
                  className="flex flex-col gap-0.5 sm:flex-row sm:gap-4"
                >
                  <span className="w-28 shrink-0 text-xs text-muted-foreground sm:pt-0.5">
                    {group.category}
                  </span>
                  <span className="text-foreground/90">
                    {group.items.join(" · ")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
