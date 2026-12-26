"use client";

import { useState } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { ArrowUpRight, Sun, Moon, Copy, Check, ChevronRight } from "lucide-react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const RESUME_URL =
  "https://drive.google.com/file/d/1igAq66nnOCZyX04BvIu5tZ3aCqWFmbkT/view?usp=drive_link";
const EMAIL = "purushothamgowda847@gmail.com";

type ItemId =
  | "proj-welding"
  | "proj-market"
  | "proj-cardiac"
  | "proj-hrms"
  | "proj-chat"
  | "proj-tms"
  | "exp-sentius"
  | "exp-drdo"
  | "about"
  | "contact";

interface ProjectData {
  kind: "project";
  id: ItemId;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tech: string[];
}

interface ExperienceData {
  kind: "experience";
  id: ItemId;
  role: string;
  company: string;
  logo: string;
  period: string;
  location: string;
  highlights: string[];
}

const projectItems: ProjectData[] = [
  {
    kind: "project",
    id: "proj-welding",
    title: "AI Welding Assistant",
    subtitle: "Multimodal Defect Diagnosis",
    description:
      "A 7-class weld-defect diagnosis system that fuses sensor, audio, and video signals into a single decision, served through a FastAPI pipeline.",
    highlights: [
      "Combined PyTorch TCN (sensor), fine-tuned AST (audio), and VideoMAE (video) models through a multimodal fusion head.",
      "Built a deterministic evidence engine (arc-on windowing, stability metrics, heat-input proxy) to ground model explanations.",
      "Integrated Gemini as a validated report narrator with an offline fallback writer.",
    ],
    tech: ["PyTorch", "VideoMAE", "AST", "FastAPI", "Gemini"],
  },
  {
    kind: "project",
    id: "proj-market",
    title: "MarketTrendsInvest",
    subtitle: "Agentic Stock Research",
    description:
      "A multi-step financial research chatbot that decomposes complex queries, grounds answers in data, and forecasts price trends with confidence intervals.",
    highlights: [
      "LangGraph state-machine routing (direct / research / reformat) with structured intent extraction for multi-hop queries.",
      "Anti-hallucination guardrails: dataset-first grounding, section-guided prompting, and provenance labels.",
      "VADER headline sentiment plus an ARIMA + GARCH pipeline reporting 68/95/99% confidence intervals.",
    ],
    tech: ["LangGraph", "FastAPI", "NLTK", "ARIMA/GARCH"],
  },
  {
    kind: "project",
    id: "proj-cardiac",
    title: "Cardiac MRI Analyzer",
    subtitle: "3D Segmentation + Classifier",
    description:
      "An end-to-end cardiac MRI analysis pipeline that segments heart structures in 3D, derives clinical indicators, and predicts cardiac conditions.",
    highlights: [
      "Trained a 3D U-Net (MONAI, PyTorch) on the ACDC dataset to segment RV, LV, and myocardium with Dice loss.",
      "Derived a 14-feature diagnostic vector from ejection fraction, stroke volume, myocardial mass, and BSA.",
      "500-tree Random Forest reaching 0.84 test accuracy across 5 conditions, served via FastAPI with overlays and reports.",
    ],
    tech: ["MONAI", "PyTorch", "scikit-learn", "FastAPI"],
  },
  {
    kind: "project",
    id: "proj-hrms",
    title: "HRMS / EMS",
    subtitle: "AI HR Assistant + Recruitment",
    description:
      "A multi-tenant HR platform with a permission-aware LLM assistant and an AI-driven recruitment pipeline, built on Django REST and React.",
    highlights: [
      "Permission-aware LLM assistant with a ~68-tool registry and a two-layer permission gateway (role + JWT claims).",
      "Hybrid regex + LLM intent classifier (~49 intents) with a multi-provider LLM interface (Ollama, Groq, Cerebras).",
      "Candidate sourcing with hybrid skill matching and ranked results streamed over Server-Sent Events.",
    ],
    tech: ["Django REST", "PostgreSQL", "React", "LLM Tool-Calling"],
  },
  {
    kind: "project",
    id: "proj-chat",
    title: "Generative AI Chat System",
    subtitle: "LLM-Powered Full-Stack App",
    description:
      "A chat application with a Spring Boot backend that integrates LLM APIs for intelligent query processing and secure user authentication.",
    highlights: [
      "Spring Boot backend integrating LLM APIs for response generation and secure authentication.",
      "RESTful services powering a responsive React + Tailwind chat frontend.",
    ],
    tech: ["Java", "Spring Boot", "REST APIs", "React", "PostgreSQL"],
  },
  {
    kind: "project",
    id: "proj-tms",
    title: "Translation Management System",
    subtitle: "Secure Django Workflow Platform · DRDO",
    description:
      "A secure, offline-capable platform for managing translation and review workflows, built during an internship at DRDO.",
    highlights: [
      "Role-based access for translators and reviewers with job allocation and real-time progress tracking.",
      "Admin interface for data management, supporting dataset creation for underrepresented languages.",
    ],
    tech: ["Django", "PostgreSQL", "Tailwind CSS"],
  },
];

const experienceItems: ExperienceData[] = [
  {
    kind: "experience",
    id: "exp-sentius",
    role: "AI Engineer",
    company: "Sentius Technologies Pvt. Ltd",
    logo: "/company-logos/sentius.png",
    period: "Nov 2025 – Present",
    location: "Bengaluru, Karnataka",
    highlights: [
      "Contributing to end-to-end AI applications involving multimodal deep learning, LLM-powered agents, and Python backend services.",
      "Working across model inference pipelines, permission-aware LLM workflows, and full-stack integration.",
    ],
  },
  {
    kind: "experience",
    id: "exp-drdo",
    role: "Software Developer Intern",
    company: "Defence Research and Development Organisation (DRDO)",
    logo: "/company-logos/drdo.jpg",
    period: "Sep 2024 – Jan 2025",
    location: "Bengaluru, Karnataka",
    highlights: [
      "Built a secure, offline-capable Translation Management System using Django, PostgreSQL, and Tailwind CSS with role-based access for translators and reviewers.",
      "Created an admin interface for managing workflows and curating AI training datasets for underrepresented languages.",
    ],
  },
];

const skillGroups = [
  {
    category: "AI & Agents",
    items: "LLMs · LangGraph · LangChain · RAG · AI Agents · Tool-Calling · MCP",
  },
  {
    category: "ML & Deep Learning",
    items: "PyTorch · MONAI · Hugging Face · Scikit-learn · XGBoost · VideoMAE · AST",
  },
  {
    category: "Backend & Data",
    items: "Python · FastAPI · Django · Django REST · PostgreSQL · MySQL · Spring Boot",
  },
  {
    category: "Frontend",
    items: "Next.js · React · TypeScript · JavaScript · Tailwind CSS",
  },
];

export default function IndexReader() {
  const [selectedId, setSelectedId] = useState<ItemId>("proj-welding");
  const { resolvedTheme, setTheme } = useTheme();
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyValue = async (label: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 1800);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const renderDetail = (id: ItemId) => {
    const project = projectItems.find((p) => p.id === id);
    if (project) {
      return (
        <div>
          <p className="text-xs text-[rgb(var(--muted))]">{project.subtitle}</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[rgb(var(--text))]">
            {project.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[rgb(var(--muted))] sm:text-base">
            {project.description}
          </p>

          <div className="mt-6 border-t border-[rgb(var(--border))] pt-5">
            <h3 className="text-xs font-medium uppercase tracking-widest text-[rgb(var(--muted))]">
              Implementation
            </h3>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((h) => (
                <li
                  key={h}
                  className="text-sm leading-relaxed text-[rgb(var(--muted))]"
                >
                  — {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-[rgb(var(--border))] pt-4">
            <p className="font-mono text-xs text-[rgb(var(--muted))]">
              {project.tech.join(" · ")}
            </p>
          </div>
        </div>
      );
    }

    const exp = experienceItems.find((e) => e.id === id);
    if (exp) {
      return (
        <div>
          <div className="flex items-center gap-4">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-[rgb(var(--border))] bg-white p-1">
              <Image
                src={`${basePath}${exp.logo}`}
                alt={exp.company}
                fill
                className="object-contain p-1"
                sizes="48px"
              />
            </div>
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-[rgb(var(--text))] sm:text-2xl">
                {exp.role}
              </h2>
              <p className="text-sm text-[rgb(var(--muted))]">{exp.company}</p>
            </div>
          </div>

          <p className="mt-4 font-mono text-xs text-[rgb(var(--muted))]">
            {exp.period} · {exp.location}
          </p>

          <ul className="mt-6 space-y-3 border-t border-[rgb(var(--border))] pt-5">
            {exp.highlights.map((h) => (
              <li
                key={h}
                className="text-sm leading-relaxed text-[rgb(var(--muted))] sm:text-base"
              >
                — {h}
              </li>
            ))}
          </ul>
        </div>
      );
    }

    if (id === "about") {
      return (
        <div>
          <div className="flex items-center gap-4">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--card))]">
              <Image
                src={`${basePath}/myImages/img-2.jpeg`}
                alt="Purushotham BM"
                fill
                className="object-cover"
                sizes="64px"
              />
            </div>
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-[rgb(var(--text))] sm:text-2xl">
                About &amp; Stack
              </h2>
              <p className="text-sm text-[rgb(var(--muted))]">
                Full Stack AI Engineer · Bengaluru
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-[rgb(var(--muted))] sm:text-base">
            <p className="font-medium text-[rgb(var(--text))]">
              I work across the full stack of applied AI—training and fusing
              models, wiring up agentic workflows, and shipping the APIs and
              interfaces around them.
            </p>
            <p>
              Currently at Sentius Technologies, I build end-to-end AI
              applications and Python backend services. Previously, I interned
              at DRDO, building an offline-capable Translation Management System
              to support AI dataset creation for underrepresented languages.
            </p>
          </div>

          <div className="mt-6 divide-y divide-[rgb(var(--border))] border-t border-[rgb(var(--border))] pt-2">
            {skillGroups.map((g) => (
              <div key={g.category} className="py-3">
                <p className="text-xs font-medium text-[rgb(var(--text))]">
                  {g.category}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[rgb(var(--muted))] sm:text-sm">
                  {g.items}
                </p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-[rgb(var(--text))]">
          Get in touch.
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[rgb(var(--muted))]">
          Open to conversations around applied AI engineering, agentic systems,
          and full-stack development.
        </p>

        <div className="mt-6 divide-y divide-[rgb(var(--border))] border-y border-[rgb(var(--border))]">
          {[
            { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
            { label: "Phone", value: "+91 7204144705", href: "tel:+917204144705" },
            {
              label: "Location",
              value: "Bengaluru, Karnataka, India",
              href: "https://maps.google.com/?q=Bangalore,India",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between gap-4 py-3.5"
            >
              <div className="min-w-0">
                <p className="text-xs text-[rgb(var(--muted))]">{item.label}</p>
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
                className="shrink-0 rounded-md p-2 text-[rgb(var(--muted))] hover:text-[rgb(var(--text))]"
              >
                {copiedField === item.label ? (
                  <Check className="h-4 w-4 text-[rgb(var(--text))]" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const navGroups: {
    heading: string;
    items: { id: ItemId; label: string; sub?: string }[];
  }[] = [
    {
      heading: "Projects",
      items: projectItems.map((p) => ({
        id: p.id,
        label: p.title,
        sub: p.subtitle,
      })),
    },
    {
      heading: "Experience",
      items: experienceItems.map((e) => ({
        id: e.id,
        label: e.role,
        sub: e.company,
      })),
    },
    {
      heading: "Info",
      items: [
        { id: "about", label: "About & Stack" },
        { id: "contact", label: "Contact" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[rgb(var(--bg))] text-[rgb(var(--text))]">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
        {/* Top Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgb(var(--border))] pb-6">
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-[rgb(var(--text))] sm:text-xl">
              Purushotham BM
            </h1>
            <p className="text-xs text-[rgb(var(--muted))] sm:text-sm">
              Full Stack AI Engineer · Bengaluru
            </p>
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
              className="px-1.5 py-1.5 text-[rgb(var(--muted))] hover:text-[rgb(var(--text))]"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/purushotham-bm/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-1.5 py-1.5 text-[rgb(var(--muted))] hover:text-[rgb(var(--text))]"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
              aria-label="Toggle color theme"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] text-[rgb(var(--muted))] hover:text-[rgb(var(--text))]"
            >
              <Sun className="hidden h-4 w-4 dark:block" />
              <Moon className="h-4 w-4 dark:hidden" />
            </button>
          </div>
        </header>

        {/* Two-Pane Index & Reader (Desktop) / Inline Accordion (Mobile) */}
        <main className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Index Column */}
          <nav
            aria-label="Portfolio index"
            className="space-y-6 md:col-span-5 lg:col-span-4"
          >
            {navGroups.map((group) => (
              <div key={group.heading}>
                <h2 className="mb-2 text-[11px] font-medium uppercase tracking-widest text-[rgb(var(--muted))]">
                  {group.heading}
                </h2>
                <ul className="space-y-1">
                  {group.items.map((item) => {
                    const isSelected = selectedId === item.id;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedId(item.id)}
                          className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left transition-colors ${
                            isSelected
                              ? "bg-[rgb(var(--surface))] font-medium text-[rgb(var(--text))] ring-1 ring-[rgb(var(--border))]"
                              : "text-[rgb(var(--muted))] hover:bg-[rgb(var(--card))/0.6] hover:text-[rgb(var(--text))]"
                          }`}
                        >
                          <span className="min-w-0">
                            <span className="block truncate text-sm">
                              {item.label}
                            </span>
                            {item.sub && (
                              <span className="block truncate text-xs text-[rgb(var(--muted))]">
                                {item.sub}
                              </span>
                            )}
                          </span>
                          <ChevronRight
                            className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                              isSelected
                                ? "rotate-90 text-[rgb(var(--text))] md:rotate-0"
                                : "opacity-40"
                            }`}
                          />
                        </button>

                        {/* Mobile inline detail */}
                        {isSelected && (
                          <div className="mt-2 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-5 md:hidden">
                            {renderDetail(item.id)}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>

          {/* Desktop Reader Pane */}
          <div className="hidden md:col-span-7 md:block lg:col-span-8">
            <div className="sticky top-8 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-7 lg:p-9">
              {renderDetail(selectedId)}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
