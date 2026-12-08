"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { GitHubCalendar } from "react-github-calendar";

interface ContributionHeatmapProps {
  username: string;
}

const emptySubscribe = () => () => {};

export function ContributionHeatmap({ username }: ContributionHeatmapProps) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [colorScheme, setColorScheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const syncTheme = () => {
      setColorScheme(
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

  return (
    <div className="w-full overflow-x-auto pb-1 [scrollbar-width:thin]">
      <div className="min-w-[680px]">
        {mounted ? (
          <GitHubCalendar
            username={username}
            colorScheme={colorScheme}
            blockSize={11}
            blockMargin={4}
            blockRadius={2}
            fontSize={12}
            tooltips={{
              activity: {
                text: (a) =>
                  `${a.count} contribution${a.count === 1 ? "" : "s"} on ${a.date}`,
              },
            }}
            theme={{
              light: ["#ededf0", "#d4d4d8", "#a1a1aa", "#52525b", "#18181b"],
              dark: ["#18181c", "#27272e", "#52525b", "#a1a1aa", "#f4f4f6"],
            }}
          />
        ) : (
          <div
            aria-hidden="true"
            className="h-[146px] w-full animate-pulse rounded-lg bg-secondary/50"
          />
        )}
      </div>
    </div>
  );
}
