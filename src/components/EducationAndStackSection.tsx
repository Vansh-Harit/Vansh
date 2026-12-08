import { PROFILE, TECH_STACK } from "@/lib/portfolio-data";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function EducationAndStackSection() {
  return (
    <section id="education" className="scroll-mt-24">
      <ScrollReveal>
        <div className="grid grid-cols-1 gap-8 border-t border-dashed border-border pt-10 md:grid-cols-12">
          <div className="space-y-1.5 md:col-span-5">
            <h2 className="text-sm font-medium text-foreground">Education</h2>
            <p className="text-sm font-medium text-foreground/90">
              {PROFILE.education.school}
            </p>
            <p className="text-sm text-muted-foreground">
              {PROFILE.education.degree}
            </p>
            <p className="pt-1 text-xs tabular-nums text-muted-foreground">
              {PROFILE.education.period} · CGPA {PROFILE.education.cgpa}
            </p>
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
