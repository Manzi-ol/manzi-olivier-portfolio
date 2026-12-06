const experiences = [
  {
    role: "Independent Builder — 100 Projects Roadmap",
    org: "GitHub / Open Source",
    period: "2026",
    type: "Project",
    description:
      "Shipped 100 numbered milestones across 102 public repositories — from HTML/CSS foundations and Python CLIs to AI tools, Django platforms, and Next.js flagship products. Every repository includes a README, tests, and a local-only fallback.",
    tags: ["Next.js", "Django", "Flask", "Node.js", "AI", "Open Source"],
  },
  {
    role: "Team Leader — Dev Squad",
    org: "University of Rwanda",
    period: "2024 – Present",
    type: "Academic",
    description:
      "Lead a team of developers building software solutions. Coordinate sprints, review code, mentor teammates, and drive technical decisions for group projects.",
    tags: ["Leadership", "Agile", "Next.js", "TypeScript"],
  },
  {
    role: "Lead Developer — HealthBridge Connect",
    org: "Self-initiated / UR Project",
    period: "2024 – Present",
    type: "Project",
    description:
      "Architected and built an AI-powered healthcare platform targeting Rwanda's access gap. Implemented AI triage, USSD/SMS integration for basic phones, and multilingual support (Kinyarwanda, English, French).",
    tags: ["Next.js", "Prisma", "Claude AI", "PostgreSQL", "USSD"],
  },
  {
    role: "Software Engineering Student",
    org: "University of Rwanda",
    period: "2023 – Present",
    type: "Education",
    description:
      "Pursuing a degree in Software Engineering. Coursework covers algorithms, data structures, databases, web development, and software architecture.",
    tags: ["C++", "Algorithms", "Databases", "Web Dev"],
  },
];

const typeColors: Record<string, string> = {
  Academic: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  Project: "bg-accent/10 text-accent border-accent/20",
  Education: "bg-purple-500/10 text-purple-400 border-purple-500/20",
};

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-gray-900/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="section-subheading">My Journey</p>
          <h2 className="section-heading">Experience</h2>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-gray-700 to-transparent md:-translate-x-px hidden md:block" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <div
                key={i}
                className={`relative md:grid md:grid-cols-2 md:gap-12 items-start ${
                  i % 2 === 0 ? "" : "md:[&>div:first-child]:order-2"
                }`}
              >
                {/* Dot */}
                <div className="hidden md:block absolute left-1/2 top-6 w-3 h-3 rounded-full bg-accent -translate-x-1.5 ring-4 ring-gray-950" />

                {/* Date side */}
                <div className={`hidden md:flex items-start ${i % 2 === 0 ? "justify-end pr-10" : "justify-start pl-10 order-2"}`}>
                  <div className="text-right">
                    <span className="font-mono text-sm text-gray-500">{exp.period}</span>
                    <div className="mt-1">
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${typeColors[exp.type]}`}>
                        {exp.type}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card */}
                <div className={`card ${i % 2 === 0 ? "md:pl-10" : "md:pr-10"}`}>
                  {/* Mobile date */}
                  <div className="flex items-center gap-3 mb-3 md:hidden">
                    <span className="font-mono text-xs text-gray-500">{exp.period}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${typeColors[exp.type]}`}>
                      {exp.type}
                    </span>
                  </div>
                  <h3 className="text-white font-semibold text-lg">{exp.role}</h3>
                  <p className="text-accent text-sm font-mono mb-3">{exp.org}</p>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((t) => (
                      <span key={t} className="bg-gray-800 text-gray-300 text-xs px-2 py-1 rounded-md border border-gray-700">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
