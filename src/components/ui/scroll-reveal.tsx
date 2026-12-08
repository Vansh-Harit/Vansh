"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function ScrollReveal({
  children,
  className,
  delayMs = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const inView = () => {
      const rect = el.getBoundingClientRect();
      return rect.top <= window.innerHeight * 1.05;
    };

    if (inView()) {
      setHidden(false);
      setVisible(true);
      return;
    }

    setHidden(true);
    setVisible(false);

    const reveal = () => {
      setVisible(true);
      setHidden(false);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || inView()) {
          reveal();
          observer.disconnect();
          window.removeEventListener("scroll", onScroll);
        }
      },
      { threshold: 0 }
    );

    const onScroll = () => {
      if (inView()) {
        reveal();
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };

    observer.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const isRevealed = visible || !hidden;

  return (
    <div
      ref={ref}
      style={{ transitionDelay: isRevealed && delayMs ? `${delayMs}ms` : "0ms" }}
      className={cn(
        "transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
        isRevealed ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
        className
      )}
    >
      {children}
    </div>
  );
}
