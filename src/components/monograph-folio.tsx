"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import {
  ArrowUpRight,
  Sun,
  Moon,
  Copy,
  Check,
  X,
  FileText,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const RESUME_URL =
  "https://drive.google.com/file/d/1igAq66nnOCZyX04BvIu5tZ3aCqWFmbkT/view?usp=drive_link";
const EMAIL = "purushothamgowda847@gmail.com";

const GITHUB_URL = "https://github.com/purushotham847";
const LINKEDIN_URL = "https://www.linkedin.com/in/purushotham-bm/";
const X_URL = "https://x.com/Purushotham_007";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--text))]/35 focus-visible:ring-offset-2 focus-visible:ring-offset-[rgb(var(--surface))]";

const iconButtonClass = `flex h-9 w-9 items-center justify-center rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] text-[rgb(var(--muted))] transition-colors hover:border-[rgb(var(--text))]/25 hover:text-[rgb(var(--text))] ${focusRing}`;

type TopicId = "all" | "dl" | "llm" | "backend" | "frontend";

const topics: { id: TopicId; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "dl", label: "Deep Learning" },
  { id: "llm", label: "LLMs & Agents" },
  { id: "backend", label: "Backend & APIs" },
  { id: "frontend", label: "Frontend" },
];

const experiences = [
  {
    role: "AI Engineer",
    company: "Sentius Technologies Pvt. Ltd",
    logo: "/company-logos/sentius.png",
    period: "Nov 2025 – Present",
    location: "Bengaluru",
    topics: ["dl", "llm", "backend"] as TopicId[],
    current: true,
    highlights: [
      "Contributing to end-to-end AI applications involving multimodal deep learning, LLM-powered agents, and Python backend services.",
      "Working across model inference pipelines, permission-aware LLM workflows, and full-stack integration.",
    ],
  },
  {
    role: "Software Developer Intern",
    company: "Defence Research and Development Organisation (DRDO)",
    logo: "/company-logos/drdo.jpg",
    period: "Sep 2024 – Jan 2025",
    location: "Bengaluru",
    topics: ["backend", "frontend"] as TopicId[],
    current: false,
    highlights: [
      "Built a secure, offline-capable Translation Management System using Django, PostgreSQL, and Tailwind CSS with role-based access.",
      "Created an admin interface for managing workflows and curating AI training datasets for underrepresented languages.",
    ],
  },
];

const projects = [
  {
    id: "welding",
    title: "AI Welding Assistant",
    subtitle: "Multimodal Defect Diagnosis",
    topics: ["dl", "llm", "backend"] as TopicId[],
    description:
      "7-class weld-defect diagnosis fusing sensor telemetry, arc audio, and weld video into a single decision via FastAPI.",
    highlights: [
      "Combined PyTorch TCN (sensor), fine-tuned AST (audio), and VideoMAE (video) models through a multimodal fusion head.",
      "Built a deterministic evidence engine (arc-on windowing, stability metrics, heat-input proxy) to ground model explanations.",
      "Integrated Gemini as a validated report narrator with an offline fallback writer.",
    ],
    tech: "PyTorch · VideoMAE · AST · FastAPI · Gemini",
  },
  {
    id: "market",
    title: "MarketTrendsInvest",
    subtitle: "Agentic Stock Research",
    topics: ["llm", "backend"] as TopicId[],
    description:
      "Multi-step financial research chatbot that decomposes complex queries, grounds answers in data, and forecasts price trends.",
    highlights: [
      "LangGraph state-machine routing (direct / research / reformat) with structured intent extraction for multi-hop queries.",
      "Anti-hallucination guardrails: dataset-first grounding, section-guided prompting, and provenance labels.",
      "VADER headline sentiment plus an ARIMA + GARCH pipeline reporting 68/95/99% confidence intervals.",
    ],
    tech: "LangGraph · FastAPI · NLTK · ARIMA/GARCH",
  },
  {
    id: "cardiac",
    title: "Cardiac MRI Analyzer",
    subtitle: "3D Segmentation + Classifier",
    topics: ["dl", "backend"] as TopicId[],
    description:
      "End-to-end cardiac MRI pipeline that segments heart structures in 3D, derives clinical indicators, and predicts 5 conditions.",
    highlights: [
      "Trained a 3D U-Net (MONAI, PyTorch) on the ACDC dataset to segment RV, LV, and myocardium with Dice loss.",
      "Derived a 14-feature diagnostic vector from ejection fraction, stroke volume, myocardial mass, and BSA.",
      "500-tree Random Forest reaching 0.84 test accuracy across 5 conditions, served via FastAPI with overlays and reports.",
    ],
    tech: "MONAI · PyTorch · scikit-learn · FastAPI",
  },
  {
    id: "hrms",
    title: "HRMS / EMS",
    subtitle: "AI HR Assistant + Recruitment",
    topics: ["llm", "backend", "frontend"] as TopicId[],
    description:
      "Multi-tenant HR platform with a permission-aware LLM assistant and AI-driven recruitment pipeline on Django REST and React.",
    highlights: [
      "Permission-aware LLM assistant with a ~68-tool registry and a two-layer permission gateway (role + JWT claims).",
      "Hybrid regex + LLM intent classifier (~49 intents) with a multi-provider LLM interface (Ollama, Groq, Cerebras).",
      "Candidate sourcing with hybrid skill matching and ranked results streamed over Server-Sent Events.",
    ],
    tech: "Django REST · PostgreSQL · React · LLM Tool-Calling",
  },
  {
    id: "chat",
    title: "Generative AI Chat System",
    subtitle: "LLM-Powered Full-Stack App",
    topics: ["llm", "backend", "frontend"] as TopicId[],
    description:
      "Chat application with a Spring Boot backend integrating LLM APIs for query processing and secure user authentication.",
    highlights: [
      "Spring Boot backend integrating LLM APIs for response generation and secure authentication.",
      "RESTful services powering a responsive React + Tailwind chat frontend.",
    ],
    tech: "Java · Spring Boot · REST APIs · React · PostgreSQL",
  },
  {
    id: "tms",
    title: "Translation Management System",
    subtitle: "Secure Django Workflow Platform · DRDO",
    topics: ["backend", "frontend"] as TopicId[],
    description:
      "Offline-capable Django + PostgreSQL workflow platform for translation review and underrepresented-language dataset curation.",
    highlights: [
      "Role-based access for translators and reviewers with job allocation and real-time progress tracking.",
      "Admin interface for data management, supporting dataset creation for underrepresented languages.",
    ],
    tech: "Django · PostgreSQL · Tailwind CSS",
  },
];

const stackRows: { label: string; topic: TopicId; items: string }[] = [
  {
    label: "Deep Learning",
    topic: "dl",
    items: "PyTorch · MONAI · Hugging Face · Scikit-learn · XGBoost · VideoMAE · AST",
  },
  {
    label: "LLMs & Agents",
    topic: "llm",
    items: "LangGraph · LangChain · RAG · AI Agents · Tool-Calling · Prompt Engineering · MCP",
  },
  {
    label: "Backend & Data",
    topic: "backend",
    items: "Python · FastAPI · Django · Django REST · PostgreSQL · MySQL · Spring Boot",
  },
  {
    label: "Frontend",
    topic: "frontend",
    items: "Next.js · React · TypeScript · JavaScript · Tailwind CSS · HTML5",
  },
];

function SectionHeader({
  index,
  title,
  meta,
}: {
  index: string;
  title: string;
  meta?: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <h2 className="flex items-baseline gap-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[rgb(var(--muted))] sm:text-xs">
        <span className="font-mono text-[10px] tracking-normal opacity-50">
          {index}
        </span>
        {title}
      </h2>
      {meta && (
        <span className="font-mono text-[10px] text-[rgb(var(--muted))] sm:text-[11px]">
          {meta}
        </span>
      )}
    </div>
  );
}

export default function MonographFolio() {
  const [activeTopic, setActiveTopic] = useState<TopicId>("all");
  const [imageOpen, setImageOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const photoButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!imageOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setImageOpen(false);
        photoButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [imageOpen]);

  const closeImage = () => {
    setImageOpen(false);
    photoButtonRef.current?.focus();
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const isHighlighted = (itemTopics: TopicId[]) =>
    activeTopic === "all" || itemTopics.includes(activeTopic);

  const matchingProjectsCount = projects.filter((p) =>
    isHighlighted(p.topics)
  ).length;

  return (
    <div
      id="top"
      className="relative min-h-screen overflow-x-clip bg-[rgb(var(--bg))] px-3 py-5 text-[rgb(var(--text))] sm:px-6 sm:py-12"
    >
      <a
        href="#main"
        className={`sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[rgb(var(--text))] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[rgb(var(--bg))] ${focusRing}`}
      >
        Skip to content
      </a>
      <div
        aria-hidden
        className="bg-paper-grid pointer-events-none fixed inset-0 -z-10"
      />

      <div className="relative mx-auto max-w-3xl overflow-hidden rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-5 shadow-[0_30px_80px_-45px_rgba(0,0,0,0.35)] sm:rounded-3xl sm:p-10">
        <div
          aria-hidden
          className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[rgb(var(--text))] to-transparent opacity-25"
        />

        {/* Header */}
        <header className="flex flex-col gap-5 border-b border-[rgb(var(--border))] pb-8 md:flex-row md:items-start md:justify-between md:gap-6">
          <div className="flex items-center gap-3.5 sm:gap-4">
            <button
              ref={photoButtonRef}
              type="button"
              onClick={() => setImageOpen(true)}
              aria-label="Enlarge profile photo"
              className={`group relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] shadow-sm transition-transform duration-200 hover:scale-[1.03] sm:h-20 sm:w-20 md:h-24 md:w-24 ${focusRing}`}
            >
              <Image
                src={`${basePath}/myImages/img-2.jpeg`}
                alt="Purushotham BM"
                fill
                priority
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 64px, (max-width: 768px) 80px, 96px"
              />
            </button>
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[rgb(var(--muted))] sm:text-[11px]">
                Full Stack AI Engineer
              </p>
              <h1 className="mt-1.5 text-xl font-semibold tracking-tight min-[400px]:text-2xl md:text-[1.75rem]">
                Purushotham BM
              </h1>
              <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-[rgb(var(--muted))] sm:text-sm">
                <MapPin className="h-3.5 w-3.5" />
                Bengaluru, India
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-xl bg-[rgb(var(--text))] px-3.5 py-2 text-xs font-medium text-[rgb(var(--bg))] transition-opacity hover:opacity-85 sm:text-sm ${focusRing}`}
            >
              <FileText className="h-3.5 w-3.5" />
              Resume
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
              className={iconButtonClass}
            >
              <FaGithub className="h-3.5 w-3.5" />
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
              className={iconButtonClass}
            >
              <FaLinkedinIn className="h-3.5 w-3.5" />
            </a>
            <a
              href={X_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X profile"
              title="X"
              className={iconButtonClass}
            >
              <FaXTwitter className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
              aria-label="Toggle color theme"
              title="Toggle color theme"
              className={iconButtonClass}
            >
              <Sun className="hidden h-4 w-4 dark:block" />
              <Moon className="h-4 w-4 dark:hidden" />
            </button>
          </div>
        </header>

        {/* Intro + Focus Filter */}
        <section className="border-b border-[rgb(var(--border))] py-7 sm:py-8">
          <p className="text-balance text-base leading-relaxed tracking-tight sm:text-[1.3rem] sm:leading-[1.65]">
            I build end-to-end AI applications—from multimodal deep learning and
            agentic LLM workflows to the{" "}
            <span className="font-serif italic">
              backend and frontend systems
            </span>{" "}
            that run them in production.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-[rgb(var(--muted))] sm:text-xs">
            <span className="inline-flex items-center gap-2 rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--card))] px-3 py-1 font-mono text-[10px] uppercase tracking-wider">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              AI Engineer @ Sentius Technologies
            </span>
            <span className="font-mono">Multimodal · LLMs · Full-stack</span>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
            <div
              role="group"
              aria-label="Filter by focus area"
              className="flex flex-wrap items-center gap-2"
            >
              <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[rgb(var(--muted))]">
                Focus
              </span>
              {topics.map((topic) => {
                const active = activeTopic === topic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveTopic(topic.id)}
                    className={`rounded-full border px-3 py-1 text-xs transition-colors ${focusRing} ${
                      active
                        ? "border-[rgb(var(--text))] bg-[rgb(var(--text))] font-medium text-[rgb(var(--bg))]"
                        : "border-[rgb(var(--border))] text-[rgb(var(--muted))] hover:border-[rgb(var(--text))]/25 hover:text-[rgb(var(--text))]"
                    }`}
                  >
                    {topic.label}
                  </button>
                );
              })}
            </div>

            {activeTopic !== "all" && (
              <span
                aria-live="polite"
                className="font-mono text-[11px] text-[rgb(var(--muted))]"
              >
                {matchingProjectsCount} matching{" "}
                {matchingProjectsCount === 1 ? "project" : "projects"}
              </span>
            )}
          </div>
        </section>

        <main id="main" tabIndex={-1} className="focus:outline-none">
          {/* Experience */}
          <section className="py-7 sm:py-8">
            <SectionHeader
              index="01"
              title="Experience"
              meta={`${experiences.length} roles`}
            />

            <div className="mt-6 space-y-7">
              {experiences.map((exp) => {
                const highlighted = isHighlighted(exp.topics);
                return (
                  <article
                    key={exp.company}
                    className={`transition-all duration-200 ${
                      highlighted ? "opacity-100" : "opacity-40"
                    } ${
                      activeTopic !== "all" && highlighted
                        ? "border-l-2 border-[rgb(var(--text))] pl-4"
                        : ""
                    }`}
                  >
                    <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                      <div className="flex items-start gap-3.5">
                        <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-[rgb(var(--border))] bg-white p-1.5 shadow-sm sm:h-11 sm:w-11">
                          <Image
                            src={`${basePath}${exp.logo}`}
                            alt={`${exp.company} logo`}
                            fill
                            className="object-contain p-0.5"
                            sizes="44px"
                          />
                        </span>
                        <div>
                          <h3 className="text-sm font-semibold sm:text-base">
                            {exp.role}
                          </h3>
                          <p className="mt-0.5 text-xs leading-relaxed text-[rgb(var(--muted))] sm:text-sm">
                            {exp.company}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pl-[3.375rem] font-mono text-[11px] text-[rgb(var(--muted))] sm:pl-[3.625rem] md:justify-end md:pl-0">
                        <span className="inline-flex items-center gap-1.5">
                          {exp.current && (
                            <span className="relative flex h-1.5 w-1.5">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            </span>
                          )}
                          {exp.period}
                        </span>
                        <span
                          aria-hidden
                          className="hidden h-3 w-px bg-[rgb(var(--border))] sm:block"
                        />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    <ul className="mt-3.5 space-y-2 md:pl-[3.625rem]">
                      {exp.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex gap-2.5 text-[13px] leading-relaxed text-[rgb(var(--muted))] sm:text-sm"
                        >
                          <span
                            aria-hidden
                            className="mt-[0.5rem] h-1 w-1 shrink-0 rounded-full bg-[rgb(var(--muted))]"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Projects */}
          <section className="border-t border-[rgb(var(--border))] py-7 sm:py-8">
            <SectionHeader
              index="02"
              title="Selected Work"
              meta={`${projects.length} projects`}
            />

            <div className="mt-4 space-y-2">
              {projects.map((project, index) => {
                const highlighted = isHighlighted(project.topics);
                return (
                  <article
                    key={project.id}
                    className={`group -mx-3 rounded-2xl p-3 transition-all duration-200 hover:bg-[rgb(var(--card))] ${
                      highlighted ? "opacity-100" : "opacity-40"
                    } ${
                      activeTopic !== "all" && highlighted
                        ? "border-l-2 border-[rgb(var(--text))] pl-4"
                        : ""
                    }`}
                  >
                    <div className="flex gap-2.5 sm:gap-3.5">
                      <span className="pt-0.5 font-mono text-[10px] leading-6 text-[rgb(var(--muted))] sm:text-[11px]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <h3 className="text-sm font-semibold sm:text-base">
                            {project.title}
                          </h3>
                          <span className="font-serif text-sm italic text-[rgb(var(--muted))] sm:text-base">
                            — {project.subtitle}
                          </span>
                        </div>

                        <p className="mt-1.5 text-[13px] leading-relaxed text-[rgb(var(--muted))] sm:text-sm">
                          {project.description}
                        </p>

                        <ul className="mt-3 space-y-2 border-l border-[rgb(var(--border))] pl-3 sm:pl-3.5">
                          {project.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="text-[13px] leading-relaxed text-[rgb(var(--muted))] sm:text-sm"
                            >
                              {highlight}
                            </li>
                          ))}
                        </ul>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {project.tech.split(" · ").map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-[rgb(var(--border))] bg-[rgb(var(--card))] px-2 py-0.5 font-mono text-[10px] text-[rgb(var(--muted))]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Skills */}
          <section className="border-t border-[rgb(var(--border))] py-7 sm:py-8">
            <SectionHeader index="03" title="Skills & Stack" meta="Toolkit" />

            <div className="mt-5 divide-y divide-[rgb(var(--border))]">
              {stackRows.map((row) => {
                const highlighted = isHighlighted([row.topic]);
                return (
                  <div
                    key={row.label}
                    className={`grid gap-2 py-3.5 transition-opacity duration-200 sm:grid-cols-12 sm:items-start sm:gap-4 ${
                      highlighted ? "opacity-100" : "opacity-40"
                    }`}
                  >
                    <span className="flex items-center gap-2 text-xs font-medium sm:col-span-3">
                      <span
                        aria-hidden
                        className="h-1 w-1 shrink-0 rounded-full bg-[rgb(var(--muted))]"
                      />
                      {row.label}
                    </span>
                    <div className="flex flex-wrap gap-1.5 sm:col-span-9">
                      {row.items.split(" · ").map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-[rgb(var(--border))] bg-[rgb(var(--card))] px-2 py-1 font-mono text-[10px] text-[rgb(var(--muted))]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </main>

        {/* Contact Footer */}
        <footer className="border-t border-[rgb(var(--border))] pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm">
              <div className="flex items-center gap-1.5">
                <a
                  href={`mailto:${EMAIL}`}
                  className={`inline-flex items-center gap-1.5 rounded font-medium hover:underline ${focusRing}`}
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[rgb(var(--muted))]" />
                  <span className="break-all">{EMAIL}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={copied ? "Email copied" : "Copy email address"}
                  title={copied ? "Copied!" : "Copy email"}
                  className={`rounded p-1 text-[rgb(var(--muted))] transition-colors hover:text-[rgb(var(--text))] ${focusRing}`}
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
                <span aria-live="polite" className="sr-only">
                  {copied ? "Email copied to clipboard" : ""}
                </span>
              </div>
              <a
                href="tel:+917204144705"
                className={`inline-flex items-center gap-1.5 rounded text-[rgb(var(--muted))] transition-colors hover:text-[rgb(var(--text))] ${focusRing}`}
              >
                <Phone className="h-3.5 w-3.5" />
                <span>+91 7204144705</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[rgb(var(--muted))]">
              <p>© {new Date().getFullYear()} Purushotham BM</p>
              <a
                href="#top"
                className={`rounded transition-colors hover:text-[rgb(var(--text))] ${focusRing}`}
              >
                Back to top ↑
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* Enlarged Photo Lightbox */}
      {imageOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={closeImage}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged profile photo"
            className="relative flex max-h-[92vh] w-full max-w-sm flex-col overflow-hidden rounded-3xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeImage}
              autoFocus
              aria-label="Close photo"
              className={`absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/75 ${focusRing}`}
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[4/5] max-h-[68vh] min-h-0 w-full overflow-hidden rounded-2xl bg-[rgb(var(--card))]">
              <Image
                src={`${basePath}/myImages/img-2.jpeg`}
                alt="Purushotham BM"
                fill
                className="object-cover"
                sizes="384px"
              />
            </div>

            <div className="flex items-center justify-between px-3 py-2.5 text-xs text-[rgb(var(--muted))]">
              <span className="font-medium text-[rgb(var(--text))]">
                Purushotham BM
              </span>
              <span>Full Stack AI Engineer</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
