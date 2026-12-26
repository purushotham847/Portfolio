const skillGroups = [
  {
    category: "AI & Agents",
    items: [
      "LLMs",
      "LangGraph",
      "LangChain",
      "RAG",
      "AI Agents",
      "Tool-Calling",
      "Prompt Engineering",
      "Vector Databases",
      "MCP",
    ],
  },
  {
    category: "ML & Deep Learning",
    items: [
      "PyTorch",
      "MONAI",
      "Hugging Face",
      "Scikit-learn",
      "XGBoost",
      "VideoMAE",
      "AST",
      "ARIMA / GARCH",
    ],
  },
  {
    category: "Backend & Data",
    items: [
      "Python",
      "FastAPI",
      "Django",
      "Django REST",
      "PostgreSQL",
      "MySQL",
      "Java",
      "Spring Boot",
      "REST APIs",
    ],
  },
  {
    category: "Frontend",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML5",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-[rgb(var(--border))] py-14 sm:py-16"
    >
      <h2 className="text-xs font-medium uppercase tracking-widest text-[rgb(var(--muted))]">
        Skills &amp; Stack
      </h2>

      <div className="mt-8 divide-y divide-[rgb(var(--border))]">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="grid grid-cols-1 gap-1.5 py-4 first:pt-0 last:pb-0 sm:grid-cols-12 sm:gap-6"
          >
            <h3 className="text-sm font-medium text-[rgb(var(--text))] sm:col-span-4">
              {group.category}
            </h3>

            <p className="text-sm leading-relaxed text-[rgb(var(--muted))] sm:col-span-8">
              {group.items.join(" · ")}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
