"use client";

import { useState } from "react";
import { ChevronDown, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  category: string[];
  tech: string[];
  links: {
    live?: string;
    github?: string;
  };
}

const projects: Project[] = [
  {
    id: 1,
    title: "AI Welding Assistant",
    subtitle: "Multimodal Defect Diagnosis",
    description:
      "7-class weld-defect diagnosis system fusing sensor, audio, and video signals through a FastAPI pipeline.",
    highlights: [
      "Combined PyTorch TCN (sensor), fine-tuned AST (audio), and VideoMAE (video) models through a multimodal fusion head.",
      "Built a deterministic evidence engine (arc-on windowing, stability metrics, heat-input proxy) to ground model explanations.",
      "Integrated Gemini as a validated report narrator with an offline fallback writer.",
    ],
    category: ["ai", "fullstack"],
    tech: ["PyTorch", "VideoMAE", "AST", "FastAPI", "Gemini"],
    links: {},
  },
  {
    id: 2,
    title: "MarketTrendsInvest",
    subtitle: "Agentic Stock Research",
    description:
      "Multi-step financial research chatbot that decomposes queries, grounds answers in data, and forecasts trends with confidence intervals.",
    highlights: [
      "LangGraph state-machine routing (direct / research / reformat) with structured intent extraction for multi-hop queries.",
      "Anti-hallucination guardrails: dataset-first grounding, section-guided prompting, and provenance labels.",
      "VADER headline sentiment plus an ARIMA + GARCH pipeline reporting 68/95/99% confidence intervals.",
    ],
    category: ["ai", "fullstack"],
    tech: ["LangGraph", "FastAPI", "NLTK", "ARIMA/GARCH"],
    links: {},
  },
  {
    id: 3,
    title: "Cardiac MRI Analyzer",
    subtitle: "3D Segmentation + Classifier",
    description:
      "End-to-end cardiac MRI pipeline that segments heart structures in 3D, derives clinical indicators, and predicts cardiac conditions.",
    highlights: [
      "Trained a 3D U-Net (MONAI, PyTorch) on the ACDC dataset to segment RV, LV, and myocardium with Dice loss.",
      "Derived a 14-feature diagnostic vector from ejection fraction, stroke volume, myocardial mass, and BSA.",
      "500-tree Random Forest reaching 0.84 test accuracy across 5 conditions, served via FastAPI with overlays and reports.",
    ],
    category: ["ai"],
    tech: ["MONAI", "PyTorch", "scikit-learn", "FastAPI"],
    links: {},
  },
  {
    id: 4,
    title: "HRMS / EMS",
    subtitle: "AI HR Assistant + Recruitment",
    description:
      "Multi-tenant HR platform with a permission-aware LLM assistant and AI-driven recruitment pipeline on Django REST and React.",
    highlights: [
      "Permission-aware LLM assistant with a ~68-tool registry and a two-layer permission gateway (role + JWT claims).",
      "Hybrid regex + LLM intent classifier (~49 intents) with a multi-provider LLM interface (Ollama, Groq, Cerebras).",
      "Candidate sourcing with hybrid skill matching and ranked results streamed over Server-Sent Events.",
    ],
    category: ["ai", "fullstack", "backend"],
    tech: ["Django REST", "PostgreSQL", "React", "LLM Tool-Calling"],
    links: {},
  },
  {
    id: 5,
    title: "Generative AI Chat System",
    subtitle: "LLM-Powered Full-Stack App",
    description:
      "Chat application with a Spring Boot backend integrating LLM APIs for query processing and secure user authentication.",
    highlights: [
      "Spring Boot backend integrating LLM APIs for response generation and secure authentication.",
      "RESTful services powering a responsive React + Tailwind chat frontend.",
    ],
    category: ["ai", "fullstack"],
    tech: ["Java", "Spring Boot", "REST APIs", "React", "PostgreSQL"],
    links: {},
  },
  {
    id: 6,
    title: "Translation Management System",
    subtitle: "Secure Django Workflow Platform · DRDO",
    description:
      "Secure, offline-capable platform for managing translation and review workflows, built during an internship at DRDO.",
    highlights: [
      "Role-based access for translators and reviewers with job allocation and real-time progress tracking.",
      "Admin interface for data management, supporting dataset creation for underrepresented languages.",
    ],
    category: ["fullstack", "backend"],
    tech: ["Django", "PostgreSQL", "Tailwind CSS"],
    links: {},
  },
];

const filters = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & ML" },
  { id: "fullstack", label: "Full Stack" },
  { id: "backend", label: "Backend" },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category.includes(activeFilter));

  return (
    <section id="projects">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[rgb(var(--muted))]">
          {filteredProjects.length} projects
        </p>

        <div className="flex flex-wrap gap-3 text-xs">
          {filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => {
                  setActiveFilter(filter.id);
                  setExpandedId(null);
                }}
                className={`py-1 transition-colors ${
                  isActive
                    ? "font-medium text-[rgb(var(--text))] underline underline-offset-4"
                    : "text-[rgb(var(--muted))] hover:text-[rgb(var(--text))]"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {filteredProjects.map((project) => {
          const isExpanded = expandedId === project.id;
          return (
            <article
              key={project.id}
              className={`flex flex-col justify-between rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-5 transition-colors hover:border-[rgb(var(--text))/0.25] ${
                isExpanded ? "sm:col-span-2" : ""
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold text-[rgb(var(--text))]">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[rgb(var(--muted))]">
                      {project.subtitle}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[rgb(var(--muted))]">
                  {project.description}
                </p>

                {isExpanded && (
                  <ul className="mt-4 space-y-2 border-l border-[rgb(var(--border))] pl-3.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="text-xs leading-relaxed text-[rgb(var(--muted))] sm:text-sm"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[rgb(var(--border))] pt-3.5">
                <p className="font-mono text-[11px] text-[rgb(var(--muted))]">
                  {project.tech.slice(0, isExpanded ? project.tech.length : 3).join(" · ")}
                </p>

                <div className="flex items-center gap-3 text-xs">
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[rgb(var(--muted))] hover:text-[rgb(var(--text))]"
                    >
                      <FaGithub className="h-3.5 w-3.5" />
                      <span>Code</span>
                    </a>
                  )}
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[rgb(var(--muted))] hover:text-[rgb(var(--text))]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId(isExpanded ? null : project.id)
                    }
                    className="inline-flex items-center gap-1 font-medium text-[rgb(var(--text))] hover:underline"
                  >
                    <span>{isExpanded ? "Less" : "Details"}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
