"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { SocialIconLinks } from "@/components/SocialIcons";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = PROFILE.links.email;
    }
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-24 space-y-8 border-t border-border pt-12 pb-12"
    >
      <ScrollReveal>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
              Contact
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Open to AI Engineering and Software Engineering internships. Reach
              out directly via email or socials.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background transition-opacity hover:opacity-85 sm:text-sm"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  Copied email
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  {PROFILE.email}
                </>
              )}
            </button>
            <a
              href={PROFILE.links.email}
              aria-label="Open email client"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </ScrollReveal>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-6 text-xs text-muted-foreground">
        <span>© 2026 {PROFILE.name}</span>

        <SocialIconLinks />
      </div>
    </footer>
  );
}
