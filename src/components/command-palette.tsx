"use client";

import { useEffect, useMemo, useState } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  ArrowRight,
  Copy,
  Check,
  FileText,
  Sun,
  Moon,
  X,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

interface CommandItem {
  id: string;
  label: string;
  group: "Navigate" | "Projects" | "Actions";
  hint?: string;
  onSelect: () => void;
}

const RESUME_URL =
  "https://drive.google.com/file/d/1igAq66nnOCZyX04BvIu5tZ3aCqWFmbkT/view?usp=drive_link";
const EMAIL = "purushothamgowda847@gmail.com";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          if (!prev) setActiveIndex(0);
          return !prev;
        });
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const onOpenEvent = () => {
      setActiveIndex(0);
      setOpen(true);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, []);

  const items: CommandItem[] = useMemo(() => {
    const jumpTo = (id: string) => {
      setOpen(false);
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: "smooth" });
    };

    return [
      {
        id: "nav-about",
        label: "About",
        group: "Navigate",
        hint: "#about",
        onSelect: () => jumpTo("about"),
      },
      {
        id: "nav-experience",
        label: "Experience",
        group: "Navigate",
        hint: "#experience",
        onSelect: () => jumpTo("experience"),
      },
      {
        id: "nav-skills",
        label: "Skills & Stack",
        group: "Navigate",
        hint: "#skills",
        onSelect: () => jumpTo("skills"),
      },
      {
        id: "nav-projects",
        label: "Selected Work",
        group: "Navigate",
        hint: "#projects",
        onSelect: () => jumpTo("projects"),
      },
      {
        id: "nav-contact",
        label: "Contact",
        group: "Navigate",
        hint: "#contact",
        onSelect: () => jumpTo("contact"),
      },
      {
        id: "proj-welding",
        label: "AI Welding Assistant",
        group: "Projects",
        hint: "Multimodal Fusion",
        onSelect: () => jumpTo("projects"),
      },
      {
        id: "proj-market",
        label: "MarketTrendsInvest",
        group: "Projects",
        hint: "LangGraph + ARIMA",
        onSelect: () => jumpTo("projects"),
      },
      {
        id: "proj-cardiac",
        label: "Cardiac MRI Analyzer",
        group: "Projects",
        hint: "3D U-Net · MONAI",
        onSelect: () => jumpTo("projects"),
      },
      {
        id: "proj-hrms",
        label: "HRMS / EMS",
        group: "Projects",
        hint: "68-Tool LLM Gateway",
        onSelect: () => jumpTo("projects"),
      },
      {
        id: "act-email",
        label: copiedEmail ? "Email Copied!" : "Copy Email Address",
        group: "Actions",
        hint: EMAIL,
        onSelect: async () => {
          await navigator.clipboard.writeText(EMAIL);
          setCopiedEmail(true);
          setTimeout(() => setCopiedEmail(false), 1800);
        },
      },
      {
        id: "act-resume",
        label: "Open Resume",
        group: "Actions",
        hint: "Google Drive",
        onSelect: () => {
          window.open(RESUME_URL, "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      {
        id: "act-github",
        label: "Open GitHub",
        group: "Actions",
        hint: "@purushotham847",
        onSelect: () => {
          window.open(
            "https://github.com/purushotham847",
            "_blank",
            "noopener,noreferrer"
          );
          setOpen(false);
        },
      },
      {
        id: "act-linkedin",
        label: "Open LinkedIn",
        group: "Actions",
        hint: "purushotham-bm",
        onSelect: () => {
          window.open(
            "https://www.linkedin.com/in/purushotham-bm/",
            "_blank",
            "noopener,noreferrer"
          );
          setOpen(false);
        },
      },
      {
        id: "act-theme",
        label: `Switch to ${resolvedTheme === "dark" ? "Light" : "Dark"} Mode`,
        group: "Actions",
        onSelect: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          setOpen(false);
        },
      },
    ];
  }, [copiedEmail, resolvedTheme, setTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint?.toLowerCase().includes(q)
    );
  }, [items, query]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].onSelect();
    }
  };

  const renderIcon = (id: string) => {
    if (id === "act-email") {
      return copiedEmail ? (
        <Check className="h-3.5 w-3.5 text-[rgb(var(--accent))]" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      );
    }
    if (id === "act-resume") return <FileText className="h-3.5 w-3.5" />;
    if (id === "act-github") return <FaGithub className="h-3.5 w-3.5" />;
    if (id === "act-linkedin") return <FaLinkedin className="h-3.5 w-3.5" />;
    if (id === "act-theme") {
      return resolvedTheme === "dark" ? (
        <Sun className="h-3.5 w-3.5" />
      ) : (
        <Moon className="h-3.5 w-3.5" />
      );
    }
    return <ArrowRight className="h-3.5 w-3.5" />;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-20 backdrop-blur-sm sm:pt-28"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] shadow-2xl"
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[rgb(var(--border))] px-4 py-3">
              <Search className="h-4 w-4 text-[rgb(var(--muted))]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a command or search..."
                className="w-full bg-transparent text-sm text-[rgb(var(--text))] placeholder:text-[rgb(var(--muted))] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md p-1 text-[rgb(var(--muted))] hover:text-[rgb(var(--text))]"
                aria-label="Close command palette"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-xs text-[rgb(var(--muted))]">
                  No matching commands.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.onSelect}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                        isActive
                          ? "bg-[rgb(var(--card))] text-[rgb(var(--text))]"
                          : "text-[rgb(var(--muted))] hover:bg-[rgb(var(--card))/0.6]"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={
                            isActive
                              ? "text-[rgb(var(--accent))]"
                              : "text-[rgb(var(--muted))]"
                          }
                        >
                          {renderIcon(item.id)}
                        </span>
                        <span className="font-medium text-[rgb(var(--text))]">
                          {item.label}
                        </span>
                      </span>
                      <span className="font-mono text-[11px] text-[rgb(var(--muted))]">
                        {item.hint ?? item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[rgb(var(--border))] px-4 py-2 font-mono text-[10px] text-[rgb(var(--muted))]">
              <span>↑↓ navigate · ↵ select</span>
              <span>esc close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
