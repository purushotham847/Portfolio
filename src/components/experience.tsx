"use client";

import Image from "next/image";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const experiences = [
  {
    role: "AI Engineer",
    company: "Sentius Technologies Pvt. Ltd",
    logo: "/company-logos/sentius.png",
    location: "Bengaluru, Karnataka",
    period: "Nov 2025 – Present",
    highlights: [
      "Contributing to end-to-end AI applications involving multimodal deep learning, LLM-powered agents, and Python backend services.",
      "Working across model inference pipelines, permission-aware LLM workflows, and full-stack integration.",
    ],
  },
  {
    role: "Software Developer Intern",
    company: "Defence Research and Development Organisation (DRDO)",
    logo: "/company-logos/drdo.jpg",
    location: "Bengaluru, Karnataka",
    period: "Sep 2024 – Jan 2025",
    highlights: [
      "Built a secure, offline-capable Translation Management System using Django, PostgreSQL, and Tailwind CSS with role-based access for translators and reviewers.",
      "Created an admin interface for managing workflows and curating AI training datasets for underrepresented languages.",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-[rgb(var(--border))] py-14 sm:py-16"
    >
      <h2 className="text-xs font-medium uppercase tracking-widest text-[rgb(var(--muted))]">
        Experience
      </h2>

      <div className="mt-8 divide-y divide-[rgb(var(--border))]">
        {experiences.map((exp) => (
          <div
            key={`${exp.company}-${exp.role}`}
            className="py-7 first:pt-0 last:pb-0"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3.5">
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
                  <h3 className="text-base font-semibold text-[rgb(var(--text))]">
                    {exp.role}
                  </h3>
                  <p className="mt-0.5 text-sm text-[rgb(var(--muted))]">
                    {exp.company}
                  </p>
                </div>
              </div>

              <div className="pl-14 text-left sm:pl-0 sm:text-right">
                <p className="font-mono text-xs text-[rgb(var(--text))]">
                  {exp.period}
                </p>
                <p className="mt-0.5 text-xs text-[rgb(var(--muted))]">
                  {exp.location}
                </p>
              </div>
            </div>

            <ul className="mt-4 space-y-2 sm:pl-14">
              {exp.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="text-sm leading-relaxed text-[rgb(var(--muted))]"
                >
                  — {highlight}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
