"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  RotateCcw,
  X,
} from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

interface AssistantAction {
  label: string;
  href?: string;
  copyEmail?: boolean;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  actions?: AssistantAction[];
}

const STARTER_PROMPTS = [
  "Tell me about Inbox Unite",
  "What did Vansh do at OnePlay?",
  "How can I contact Vansh?",
];

const MAX_CHARS = 500;

export function PortfolioChat() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState("Searching portfolio…");
  const [error, setError] = useState<string | null>(null);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });
  const [justReplied, setJustReplied] = useState(false);
  const [copiedAction, setCopiedAction] = useState(false);

  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const botRef = useRef<HTMLButtonElement>(null);

  const isTyping = open && input.trim().length > 0 && !loading;

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const el = listRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, loading, open]);

  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => {
      setLoadingStage("Drafting response…");
    }, 900);
    return () => clearTimeout(timer);
  }, [loading]);

  // Subtle cursor-tracking gaze for the live mini character
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const btn = botRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const maxOffset = 2.6;
      const scale = Math.min(1, dist / 240);
      setGaze({
        x: (dx / dist) * maxOffset * scale,
        y: (dy / dist) * maxOffset * scale,
      });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  const handleAction = async (action: AssistantAction) => {
    if (action.copyEmail) {
      try {
        await navigator.clipboard.writeText(PROFILE.email);
        setCopiedAction(true);
        setTimeout(() => setCopiedAction(false), 2000);
      } catch {
        window.location.assign(PROFILE.links.email);
      }
      return;
    }
    if (action.href) {
      router.push(action.href);
    }
  };

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setError(null);
    const nextHistory = messages
      .slice(-6)
      .map(({ role, content }) => ({ role, content }));
    const userMsg: ChatMessage = { role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoadingStage("Searching portfolio…");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: nextHistory,
        }),
      });

      const data = (await res.json()) as {
        reply?: string;
        error?: string;
        actions?: AssistantAction[];
      };

      if (!res.ok) {
        setError(data.error ?? "Unable to get a response right now.");
        return;
      }

      if (data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.reply!,
            actions: data.actions,
          },
        ]);
        setJustReplied(true);
        setTimeout(() => setJustReplied(false), 1800);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const activeGaze = isTyping ? { x: 0, y: 2.1 } : gaze;
  const statusLabel = loading
    ? loadingStage
    : isTyping
      ? "Listening…"
      : justReplied
        ? "Ready to navigate"
        : "Projects, experience & contact";

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-5 sm:right-5">
      {open && (
        <section
          role="dialog"
          aria-label="Vansh's AI Assistant"
          className="animate-focus-in flex h-[470px] w-[calc(100vw-2.5rem)] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-border bg-surface/95 shadow-2xl backdrop-blur-xl sm:w-[400px]"
        >
          {/* Header with live reactive mini character */}
          <div className="flex items-center justify-between border-b border-dashed border-border px-4 py-3">
            <div className="flex items-center gap-2.5">
              <MiniCharacterAvatar
                thinking={loading}
                happy={justReplied || open}
                typing={isTyping}
                gaze={activeGaze}
                size="sm"
              />
              <div>
                <h2 className="text-sm font-semibold text-foreground">
                  Vansh&apos;s Assistant
                </h2>
                <p className="text-[11px] text-muted-foreground transition-all">
                  {statusLabel}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMessages([]);
                    setError(null);
                  }}
                  aria-label="Reset conversation"
                  title="Reset conversation"
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={listRef}
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm"
          >
            {messages.length === 0 ? (
              <div className="animate-focus-in space-y-3">
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Hi! I can explain Vansh&apos;s projects, jump you straight to
                  case studies, or share his contact details.
                </p>
                <div className="flex flex-col gap-2">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="w-fit cursor-pointer rounded-xl border border-border bg-background/80 px-3 py-1.5 text-left text-xs text-foreground/90 transition-all duration-200 hover:translate-x-0.5 hover:border-foreground/30 hover:bg-secondary"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg, idx) => (
                <div
                  key={`${msg.role}-${idx}`}
                  className={cn(
                    "animate-focus-in flex flex-col gap-2",
                    msg.role === "user" ? "items-end" : "items-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[86%] whitespace-pre-wrap rounded-2xl px-3.5 py-2 text-[13px] leading-relaxed",
                      msg.role === "user"
                        ? "bg-foreground text-background"
                        : "border border-border bg-background/85 text-foreground/90"
                    )}
                  >
                    {msg.content}
                  </div>

                  {msg.role === "assistant" &&
                    msg.actions &&
                    msg.actions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {msg.actions.map((action) => (
                          <button
                            key={action.label}
                            type="button"
                            onClick={() => void handleAction(action)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-border bg-background/90 px-2.5 py-1 text-[11px] font-medium text-foreground/90 transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/30 hover:bg-secondary"
                          >
                            {action.copyEmail ? (
                              copiedAction ? (
                                <>
                                  <Check className="h-3 w-3" aria-hidden="true" />
                                  Copied
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" aria-hidden="true" />
                                  {action.label}
                                </>
                              )
                            ) : (
                              <>
                                {action.label}
                                <ArrowUpRight
                                  className="h-3 w-3"
                                  aria-hidden="true"
                                />
                              </>
                            )}
                          </button>
                        ))}
                      </div>
                    )}
                </div>
              ))
            )}

            {loading && (
              <div className="animate-focus-in flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-2xl border border-border bg-background/85 px-3.5 py-2 text-xs text-muted-foreground">
                  <span className="h-1.5 w-1.5 animate-ping rounded-full bg-foreground/70" />
                  <span>{loadingStage}</span>
                </div>
              </div>
            )}

            {error && (
              <p className="rounded-xl border border-border bg-secondary/70 px-3 py-2 text-xs text-muted-foreground">
                {error}
              </p>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-dashed border-border p-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              maxLength={MAX_CHARS}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, OnePlay, or contact…"
              className="min-w-0 flex-1 rounded-xl border border-border bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:border-foreground/40 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-foreground text-background transition-all hover:scale-105 hover:opacity-85 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* Live Mini Character Trigger */}
      <div className="group/bot relative flex items-center gap-2.5">
        {!open && (
          <span
            aria-hidden="true"
            className="pointer-events-none hidden rounded-full border border-border bg-surface/90 px-3 py-1.5 text-xs font-medium text-foreground shadow-md backdrop-blur-md transition-all duration-200 sm:inline-block sm:translate-x-1 sm:opacity-0 sm:group-hover/bot:translate-x-0 sm:group-hover/bot:opacity-100"
          >
            Ask about Vansh
          </span>
        )}

        <button
          ref={botRef}
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Close portfolio assistant" : "Ask about Vansh"}
          className={cn(
            "animate-companion-float relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-2xl border border-border bg-surface/90 shadow-xl backdrop-blur-xl transition-transform duration-200 hover:scale-105 hover:border-foreground/30 active:scale-95 focus-visible:ring-2 focus-visible:ring-foreground",
            justReplied && "animate-companion-pop"
          )}
        >
          <MiniCharacterAvatar
            thinking={loading}
            happy={justReplied || open}
            typing={isTyping}
            gaze={activeGaze}
            size="md"
          />
        </button>
      </div>
    </div>
  );
}

function MiniCharacterAvatar({
  thinking,
  happy = false,
  typing = false,
  gaze,
  size = "md",
}: {
  thinking: boolean;
  happy?: boolean;
  typing?: boolean;
  gaze: { x: number; y: number };
  size?: "sm" | "md";
}) {
  const dim = size === "sm" ? "h-8 w-8" : "h-10 w-10";

  return (
    <svg
      viewBox="0 0 44 44"
      className={cn(dim, "shrink-0")}
      aria-hidden="true"
    >
      {/* Antenna */}
      <line
        x1="22"
        y1="4"
        x2="22"
        y2="9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        className="text-muted-foreground"
      />
      <circle
        cx="22"
        cy="3.5"
        r="2"
        className={cn(
          "transition-colors",
          thinking
            ? "fill-amber-400 animate-pulse"
            : typing
              ? "fill-foreground"
              : "fill-foreground/70"
        )}
      />

      {/* Head shell */}
      <rect
        x="6"
        y="9"
        width="32"
        height="27"
        rx="9"
        className="fill-secondary stroke-border"
        strokeWidth="1.5"
      />

      {/* Dark visor */}
      <rect
        x="10"
        y="14"
        width="24"
        height="15"
        rx="5.5"
        className="fill-zinc-950"
      />

      {/* Eyes: thinking / typing / happy / blinking + cursor tracking */}
      <g
        transform={`translate(${gaze.x.toFixed(2)}, ${gaze.y.toFixed(2)})`}
        className="transition-transform duration-150 ease-out"
      >
        {thinking ? (
          <>
            <circle cx="16.5" cy="21.5" r="1.6" className="fill-zinc-300 animate-pulse" />
            <circle cx="22" cy="21.5" r="1.6" className="fill-zinc-400 animate-pulse" />
            <circle cx="27.5" cy="21.5" r="1.6" className="fill-zinc-300 animate-pulse" />
          </>
        ) : typing ? (
          <g>
            <circle cx="16.8" cy="21.5" r="2.1" fill="#f4f4f5" />
            <circle cx="27.2" cy="21.5" r="2.1" fill="#f4f4f5" />
          </g>
        ) : happy ? (
          <>
            <path
              d="M14.5 22 Q17 19.2 19.5 22"
              fill="none"
              stroke="#f4f4f5"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M24.5 22 Q27 19.2 29.5 22"
              fill="none"
              stroke="#f4f4f5"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </>
        ) : (
          <g className="animate-companion-blink">
            <rect x="15" y="18.5" width="3.5" height="5.5" rx="1.75" fill="#f4f4f5" />
            <rect x="25.5" y="18.5" width="3.5" height="5.5" rx="1.75" fill="#f4f4f5" />
          </g>
        )}
      </g>

      {/* Subtle smile / status bar */}
      <path
        d="M18.5 32 Q22 33.8 25.5 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        className="text-muted-foreground/70"
      />
    </svg>
  );
}
