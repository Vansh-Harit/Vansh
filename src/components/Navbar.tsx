"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CardNav, { type CardNavItem } from "@/components/CardNav";
import { PROFILE } from "@/lib/portfolio-data";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const syncTheme = () => {
      setTheme(
        document.documentElement.classList.contains("dark") ? "dark" : "light"
      );
    };
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  const isDark = theme === "dark";

  const items: CardNavItem[] = [
    {
      label: "Work",
      description: "Selected projects & open source",
      bgColor: isDark ? "#141418" : "#ededf0",
      textColor: isDark ? "#f4f4f6" : "#0c0c0e",
      links: [
        { label: "Projects", href: "/#work" },
        { label: "Inbox Unite", href: "/projects/inbox-unite" },
        { label: "Contestic", href: "/projects/contestic" },
        { label: "UPI Fraud Detection", href: "/projects/upi-fraud-detection" },
        { label: "Open Source", href: "/#open-source" },
      ],
    },
    {
      label: "Background",
      description: "Experience, GitHub & stack",
      bgColor: isDark ? "#18181d" : "#e5e5ea",
      textColor: isDark ? "#f4f4f6" : "#0c0c0e",
      links: [
        { label: "Experience", href: "/#experience" },
        { label: "GitHub Activity", href: "/#activity" },
        { label: "Skills", href: "/#skills" },
      ],
    },
    {
      label: "Connect",
      description: "Direct reach & profiles",
      bgColor: isDark ? "#1c1c22" : "#dedee4",
      textColor: isDark ? "#f4f4f6" : "#0c0c0e",
      links: [
        { label: "Resume", href: PROFILE.links.resume },
        { label: "GitHub", href: PROFILE.links.github },
        { label: "LinkedIn", href: PROFILE.links.linkedin },
        { label: "X", href: PROFILE.links.x },
        { label: "Email", href: PROFILE.links.email },
      ],
    },
  ];

  return (
    <header className="sticky top-0 z-40 w-full px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <CardNav
          logo={
            <span className="text-sm font-semibold tracking-tight text-foreground">
              {PROFILE.name}
            </span>
          }
          logoHref="/"
          items={items}
          rightElement={<ThemeToggle />}
          theme={theme}
          surface="glass"
          cardEffect="rise"
          menuLabel
          linkComponent={Link}
          maxWidth={896}
        />
      </div>
    </header>
  );
}
