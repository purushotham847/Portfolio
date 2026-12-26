"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { ArrowUpRight, Sun, Moon, Copy, Check, X } from "lucide-react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const RESUME_URL =
  "https://drive.google.com/file/d/1igAq66nnOCZyX04BvIu5tZ3aCqWFmbkT/view?usp=drive_link";
const EMAIL = "purushothamgowda847@gmail.com";

interface DetailModalData {
  eyebrow: string;
  title: string;
  subtitle?: string;
  logo?: string;
  description?: string;
  highlights: string[];
  tech?: string[];
}

const projects = [
  {
    id: "welding",
    title: "AI Welding Assistant",
    subtitle: "Multimodal Defect Diagnosis",
    summary:
      "7-class weld-defect diagnosis fusing sensor, audio, and video signals via FastAPI.",
    highlights: [
      "Combined PyTorch TCN (sensor), fine-tuned AST (audio), and VideoMAE (video) models through a multimodal fusion head.",
      "Built a deterministic evidence engine (arc-on windowing, stability metrics, heat-input proxy) to ground model explanations.",
      "Integrated Gemini as a validated report narrator with an offline fallback writer.",
    ],
    tech: ["PyTorch", "VideoMAE", "AST", "FastAPI", "Gemini"],
    span: "md:col-span-6",
  },
  {
    id: "market",
    title: "MarketTrendsInvest",
    subtitle: "Agentic Stock Research",
    summary:
      "Multi-step financial research chatbot with LangGraph routing and ARIMA + GARCH forecasts.",
    highlights: [
      "LangGraph state-machine routing (direct / research / reformat) with structured intent extraction for multi-hop queries.",
      "Anti-hallucination guardrails: dataset-first grounding, section-guided prompting, and provenance labels.",
      "VADER headline sentiment plus an ARIMA + GARCH pipeline reporting 68/95/99% confidence intervals.",
    ],
    tech: ["LangGraph", "FastAPI", "NLTK", "ARIMA/GARCH"],
    span: "md:col-span-6",
  },
  {
    id: "cardiac",
    title: "Cardiac MRI Analyzer",
    subtitle: "3D Segmentation + Classifier",
    summary:
      "3D U-Net (MONAI) heart segmentation and 5-class cardiac condition classifier.",
    highlights: [
      "Trained a 3D U-Net (MONAI, PyTorch) on the ACDC dataset to segment RV, LV, and myocardium with Dice loss.",
      "Derived a 14-feature diagnostic vector from ejection fraction, stroke volume, myocardial mass, and BSA.",
      "500-tree Random Forest reaching 0.84 test accuracy across 5 conditions, served via FastAPI with overlays and reports.",
    ],
    tech: ["MONAI", "PyTorch", "scikit-learn", "FastAPI"],
    span: "md:col-span-6 lg:col-span-3",
  },
  {
    id: "hrms",
    title: "HRMS / EMS",
    subtitle: "AI HR Assistant + Recruitment",
    summary:
      "Multi-tenant HR platform with a ~68-tool permission-aware LLM assistant.",
    highlights: [
      "Permission-aware LLM assistant with a ~68-tool registry and a two-layer permission gateway (role + JWT claims).",
      "Hybrid regex + LLM intent classifier (~49 intents) with a multi-provider LLM interface (Ollama, Groq, Cerebras).",
      "Candidate sourcing with hybrid skill matching and ranked results streamed over Server-Sent Events.",
    ],
    tech: ["Django REST", "PostgreSQL", "React", "LLM Tool-Calling"],
    span: "md:col-span-6 lg:col-span-3",
  },
  {
    id: "chat",
    title: "Generative AI Chat System",
    subtitle: "LLM-Powered Full-Stack App",
    summary:
      "Spring Boot + React chat application integrating LLM APIs with secure auth.",
    highlights: [
      "Spring Boot backend integrating LLM APIs for response generation and secure authentication.",
      "RESTful services powering a responsive React + Tailwind chat frontend.",
    ],
    tech: ["Java", "Spring Boot", "REST APIs", "React", "PostgreSQL"],
    span: "md:col-span-6 lg:col-span-3",
  },
  {
    id: "tms",
    title: "Translation Management System",
    subtitle: "Secure Django Platform · DRDO",
    summary:
      "Offline-capable translation workflow system built during an internship at DRDO.",
    highlights: [
      "Role-based access for translators and reviewers with job allocation and real-time progress tracking.",
      "Admin interface for data management, supporting dataset creation for underrepresented languages.",
    ],
    tech: ["Django", "PostgreSQL", "Tailwind CSS"],
    span: "md:col-span-6 lg:col-span-3",
  },
];

const experiences = [
  {
    role: "AI Engineer",
    company: "Sentius Technologies Pvt. Ltd",
    logo: "/company-logos/sentius.png",
    period: "Nov 2025 – Present",
    location: "Bengaluru, Karnataka",
    summary:
      "End-to-end AI applications, multimodal deep learning, and permission-aware LLM workflows.",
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
    location: "Bengaluru, Karnataka",
    summary:
      "Offline-capable Django & PostgreSQL Translation Management System for AI datasets.",
    highlights: [
      "Built a secure, offline-capable Translation Management System using Django, PostgreSQL, and Tailwind CSS with role-based access for translators and reviewers.",
      "Created an admin interface for managing workflows and curating AI training datasets for underrepresented languages.",
    ],
  },
];

const skillGroups = [
  {
    label: "AI & Agents",
    items: "LLMs · LangGraph · LangChain · RAG · AI Agents · Tool-Calling · MCP",
  },
  {
    label: "ML & Deep Learning",
    items: "PyTorch · MONAI · Hugging Face · Scikit-learn · XGBoost · VideoMAE · AST",
  },
  {
    label: "Backend & Data",
    items: "Python · FastAPI · Django · Django REST · PostgreSQL · MySQL · Spring Boot",
  },
  {
    label: "Frontend",
    items: "Next.js · React · TypeScript · JavaScript · Tailwind CSS",
  },
];

export default function BentoFolio() {
  const { resolvedTheme, setTheme } = useTheme();
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [modalData, setModalData] = useState<DetailModalData | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalData(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const copyValue = async (label: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 1800);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[rgb(var(--bg))] text-[rgb(var(--text))]">
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* Identity Tile */}
          <section className="flex flex-col justify-between rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-6 sm:p-8 md:col-span-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[rgb(var(--muted))] sm:text-sm">
                  Full Stack AI Engineer · Bengaluru
                </p>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[rgb(var(--text))] sm:text-4xl">
                  Purushotham BM
                </h1>
              </div>

              <button
                type="button"
                onClick={() =>
                  setTheme(resolvedTheme === "dark" ? "light" : "dark")
                }
                aria-label="Toggle color theme"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[rgb(var(--border))] text-[rgb(var(--muted))] transition-colors hover:text-[rgb(var(--text))]"
              >
                <Sun className="hidden h-4 w-4 dark:block" />
                <Moon className="h-4 w-4 dark:hidden" />
              </button>
            </div>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[rgb(var(--muted))] sm:text-base">
              I build end-to-end AI applications—from multimodal deep learning
              and agentic LLM workflows to the backend and frontend systems that
              run them in production.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs sm:text-sm">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-[rgb(var(--text))] px-3.5 py-2 font-medium text-[rgb(var(--bg))] transition-opacity hover:opacity-85"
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
              <a
                href="https://x.com/Purushotham_007"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[rgb(var(--muted))] transition-colors hover:text-[rgb(var(--text))]"
              >
                X
              </a>
            </div>
          </section>

          {/* Portrait Tile */}
          <div className="relative min-h-[260px] overflow-hidden rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] md:col-span-4">
            <Image
              src={`${basePath}/myImages/img-2.jpeg`}
              alt="Purushotham BM"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 360px"
              priority
            />
          </div>

          {/* Experience Tiles */}
          {experiences.map((exp) => (
            <button
              key={exp.company}
              type="button"
              onClick={() =>
                setModalData({
                  eyebrow: `${exp.period} · ${exp.location}`,
                  title: exp.role,
                  subtitle: exp.company,
                  logo: exp.logo,
                  highlights: exp.highlights,
                })
              }
              className="group flex flex-col justify-between rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-6 text-left transition-colors hover:border-[rgb(var(--text))/0.3] md:col-span-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-[rgb(var(--border))] bg-white p-1">
                    <Image
                      src={`${basePath}${exp.logo}`}
                      alt={exp.company}
                      fill
                      className="object-contain p-1"
                      sizes="44px"
                    />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-[rgb(var(--text))]">
                      {exp.role}
                    </h2>
                    <p className="text-xs text-[rgb(var(--muted))]">
                      {exp.company}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[rgb(var(--muted))] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[rgb(var(--text))]" />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[rgb(var(--border))] pt-3.5 text-xs text-[rgb(var(--muted))]">
                <span className="line-clamp-1">{exp.summary}</span>
                <span className="shrink-0 font-mono text-[11px]">
                  {exp.period}
                </span>
              </div>
            </button>
          ))}

          {/* Project Bento Tiles */}
          {projects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() =>
                setModalData({
                  eyebrow: "Selected Project",
                  title: project.title,
                  subtitle: project.subtitle,
                  description: project.summary,
                  highlights: project.highlights,
                  tech: project.tech,
                })
              }
              className={`group flex flex-col justify-between rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-6 text-left transition-colors hover:border-[rgb(var(--text))/0.3] ${project.span}`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-base font-semibold text-[rgb(var(--text))]">
                    {project.title}
                  </h2>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[rgb(var(--muted))] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[rgb(var(--text))]" />
                </div>
                <p className="mt-0.5 text-xs text-[rgb(var(--muted))]">
                  {project.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[rgb(var(--muted))]">
                  {project.summary}
                </p>
              </div>

              <p className="mt-5 border-t border-[rgb(var(--border))] pt-3 font-mono text-[11px] text-[rgb(var(--muted))]">
                {project.tech.slice(0, 3).join(" · ")}
              </p>
            </button>
          ))}

          {/* Skills Tile */}
          <section className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-6 md:col-span-7">
            <h2 className="text-xs font-medium uppercase tracking-widest text-[rgb(var(--muted))]">
              Skills &amp; Stack
            </h2>
            <div className="mt-4 divide-y divide-[rgb(var(--border))]">
              {skillGroups.map((group) => (
                <div key={group.label} className="py-2.5 first:pt-0 last:pb-0">
                  <p className="text-xs font-medium text-[rgb(var(--text))]">
                    {group.label}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[rgb(var(--muted))]">
                    {group.items}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Contact Tile */}
          <section className="flex flex-col justify-between rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-6 md:col-span-5">
            <div>
              <h2 className="text-xs font-medium uppercase tracking-widest text-[rgb(var(--muted))]">
                Contact
              </h2>
              <div className="mt-4 divide-y divide-[rgb(var(--border))]">
                {[
                  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
                  {
                    label: "Phone",
                    value: "+91 7204144705",
                    href: "tel:+917204144705",
                  },
                  {
                    label: "Location",
                    value: "Bengaluru, India",
                    href: "https://maps.google.com/?q=Bangalore,India",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] text-[rgb(var(--muted))]">
                        {item.label}
                      </p>
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={
                          item.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="block truncate text-sm font-medium text-[rgb(var(--text))] hover:underline"
                      >
                        {item.value}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyValue(item.label, item.value)}
                      aria-label={`Copy ${item.label}`}
                      className="shrink-0 rounded-md p-1.5 text-[rgb(var(--muted))] hover:text-[rgb(var(--text))]"
                    >
                      {copiedField === item.label ? (
                        <Check className="h-3.5 w-3.5 text-[rgb(var(--text))]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-4 border-t border-[rgb(var(--border))] pt-3 text-xs text-[rgb(var(--muted))]">
              © {new Date().getFullYear()} Purushotham BM
            </p>
          </section>
        </div>
      </main>

      {/* Detail Modal */}
      {modalData && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setModalData(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-lg rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-6 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                {modalData.logo && (
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-[rgb(var(--border))] bg-white p-1">
                    <Image
                      src={`${basePath}${modalData.logo}`}
                      alt={modalData.subtitle ?? modalData.title}
                      fill
                      className="object-contain p-1"
                      sizes="44px"
                    />
                  </div>
                )}
                <div>
                  <p className="font-mono text-[11px] text-[rgb(var(--muted))]">
                    {modalData.eyebrow}
                  </p>
                  <h3 className="mt-0.5 text-lg font-semibold text-[rgb(var(--text))] sm:text-xl">
                    {modalData.title}
                  </h3>
                  {modalData.subtitle && (
                    <p className="text-xs text-[rgb(var(--muted))]">
                      {modalData.subtitle}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setModalData(null)}
                aria-label="Close details"
                className="rounded-lg p-1.5 text-[rgb(var(--muted))] hover:text-[rgb(var(--text))]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {modalData.description && (
              <p className="mt-4 text-sm leading-relaxed text-[rgb(var(--muted))]">
                {modalData.description}
              </p>
            )}

            <ul className="mt-5 space-y-2.5 border-t border-[rgb(var(--border))] pt-4">
              {modalData.highlights.map((item) => (
                <li
                  key={item}
                  className="text-sm leading-relaxed text-[rgb(var(--muted))]"
                >
                  — {item}
                </li>
              ))}
            </ul>

            {modalData.tech && (
              <p className="mt-5 border-t border-[rgb(var(--border))] pt-3 font-mono text-xs text-[rgb(var(--muted))]">
                {modalData.tech.join(" · ")}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
