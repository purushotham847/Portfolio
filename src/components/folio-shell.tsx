"use client";

import { useState } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { ArrowUpRight, Sun, Moon } from "lucide-react";
import Projects from "@/components/projects";
import Experience from "@/components/experience";
import Skills from "@/components/skills";
import AboutSection from "@/components/about";
import Footer from "@/components/contact-footer";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const RESUME_URL =
  "https://drive.google.com/file/d/1igAq66nnOCZyX04BvIu5tZ3aCqWFmbkT/view?usp=drive_link";

type TabId = "work" | "experience" | "about" | "contact";

const tabs: { id: TabId; label: string }[] = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About & Stack" },
  { id: "contact", label: "Contact" },
];

export default function FolioShell() {
  const [activeTab, setActiveTab] = useState<TabId>("work");
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <div className="min-h-screen bg-[rgb(var(--bg))] text-[rgb(var(--text))]">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
        {/* Compact Identity Header */}
        <header className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--card))]">
              <Image
                src={`${basePath}/myImages/img-2.jpeg`}
                alt="Purushotham BM"
                fill
                className="object-cover"
                sizes="56px"
                priority
              />
            </div>

            <div>
              <h1 className="text-xl font-semibold tracking-tight text-[rgb(var(--text))] sm:text-2xl">
                Purushotham BM
              </h1>
              <p className="text-sm text-[rgb(var(--muted))]">
                Full Stack AI Engineer · Bengaluru
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] px-3 py-1.5 font-medium text-[rgb(var(--text))] transition-colors hover:border-[rgb(var(--text))/0.3]"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <a
              href="https://github.com/purushotham847"
              target="_blank"
              rel="noopener noreferrer"
              className="px-1.5 py-1.5 text-[rgb(var(--muted))] transition-colors hover:text-[rgb(var(--text))]"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/purushotham-bm/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-1.5 py-1.5 text-[rgb(var(--muted))] transition-colors hover:text-[rgb(var(--text))]"
            >
              LinkedIn
            </a>

            <button
              type="button"
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
              aria-label="Toggle color theme"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] text-[rgb(var(--muted))] transition-colors hover:text-[rgb(var(--text))]"
            >
              <Sun className="hidden h-4 w-4 dark:block" />
              <Moon className="h-4 w-4 dark:hidden" />
            </button>
          </div>
        </header>

        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[rgb(var(--muted))] sm:text-base">
          Building end-to-end AI applications—from multimodal deep learning and
          agentic LLM workflows to the backend and frontend systems that run
          them in production.
        </p>

        {/* Segmented Tab Bar */}
        <nav
          aria-label="Portfolio sections"
          className="mt-8 flex items-center gap-1 overflow-x-auto border-b border-[rgb(var(--border))]"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative shrink-0 px-3.5 py-2.5 text-sm transition-colors ${
                  isActive
                    ? "font-medium text-[rgb(var(--text))]"
                    : "text-[rgb(var(--muted))] hover:text-[rgb(var(--text))]"
                }`}
              >
                {tab.label}
                {isActive && (
                  <motion.span
                    layoutId="folioActiveTab"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-[rgb(var(--text))]"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Active Tab Content */}
        <main className="pt-8">
          {activeTab === "work" && <Projects />}

          {activeTab === "experience" && (
            <div className="[&>section]:border-t-0 [&>section]:py-0">
              <Experience />
            </div>
          )}

          {activeTab === "about" && (
            <div className="space-y-12 [&>section]:border-t-0 [&>section]:py-0">
              <AboutSection />
              <div className="border-t border-[rgb(var(--border))] pt-10 [&>section]:border-t-0 [&>section]:py-0">
                <Skills />
              </div>
            </div>
          )}

          {activeTab === "contact" && (
            <div className="[&>footer]:border-t-0 [&>footer]:py-0">
              <Footer />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
