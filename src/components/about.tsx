"use client";

import Image from "next/image";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-[rgb(var(--border))] py-14 sm:py-16"
    >
      <h2 className="text-xs font-medium uppercase tracking-widest text-[rgb(var(--muted))]">
        About
      </h2>

      <div className="mt-8 grid grid-cols-1 items-start gap-6 sm:grid-cols-12 sm:gap-8">
        <div className="sm:col-span-4">
          <div className="relative aspect-[4/5] w-44 overflow-hidden rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] sm:w-full">
            <Image
              src={`${basePath}/myImages/img-2.jpeg`}
              alt="Purushotham BM"
              fill
              className="object-cover"
              sizes="(max-width: 640px) 176px, 220px"
              priority
            />
          </div>
        </div>

        <div className="space-y-4 text-sm leading-relaxed text-[rgb(var(--muted))] sm:col-span-8">
          <p className="font-medium text-[rgb(var(--text))]">
            I work across the full stack of applied AI—training and fusing
            models, wiring up agentic workflows, and shipping the APIs and
            interfaces around them.
          </p>
          <p>
            Currently, I&apos;m an AI Engineer at Sentius Technologies in
            Bengaluru, working on multimodal deep learning, LLM-powered agents,
            and Python backend services.
          </p>
          <p>
            Previously, I interned at the Defence Research and Development
            Organisation (DRDO), where I built a secure, offline-capable
            Translation Management System with Django and PostgreSQL to help
            curate AI datasets for underrepresented languages.
          </p>
        </div>
      </div>
    </section>
  );
}
