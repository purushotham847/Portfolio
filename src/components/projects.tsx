// components/Projects.tsx
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Bebas_Neue } from "next/font/google";
import { useState, type ComponentType } from "react";
import {
  ExternalLink,
  Folder,
  Sparkles,
  Code2,
  Server,
  Brain,
  CheckCircle2,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
});

type ProjectIcon = ComponentType<{ className?: string; strokeWidth?: number }>;

interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  category: string[];
  tech: string[];
  color: string;
  glowColor: string;
  icon: ProjectIcon;
  links: {
    live?: string;
    github?: string;
  };
  featured: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: "AI Welding Assistant",
    subtitle: "Multimodal Defect Diagnosis",
    description:
      "A 7-class weld-defect diagnosis system that fuses sensor, audio, and video signals into a single decision, served through a production FastAPI pipeline.",
    highlights: [
      "Combined PyTorch TCN (sensor), fine-tuned AST (audio), and VideoMAE (video) models through a multimodal fusion head.",
      "Built a deterministic evidence engine (arc-on windowing, stability metrics, heat-input proxy) to ground model explanations.",
      "Integrated Gemini as a validated report narrator with an offline fallback writer.",
    ],
    category: ["ai", "fullstack"],
    tech: ["PyTorch", "VideoMAE", "FastAPI", "Gemini"],
    color: "from-purple-500 to-pink-500",
    glowColor: "rgba(139, 92, 246, 0.3)",
    icon: Brain,
    links: {},
    featured: true,
  },
  {
    id: 2,
    title: "MarketTrendsInvest",
    subtitle: "Agentic Stock Research",
    description:
      "A multi-step financial research chatbot that decomposes complex queries, grounds answers in data, and forecasts price trends with confidence intervals.",
    highlights: [
      "LangGraph state-machine routing (direct / research / reformat) with structured intent extraction for multi-hop queries.",
      "Anti-hallucination guardrails: dataset-first grounding, section-guided prompting, and provenance labels.",
      "VADER headline sentiment plus an ARIMA + GARCH pipeline reporting 68/95/99% confidence intervals.",
    ],
    category: ["ai", "fullstack"],
    tech: ["LangGraph", "FastAPI", "NLTK", "ARIMA/GARCH"],
    color: "from-green-500 to-emerald-500",
    glowColor: "rgba(16, 185, 129, 0.3)",
    icon: Brain,
    links: {},
    featured: true,
  },
  {
    id: 3,
    title: "Cardiac MRI Analyzer",
    subtitle: "3D Segmentation + Classifier",
    description:
      "An end-to-end cardiac MRI analysis pipeline that segments heart structures, derives clinical indicators, and predicts cardiac conditions.",
    highlights: [
      "Trained a 3D U-Net (MONAI, PyTorch) on the ACDC dataset to segment RV, LV, and myocardium with Dice loss.",
      "Derived a 14-feature diagnostic vector from ejection fraction, stroke volume, myocardial mass, and BSA.",
      "500-tree Random Forest reaching 0.84 test accuracy across 5 conditions, served via FastAPI with overlays and reports.",
    ],
    category: ["ai"],
    tech: ["MONAI", "PyTorch", "scikit-learn", "FastAPI"],
    color: "from-blue-500 to-cyan-500",
    glowColor: "rgba(59, 130, 246, 0.3)",
    icon: Brain,
    links: {},
    featured: true,
  },
  {
    id: 4,
    title: "HRMS / EMS",
    subtitle: "AI HR Assistant + Recruitment",
    description:
      "A multi-tenant HR platform with a permission-aware LLM assistant and an AI-driven recruitment pipeline, built on Django REST and React.",
    highlights: [
      "Permission-aware LLM assistant with a ~68-tool registry and a two-layer permission gateway (role + JWT claims).",
      "Hybrid regex + LLM intent classifier (~49 intents) with a multi-provider LLM interface (Ollama, Groq, Cerebras).",
      "Candidate sourcing with hybrid skill matching and ranked results streamed over Server-Sent Events.",
    ],
    category: ["ai", "fullstack", "backend"],
    tech: ["Django REST", "PostgreSQL", "React", "LLM Tool-Calling"],
    color: "from-orange-500 to-red-500",
    glowColor: "rgba(249, 115, 22, 0.3)",
    icon: Server,
    links: {},
    featured: true,
  },
  {
    id: 5,
    title: "Generative AI Chat System",
    subtitle: "LLM-Powered Full-Stack App",
    description:
      "A chat application with a Spring Boot backend that integrates LLM APIs for intelligent query processing and secure user authentication.",
    highlights: [
      "Spring Boot backend integrating LLM APIs for response generation and secure authentication.",
      "RESTful services powering a responsive React + Tailwind chat frontend.",
    ],
    category: ["ai", "fullstack", "frontend"],
    tech: ["Java", "Spring Boot", "REST APIs", "React", "PostgreSQL"],
    color: "from-violet-500 to-purple-500",
    glowColor: "rgba(139, 92, 246, 0.3)",
    icon: Code2,
    links: {},
    featured: false,
  },
  {
    id: 6,
    title: "Translation Management System",
    subtitle: "Secure Django Workflow Platform",
    description:
      "A secure, offline-capable platform for managing translation and review workflows, built during an internship at DRDO.",
    highlights: [
      "Role-based access for translators and reviewers with job allocation and real-time progress tracking.",
      "Admin interface for data management, supporting dataset creation for underrepresented languages.",
    ],
    category: ["fullstack", "backend"],
    tech: ["Django", "PostgreSQL", "Tailwind CSS"],
    color: "from-yellow-500 to-orange-500",
    glowColor: "rgba(234, 179, 8, 0.3)",
    icon: Server,
    links: {},
    featured: false,
  },
  {
    id: 7,
    title: "Portfolio Website",
    subtitle: "Interactive Personal Site",
    description:
      "This responsive, animated portfolio built with Next.js, React, TypeScript, and Tailwind CSS.",
    highlights: [
      "Dark mode and motion-driven interactions powered by Framer Motion.",
      "Filterable project showcase with a fully responsive, accessible layout.",
    ],
    category: ["frontend", "fullstack"],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    color: "from-pink-500 to-rose-500",
    glowColor: "rgba(236, 72, 153, 0.3)",
    icon: Code2,
    links: {
      live: "https://purushotham847.github.io/Portfolio/",
      github: "https://github.com/purushotham847",
    },
    featured: false,
  },
];

const categoryLabels: Record<string, string> = {
  ai: "AI & ML",
  fullstack: "Full Stack",
  backend: "Backend",
  frontend: "Frontend",
};

const filters = [
  { id: "all", label: "All Projects", icon: Folder },
  { id: "ai", label: "AI & ML", icon: Brain },
  { id: "fullstack", label: "Full Stack", icon: Code2 },
  { id: "backend", label: "Backend", icon: Server },
  { id: "frontend", label: "Frontend", icon: Sparkles },
];

const ProjectShowcase = ({
  project,
  index,
}: {
  project: Project;
  index: number;
}) => {
  const Icon = project.icon;
  const reversed = index % 2 === 1;
  const hasLinks = Boolean(project.links.github || project.links.live);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="group relative grid grid-cols-1 overflow-hidden rounded-3xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] transition-colors duration-300 hover:border-[rgb(var(--glow))]/40 lg:grid-cols-5"
      style={{ boxShadow: `0 30px 80px -60px ${project.glowColor}` }}
    >
      {/* Visual panel */}
      <div
        className={`relative min-h-[200px] overflow-hidden lg:col-span-2 lg:min-h-[360px] ${
          reversed ? "lg:order-2" : ""
        }`}
      >
        <div className={`absolute inset-0 bg-gradient-to-br ${project.color}`} />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.85) 1px, transparent 0)",
            backgroundSize: "22px 22px",
          }}
        />
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-black/20 blur-3xl" />

        <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-8">
          <span className="text-4xl font-black leading-none text-white/40 sm:text-5xl">
            {String(project.id).padStart(2, "0")}
          </span>
          <div className="flex items-end justify-between">
            <Icon
              className="h-12 w-12 text-white/90 transition-transform duration-500 group-hover:scale-110 sm:h-16 sm:w-16"
              strokeWidth={1.5}
            />
            {project.featured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                <Sparkles className="h-3 w-3" />
                Featured
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div
        className={`flex flex-col p-6 sm:p-8 lg:col-span-3 lg:p-10 ${
          reversed ? "lg:order-1" : ""
        }`}
      >
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {project.category.map((cat) => (
            <span
              key={cat}
              className="rounded-full border border-[rgb(var(--border))] px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[rgb(var(--muted))]"
            >
              {categoryLabels[cat] ?? cat}
            </span>
          ))}
        </div>

        <h3 className="text-xl font-semibold text-[rgb(var(--text))] transition-colors duration-300 group-hover:text-[rgb(var(--glow))] sm:text-2xl">
          {project.title}
        </h3>
        <p className="mb-3 text-sm font-medium text-[rgb(var(--glow))]">
          {project.subtitle}
        </p>
        <p className="mb-4 text-sm leading-relaxed text-[rgb(var(--muted))]">
          {project.description}
        </p>

        <ul className="mb-5 space-y-2">
          {project.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex gap-2 text-sm leading-relaxed text-[rgb(var(--muted))]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[rgb(var(--glow))]" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto">
          <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
            Tech Stack
          </p>
          <div className="mb-4 flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--bg))]/50 px-2.5 py-1 text-[11px] text-[rgb(var(--muted))]"
              >
                {tech}
              </span>
            ))}
          </div>

          {hasLinks && (
            <div className="flex flex-wrap gap-3">
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--bg))]/50 px-3 py-1.5 text-xs text-[rgb(var(--muted))] transition-all duration-300 hover:border-[rgb(var(--glow))] hover:text-[rgb(var(--glow))]"
                >
                  <FaGithub className="h-3.5 w-3.5" />
                  Code
                </a>
              )}
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--bg))]/50 px-3 py-1.5 text-xs text-[rgb(var(--muted))] transition-all duration-300 hover:border-[rgb(var(--glow))] hover:text-[rgb(var(--glow))]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Live Demo
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category.includes(activeFilter));

  return (
    <section
      id="projects"
      className="relative bg-[rgb(var(--bg))] px-4 py-20 text-[rgb(var(--text))] sm:px-6 sm:py-24 md:px-12"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Section Title */}
        <motion.div
          className="mb-12 text-center sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            className="mb-3 inline-block text-xs uppercase tracking-[0.3em] text-[rgb(var(--glow))] sm:mb-4 sm:text-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Portfolio
          </motion.span>
          <motion.h2
            className={`${bebas.className} mb-4 text-4xl uppercase sm:text-5xl lg:text-6xl`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Selected Work
          </motion.h2>
          <motion.p
            className="mx-auto max-w-2xl text-sm text-[rgb(var(--muted))]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            End-to-end AI engineering — from multimodal deep learning and
            LLM-powered agents to production-grade full-stack systems.
          </motion.p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className="mb-10 flex flex-wrap justify-center gap-2 sm:mb-12 sm:gap-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          {filters.map((filter) => {
            const Icon = filter.icon;
            return (
              <motion.button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`relative flex items-center gap-2 rounded-xl border px-4 py-2 text-sm backdrop-blur-sm transition-all duration-300 sm:px-5 sm:py-2.5 ${
                  activeFilter === filter.id
                    ? "border-[rgb(var(--glow))] bg-[rgb(var(--card))] text-[rgb(var(--text))]"
                    : "border-[rgb(var(--border))] text-[rgb(var(--muted))] hover:border-[rgb(var(--glow))]/50"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon
                  className={`h-3.5 w-3.5 ${
                    activeFilter === filter.id ? "text-[rgb(var(--glow))]" : ""
                  }`}
                />
                {filter.label}
                {activeFilter === filter.id && (
                  <motion.div
                    layoutId="activeFilter"
                    className="absolute inset-0 rounded-xl bg-[rgb(var(--glow))]/5"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Projects Showcase */}
        <div className="flex flex-col gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectShowcase
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-20 text-center"
          >
            <Folder className="mx-auto mb-4 h-16 w-16 text-[rgb(var(--muted))] opacity-50" />
            <p className="text-[rgb(var(--muted))]">
              No projects found in this category
            </p>
          </motion.div>
        )}


      </div>
    </section>
  );
}
