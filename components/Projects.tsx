const projects = [
  {
    title: "HealthBridge Connect",
    description:
      "AI-powered healthcare platform bridging Rwanda's access gap. Features AI triage, multilingual support (Kinyarwanda/English/French), USSD/SMS for basic phones, and appointment booking.",
    tags: ["Next.js", "TypeScript", "Prisma", "AI", "Tailwind"],
    featured: true,
    color: "from-accent/20 to-transparent",
    link: "#",
    github: "#",
  },
  {
    title: "Expense Tracker",
    description:
      "Track income and expenses with categories, charts, and monthly summaries. Clean UI with local persistence.",
    tags: ["React", "JavaScript", "CSS"],
    featured: false,
    color: "from-blue-500/20 to-transparent",
    link: "#",
    github: "#",
  },
  {
    title: "Flashcard App",
    description:
      "Study smarter with digital flashcards. Create decks, flip cards, and track your progress session by session.",
    tags: ["React", "JavaScript", "Local Storage"],
    featured: false,
    color: "from-purple-500/20 to-transparent",
    link: "#",
    github: "#",
  },
  {
    title: "Password Generator",
    description:
      "Generate strong, customizable passwords with length control, character sets, and one-click copy.",
    tags: ["JavaScript", "HTML", "CSS"],
    featured: false,
    color: "from-yellow-500/20 to-transparent",
    link: "#",
    github: "#",
  },
  {
    title: "Pomodoro Timer",
    description:
      "Boost productivity with the Pomodoro technique — customizable work/break intervals with audio alerts.",
    tags: ["React", "JavaScript"],
    featured: false,
    color: "from-red-500/20 to-transparent",
    link: "#",
    github: "#",
  },
  {
    title: "Todo CLI",
    description:
      "Command-line task manager built in C++. Add, complete, and delete tasks straight from your terminal.",
    tags: ["C++", "CLI"],
    featured: false,
    color: "from-green-500/20 to-transparent",
    link: "#",
    github: "#",
  },
];

function ExternalIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="section-subheading">My Work</p>
          <h2 className="section-heading">Featured Projects</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            A selection of things I&apos;ve built — from healthcare platforms to everyday tools.
          </p>
        </div>

        {/* Featured */}
        {featured.map((p) => (
          <div
            key={p.title}
            className={`relative card bg-gradient-to-br ${p.color} mb-8 overflow-hidden`}
          >
            <div className="absolute top-4 right-4 bg-accent/20 text-accent text-xs font-mono px-3 py-1 rounded-full border border-accent/30">
              Featured
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">{p.title}</h3>
            <p className="text-gray-400 leading-relaxed mb-5 max-w-2xl">{p.description}</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {p.tags.map((t) => (
                <span key={t} className="bg-gray-800 text-accent text-xs font-mono px-3 py-1 rounded-full">
                  {t}
                </span>
              ))}
            </div>
            <div className="flex gap-4">
              <a href={p.github} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm">
                <GithubIcon /> GitHub
              </a>
              <a href={p.link} className="flex items-center gap-2 text-accent hover:text-accent-dark transition-colors text-sm font-medium">
                <ExternalIcon /> Live Demo
              </a>
            </div>
          </div>
        ))}

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((p) => (
            <div key={p.title} className={`card bg-gradient-to-br ${p.color}`}>
              <h3 className="text-lg font-bold text-white mb-2">{p.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">{p.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {p.tags.map((t) => (
                  <span key={t} className="bg-gray-800/80 text-gray-300 text-xs font-mono px-2 py-1 rounded-md">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-4 mt-auto">
                <a href={p.github} className="flex items-center gap-1 text-gray-500 hover:text-white transition-colors text-xs">
                  <GithubIcon /> Code
                </a>
                <a href={p.link} className="flex items-center gap-1 text-gray-500 hover:text-accent transition-colors text-xs">
                  <ExternalIcon /> Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
