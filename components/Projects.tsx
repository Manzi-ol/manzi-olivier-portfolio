"use client";

import { useEffect, useMemo, useState } from "react";
import { roadmapProjects, roadmapStats } from "@/data/roadmap";

const featured = {
  title: "HealthBridge Connect",
  description:
    "AI-powered healthcare platform bridging Rwanda's access gap. Features AI triage, multilingual support (Kinyarwanda/English/French), USSD/SMS for basic phones, and appointment booking.",
  tags: ["Next.js", "TypeScript", "Prisma", "Claude AI", "Tailwind"],
  github: "https://github.com/Manzi-ol/HealthBridge-Connect",
  link: "https://manzi-ol.github.io/HealthBridge-Connect/",
};

const phaseFilters = [
  { value: 0, label: "All projects", short: "All" },
  { value: 1, label: "Foundations", short: "01" },
  { value: 2, label: "Real Projects", short: "02" },
  { value: 3, label: "AI-Powered", short: "03" },
  { value: 4, label: "Full Stack & Impact", short: "04" },
  { value: 5, label: "Flagship", short: "05" },
];

const phaseCounts = roadmapProjects.reduce<Record<number, number>>(
  (counts, project) => {
    counts[project.phaseNumber] = (counts[project.phaseNumber] ?? 0) + 1;
    return counts;
  },
  {},
);

const liveCount = roadmapProjects.filter((project) => project.liveUrl).length;

function GithubIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m21 21-4.35-4.35m2.35-5.65a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z" />
    </svg>
  );
}

const tagColors: Record<string, string> = {
  python: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
  react: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
  javascript: "text-yellow-300 bg-yellow-300/10 border-yellow-300/20",
  typescript: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  flask: "text-gray-300 bg-gray-300/10 border-gray-300/20",
  "next.js": "text-white bg-white/10 border-white/20",
  django: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  "node.js": "text-lime-400 bg-lime-400/10 border-lime-400/20",
  sqlite: "text-sky-400 bg-sky-400/10 border-sky-400/20",
  html: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  css: "text-blue-300 bg-blue-300/10 border-blue-300/20",
  tailwind: "text-teal-300 bg-teal-300/10 border-teal-300/20",
  postgresql: "text-indigo-400 bg-indigo-400/10 border-indigo-400/20",
  prisma: "text-violet-400 bg-violet-400/10 border-violet-400/20",
  ai: "text-accent bg-accent/10 border-accent/20",
  bonus: "text-purple-300 bg-purple-300/10 border-purple-300/20",
  cli: "text-green-400 bg-green-400/10 border-green-400/20",
};

function tagClass(label: string) {
  const key = label.toLowerCase();
  for (const [name, cls] of Object.entries(tagColors)) {
    if (key === name || key.startsWith(`${name} `)) return cls;
  }
  if (key.includes("python")) return tagColors.python;
  return "text-gray-400 bg-gray-400/10 border-gray-400/20";
}

function Tag({ label }: { label: string }) {
  return (
    <span className={`text-xs font-mono px-2 py-0.5 rounded-md border ${tagClass(label)}`}>
      {label}
    </span>
  );
}

export default function Projects() {
  const [phase, setPhase] = useState(0);
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(12);

  useEffect(() => {
    setVisible(12);
  }, [phase, query]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return roadmapProjects.filter((project) => {
      const inPhase = phase === 0 || project.phaseNumber === phase;
      const haystack = `${project.title} ${project.name} ${project.stack.join(" ")}`.toLowerCase();
      return inPhase && (!q || haystack.includes(q));
    });
  }, [phase, query]);

  const visibleProjects = filtered.slice(0, visible);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="section-subheading">My Work</p>
          <h2 className="section-heading">100 Projects Shipped</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            A public roadmap from first HTML pages to full-stack AI products — {roadmapStats.repositories} repositories
            across {roadmapStats.phases} phases, with every milestone complete.
          </p>
        </div>

        {/* Featured */}
        <div className="relative card bg-gradient-to-br from-accent/20 to-transparent mb-8 overflow-hidden">
          <div className="absolute top-4 right-4 bg-accent/20 text-accent text-xs font-mono px-3 py-1 rounded-full border border-accent/30">
            Featured
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">{featured.title}</h3>
          <p className="text-gray-400 leading-relaxed mb-5 max-w-2xl">{featured.description}</p>
          <div className="flex flex-wrap gap-2 mb-6">
            {featured.tags.map((t) => <Tag key={t} label={t} />)}
          </div>
          <div className="flex flex-wrap gap-4">
            <a href={featured.github} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm">
              <GithubIcon /> GitHub
            </a>
            <a href={featured.link} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-accent hover:text-accent-dark transition-colors text-sm font-medium">
              <ExternalIcon /> Live Demo
            </a>
          </div>
        </div>

        {/* Roadmap */}
        <div className="card bg-gradient-to-br from-accent/10 via-gray-900 to-gray-900 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-accent font-mono text-xs uppercase tracking-widest mb-3">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                {roadmapStats.milestones} / {roadmapStats.milestones} milestones shipped
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                A full roadmap, built in public.
              </h3>
              <p className="text-gray-400 leading-relaxed max-w-2xl">
                {roadmapStats.repositories} public repositories across {roadmapStats.phases} phases — web apps, CLIs,
                APIs, AI tools, and full-stack platforms. Every project has a README, tests, and a local-only fallback.
              </p>
            </div>
            <a
              href="https://github.com/Manzi-ol/Manzi-ol/blob/main/ROADMAP.md"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline inline-flex items-center justify-center gap-2 shrink-0"
            >
              View the roadmap <ExternalIcon />
            </a>
          </div>
          <div className="mt-6 flex items-center gap-3">
            <div className="h-2 flex-1 rounded-full bg-gray-800 overflow-hidden">
              <div className="h-full w-full rounded-full bg-gradient-to-r from-accent-dark to-accent" />
            </div>
            <span className="font-mono text-xs text-accent">100%</span>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div className="flex flex-wrap gap-2">
            {phaseFilters.map((item) => {
              const count = item.value === 0 ? roadmapProjects.length : (phaseCounts[item.value] ?? 0);
              const active = phase === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setPhase(item.value)}
                  className={`text-xs font-mono px-3 py-2 rounded-lg border transition-colors ${
                    active
                      ? "bg-accent text-gray-950 border-accent"
                      : "bg-gray-900 text-gray-400 border-gray-800 hover:border-accent/40 hover:text-white"
                  }`}
                >
                  {item.label} <span className={active ? "text-gray-800" : "text-gray-600"}>{count}</span>
                </button>
              );
            })}
          </div>

          <label className="flex items-center gap-2 bg-gray-900 border border-gray-800 focus-within:border-accent/50 rounded-lg px-3 py-2 text-gray-500">
            <SearchIcon />
            <span className="sr-only">Search projects</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search 100 projects..."
              className="bg-transparent outline-none text-sm text-gray-200 placeholder:text-gray-600 w-full lg:w-56"
            />
          </label>
        </div>

        <div className="flex items-center justify-between gap-4 mb-5">
          <p className="text-xs font-mono text-gray-600">
            Showing {visibleProjects.length} of {filtered.length} repositories
          </p>
          <p className="hidden sm:block text-xs text-gray-600">
            100 milestones · 2 bonus builds · {liveCount} live demos
          </p>
        </div>

        {/* Grid */}
        {visibleProjects.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleProjects.map((project) => (
              <article key={`${project.num}-${project.name}`} className="card flex flex-col gap-3">
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono text-xs text-accent/80">#{project.numLabel}</span>
                  {project.bonus && (
                    <span className="text-[10px] font-mono uppercase tracking-wider text-purple-300 bg-purple-300/10 border border-purple-300/20 px-2 py-0.5 rounded-full">
                      Bonus
                    </span>
                  )}
                </div>
                <h3 className="text-white font-semibold leading-snug">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors"
                  >
                    {project.title}
                  </a>
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((t) => <Tag key={t} label={t} />)}
                </div>
                <div className="mt-auto pt-2 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-gray-600 font-mono">
                    P{project.phaseNumber} · {project.phaseLabel}
                  </span>
                  <div className="flex items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-accent hover:text-accent-dark transition-colors text-xs font-medium"
                      >
                        <ExternalIcon /> Live
                      </a>
                    )}
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-gray-500 hover:text-white transition-colors text-xs"
                    >
                      <GithubIcon /> Repo
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <p className="text-gray-400">No projects match that search.</p>
            <button
              type="button"
              onClick={() => { setQuery(""); setPhase(0); }}
              className="text-accent hover:text-accent-dark text-sm font-medium mt-3"
            >
              Clear filters
            </button>
          </div>
        )}

        {visible < filtered.length && (
          <div className="text-center mt-8">
            <button
              type="button"
              onClick={() => setVisible((count) => count + 24)}
              className="btn-outline inline-flex items-center gap-2"
            >
              Load more projects
            </button>
          </div>
        )}

        <div className="text-center mt-10">
          <a href="https://github.com/Manzi-ol" target="_blank" rel="noopener noreferrer"
            className="btn-outline inline-flex items-center gap-2">
            <GithubIcon /> See all on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
