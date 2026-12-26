"use client";

import { useState } from "react";
import { ArrowUp, Copy, Check } from "lucide-react";

const contactInfo = [
  {
    label: "Email",
    value: "purushothamgowda847@gmail.com",
    href: "mailto:purushothamgowda847@gmail.com",
  },
  {
    label: "Phone",
    value: "+91 7204144705",
    href: "tel:+917204144705",
  },
  {
    label: "Location",
    value: "Bengaluru, Karnataka, India",
    href: "https://maps.google.com/?q=Bangalore,India",
  },
];

const socialLinks = [
  { name: "GitHub", href: "https://github.com/purushotham847" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/purushotham-bm/" },
  { name: "X", href: "https://x.com/Purushotham_007" },
];

export default function Footer() {
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);
  const currentYear = new Date().getFullYear();

  const handleCopy = async (label: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedLabel(label);
      setTimeout(() => setCopiedLabel(null), 1800);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="border-t border-[rgb(var(--border))] py-14 sm:py-16"
    >
      <h2 className="text-xs font-medium uppercase tracking-widest text-[rgb(var(--muted))]">
        Contact
      </h2>

      <div className="mt-6">
        <h3 className="text-xl font-semibold tracking-tight text-[rgb(var(--text))] sm:text-2xl">
          Get in touch.
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-[rgb(var(--muted))]">
          Feel free to reach out for AI engineering roles, collaborations, or
          technical conversations.
        </p>
      </div>

      <div className="mt-8 divide-y divide-[rgb(var(--border))]">
        {contactInfo.map((item) => {
          const isCopied = copiedLabel === item.label;
          const isExternal = item.href.startsWith("http");

          return (
            <div
              key={item.label}
              className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
            >
              <div className="min-w-0">
                <p className="text-xs text-[rgb(var(--muted))]">{item.label}</p>
                <a
                  href={item.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="block truncate text-sm font-medium text-[rgb(var(--text))] hover:underline"
                >
                  {item.value}
                </a>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(item.label, item.value)}
                aria-label={`Copy ${item.label}`}
                className="shrink-0 rounded-md p-2 text-[rgb(var(--muted))] transition-colors hover:text-[rgb(var(--text))]"
              >
                {isCopied ? (
                  <Check className="h-4 w-4 text-[rgb(var(--text))]" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[rgb(var(--border))] pt-6 text-xs text-[rgb(var(--muted))]">
        <div className="flex flex-wrap items-center gap-4">
          <span>© {currentYear} Purushotham BM</span>
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[rgb(var(--border))] underline-offset-4 transition-colors hover:text-[rgb(var(--text))] hover:decoration-[rgb(var(--text))]"
            >
              {social.name}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="inline-flex items-center gap-1 transition-colors hover:text-[rgb(var(--text))]"
        >
          <span>Top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
