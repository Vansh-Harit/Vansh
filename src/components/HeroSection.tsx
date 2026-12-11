"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { PROFILE } from "@/lib/portfolio-data";
import { SocialIconLinks } from "@/components/SocialIcons";
import ProfileCard from "@/components/ProfileCard";
import Threads from "@/components/Threads";

interface HeroSectionProps {
  avatarSrc?: string | null;
}

const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const emptySubscribe = () => () => {};

const subscribeResize = (cb: () => void) => {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
};

export function HeroSection({ avatarSrc }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [offscreen, setOffscreen] = useState(false);
  const lowEndDevice = useSyncExternalStore(
    emptySubscribe,
    () => {
      const nav = navigator as Navigator & {
        deviceMemory?: number;
        connection?: { saveData?: boolean };
      };
      const lowCores =
        typeof nav.hardwareConcurrency === "number" &&
        nav.hardwareConcurrency <= 4;
      const lowRam =
        typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4;
      return lowCores || lowRam || Boolean(nav.connection?.saveData);
    },
    () => false
  );
  const isMobile = useSyncExternalStore(
    subscribeResize,
    () =>
      window.matchMedia("(pointer: coarse)").matches ||
      window.innerWidth < 768,
    () => false
  );
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
  const threadsPaused = prefersReducedMotion || offscreen || lowEndDevice;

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

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setOffscreen(!entry.isIntersecting);
      },
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleContactClick = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} className="relative pt-4 sm:pt-8">
      {/* Dynamic React Bits Threads background (pauses when offscreen or reduced-motion) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-12 -bottom-10 -z-10 overflow-hidden [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_80%)] sm:-inset-x-12"
      >
        <Threads
          color={theme === "dark" ? "#b4b4c0" : "#3f3f46"}
          accentColor={theme === "dark" ? "#71717a" : "#71717a"}
          amplitude={0.9}
          distance={0.15}
          speed={0.55}
          opacity={theme === "dark" ? 0.38 : 0.22}
          lineCount={isMobile ? 20 : 36}
          paused={threadsPaused}
          enableMouseInteraction={!threadsPaused && !isMobile}
        />
      </div>

      {/* Unified Hero: ProfileCard + Editorial Summary (no duplicate card or repeated name) */}
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
        <div className="flex justify-center md:col-span-5 md:justify-start">
          <ProfileCard
            name={PROFILE.name}
            title={PROFILE.role}
            handle=""
            status={PROFILE.location}
            contactText="Contact"
            avatarUrl={avatarSrc ?? undefined}
            showUserInfo
            enableTilt={!lowEndDevice && !isMobile}
            theme={theme}
            onContactClick={handleContactClick}
            className="w-full max-w-[330px]"
          />
        </div>

        <div className="animate-focus-in space-y-5 md:col-span-7">
          <p className="text-xs font-medium text-muted-foreground sm:text-sm">
            {PROFILE.availability}
          </p>

          <div className="max-w-[58ch] space-y-3">
            <h1 className="text-xl font-medium leading-snug tracking-[-0.02em] text-foreground sm:text-2xl">
              {PROFILE.headline}
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              {PROFILE.bio}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1 text-sm">
            <a
              href="#work"
              className="inline-flex items-center rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background transition-opacity hover:opacity-85 sm:text-sm"
            >
              Selected work
            </a>
            <SocialIconLinks includeEmail />
          </div>
        </div>
      </div>
    </section>
  );
}
