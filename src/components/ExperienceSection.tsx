"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { EXPERIENCES } from "@/lib/portfolio-data";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { cn } from "@/lib/utils";

export function ExperienceSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="experience" className="scroll-mt-24 space-y-12">
      <div className="space-y-6">
        <ScrollReveal>
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
            Experience
          </h2>
        </ScrollReveal>

        <div className="divide-y divide-dashed divide-border border-t border-b border-dashed border-border">
          {EXPERIENCES.map((exp, idx) => {
            const isOpen = openIndex === idx;
            return (
              <ScrollReveal key={`${exp.company}-${exp.role}`} delayMs={idx * 60}>
                <div className="py-5 sm:py-6">
                  <div className="flex items-start gap-3.5 sm:gap-4">
                    {exp.logo && (
                      <a
                        href={exp.companyUrl ?? "#"}
                        target={exp.companyUrl ? "_blank" : undefined}
                        rel={exp.companyUrl ? "noopener noreferrer" : undefined}
                        aria-label={exp.company}
                        className="mt-0.5 shrink-0"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={exp.logo}
                          alt={`${exp.company} logo`}
                          width={48}
                          height={48}
                          className="size-10 rounded-lg border border-border bg-surface p-1.5 object-contain transition-transform duration-300 hover:scale-105 sm:size-12"
                        />
                      </a>
                    )}

                    <div className="min-w-0 flex-1">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenIndex((prev) => (prev === idx ? -1 : idx))
                        }
                        className="group/row flex w-full cursor-pointer flex-col gap-1 text-left outline-none sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <h3 className="text-base font-medium text-foreground transition-opacity group-hover/row:opacity-80 sm:text-lg">
                            {exp.company}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {exp.role}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-3 sm:justify-end">
                          <div className="flex flex-col gap-0.5 text-xs tabular-nums text-muted-foreground sm:items-end sm:text-sm">
                            <span>{exp.period}</span>
                            <span className="text-xs">{exp.location}</span>
                          </div>
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/row:text-foreground",
                              isOpen && "rotate-180"
                            )}
                            aria-hidden="true"
                          />
                        </div>
                      </button>

                      {/* Smooth slide-down accordion */}
                      <div
                        className={cn(
                          "grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                          isOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        )}
                      >
                        <div className="overflow-hidden">
                          <ul className="mt-4 max-w-[68ch] space-y-2 text-sm leading-relaxed text-muted-foreground">
                            {exp.bullets.map((bullet) => (
                              <li
                                key={bullet}
                                className="flex items-start gap-2.5"
                              >
                                <span
                                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground/40"
                                  aria-hidden="true"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
