"use client";

import { useTheme } from "next-themes";
import { ArrowUpRight, Sun, Moon } from "lucide-react";

const RESUME_URL =
  "https://drive.google.com/file/d/1igAq66nnOCZyX04BvIu5tZ3aCqWFmbkT/view?usp=drive_link";

const sectionLinks = [
  { label: "Selected Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills & Stack", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Intro() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <aside
      id="intro"
      className="pt-12 pb-12 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:py-16"
    >
      <div>
        <p className="text-sm text-[rgb(var(--muted))]">
          Full Stack AI Engineer · Bengaluru
        </p>

        <h1 className="mt-2.5 text-3xl font-semibold tracking-tight text-[rgb(var(--text))] sm:text-5xl lg:text-4xl xl:text-5xl">
          Purushotham BM
        </h1>

        <p className="mt-5 max-w-md text-sm leading-relaxed text-[rgb(var(--muted))] sm:text-base">
          I build end-to-end AI applications—from multimodal deep learning and
          agentic LLM workflows to the backend and frontend systems that run
          them in production.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-4 text-sm">
          <a
            href="#projects"
            className="rounded-lg bg-[rgb(var(--text))] px-4 py-2 font-medium text-[rgb(var(--bg))] transition-opacity hover:opacity-85 lg:hidden"
          >
            Selected Work
          </a>

          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[rgb(var(--text))] underline decoration-[rgb(var(--border))] underline-offset-4 transition-colors hover:decoration-[rgb(var(--text))]"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <a
            href="https://github.com/purushotham847"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[rgb(var(--muted))] transition-colors hover:text-[rgb(var(--text))]"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/purushotham-bm/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[rgb(var(--muted))] transition-colors hover:text-[rgb(var(--text))]"
          >
            LinkedIn
          </a>
        </div>

        {/* Desktop Rail Navigation */}
        <nav aria-label="Sections" className="mt-12 hidden lg:block">
          <ul className="space-y-2.5">
            {sectionLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group inline-flex items-center gap-3 text-sm text-[rgb(var(--muted))] transition-colors hover:text-[rgb(var(--text))]"
                >
                  <span className="h-px w-5 bg-[rgb(var(--border))] transition-all duration-200 group-hover:w-9 group-hover:bg-[rgb(var(--text))]" />
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Desktop Footer Controls */}
      <div className="hidden items-center justify-between border-t border-[rgb(var(--border))] pt-6 lg:flex">
        <span className="text-xs text-[rgb(var(--muted))]">
          purushothamgowda847@gmail.com
        </span>

        <button
          type="button"
          onClick={() =>
            setTheme(resolvedTheme === "dark" ? "light" : "dark")
          }
          aria-label="Toggle color theme"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[rgb(var(--border))] text-[rgb(var(--muted))] transition-colors hover:text-[rgb(var(--text))]"
        >
          <Sun className="hidden h-4 w-4 dark:block" />
          <Moon className="h-4 w-4 dark:hidden" />
        </button>
      </div>
    </aside>
  );
}
