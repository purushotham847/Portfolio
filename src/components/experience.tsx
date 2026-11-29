// components/Experience.tsx
"use client";

import { motion } from "framer-motion";
import { Bebas_Neue } from "next/font/google";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
});

const experiences = [
  {
    role: "AI Engineer",
    company: "Sentius Technologies Pvt. Ltd",
    location: "Bengaluru, Karnataka",
    period: "Nov 2025 – Present",
    current: true,
    highlights: [
      "Contributing to team development of end-to-end AI applications involving multimodal deep learning, LLM-powered agents, and Python backend services.",
      "Working across AI application development and backend integration, including model inference pipelines and permission-aware LLM workflows.",
    ],
  },
  {
    role: "Software Developer Intern",
    company: "Defence Research and Development Organisation (DRDO)",
    location: "Bengaluru, Karnataka",
    period: "Sep 2024 – Jan 2025",
    current: false,
    highlights: [
      "Developed a secure, offline-capable Translation Management System using Django, PostgreSQL, and Tailwind CSS with role-based access for translators and reviewers, job allocation, and progress tracking.",
      "Built an admin interface for data management, supporting dataset creation for AI training in underrepresented languages.",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative bg-[rgb(var(--bg))] px-4 py-20 text-[rgb(var(--text))] sm:px-6 sm:py-24 md:px-12"
    >
      <div className="mx-auto w-full max-w-5xl">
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
            Career
          </motion.span>
          <motion.h2
            className={`${bebas.className} text-4xl uppercase sm:text-5xl lg:text-6xl`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Experience
          </motion.h2>
          <motion.p
            className="mx-auto mt-4 max-w-2xl text-sm text-[rgb(var(--muted))]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            Building production AI and full-stack systems across industry and
            defence research.
          </motion.p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute bottom-2 left-5 top-2 w-px bg-gradient-to-b from-[rgb(var(--glow))]/50 via-[rgb(var(--border))] to-transparent sm:left-6" />

          {experiences.map((exp, index) => (
            <motion.div
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pb-10 pl-14 last:pb-0 sm:pl-20"
            >
              {/* Node */}
              <div className="absolute left-5 top-1 -translate-x-1/2 sm:left-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--card))] shadow-lg">
                  <Briefcase className="h-4 w-4 text-[rgb(var(--glow))]" />
                </span>
              </div>

              {/* Card */}
              <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-5 backdrop-blur-sm sm:p-7">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-semibold text-[rgb(var(--text))] sm:text-xl">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-green-500/30 bg-green-500/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-green-500">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-500" />
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm font-medium text-[rgb(var(--glow))]">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5 text-xs text-[rgb(var(--muted))] sm:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--bg))]/60 px-3 py-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2">
                  {exp.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-2 text-sm leading-relaxed text-[rgb(var(--muted))]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[rgb(var(--glow))]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
