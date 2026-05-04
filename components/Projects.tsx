const featured = {
  title: "HealthBridge Connect",
  description:
    "AI-powered healthcare platform bridging Rwanda's access gap. Features AI triage, multilingual support (Kinyarwanda/English/French), USSD/SMS for basic phones, and appointment booking.",
  tags: ["Next.js", "TypeScript", "Prisma", "Claude AI", "Tailwind"],
  github: "https://github.com/Manzi-ol",
  link: "https://manzi-olivier-portfolio.vercel.app",
};

const projects = [
  {
    title: "Social Media Bot",
    description: "Instagram & TikTok automation bot using official APIs.",
    tags: ["JavaScript", "APIs"],
    github: "https://github.com/Manzi-ol/social-media-bot",
  },
  {
    title: "Crypto Tracker",
    description: "Real-time crypto price tracker using CoinGecko free API.",
    tags: ["Python", "API"],
    github: "https://github.com/Manzi-ol/crypto-tracker",
  },
  {
    title: "URL Shortener",
    description: "Flask URL shortener with SQLite, click tracking, and stats endpoint.",
    tags: ["Python", "Flask", "SQLite"],
    github: "https://github.com/Manzi-ol/url-shortener",
  },
  {
    title: "Weather Dashboard",
    description: "Terminal weather dashboard using OpenWeatherMap API.",
    tags: ["Python", "CLI", "API"],
    github: "https://github.com/Manzi-ol/weather-dashboard",
  },
  {
    title: "Todo REST API",
    description: "RESTful TODO API built with Flask and SQLite.",
    tags: ["Python", "Flask", "REST"],
    github: "https://github.com/Manzi-ol/todo-rest-api",
  },
  {
    title: "News Aggregator",
    description: "RSS news aggregator — fetch headlines from multiple sources.",
    tags: ["Python", "RSS"],
    github: "https://github.com/Manzi-ol/news-aggregator",
  },
  {
    title: "Image Watermarker",
    description: "Add text or logo watermarks to images using Pillow.",
    tags: ["Python", "Pillow"],
    github: "https://github.com/Manzi-ol/image-watermarker",
  },
  {
    title: "Expense Tracker",
    description: "React expense tracker with RWF currency, category charts & budget tracking.",
    tags: ["React", "JavaScript"],
    github: "https://github.com/Manzi-ol/expense-tracker",
  },
  {
    title: "Flashcard App",
    description: "React flashcard study app with 3D flip animation & session tracking.",
    tags: ["React", "JavaScript"],
    github: "https://github.com/Manzi-ol/flashcard-app",
  },
  {
    title: "Color Palette Generator",
    description: "Color palette generator with 5 algorithms, lock swatches & history.",
    tags: ["JavaScript"],
    github: "https://github.com/Manzi-ol/color-palette-generator",
  },
  {
    title: "BMI Calculator",
    description: "React BMI calculator with scale visualization, health tips & history.",
    tags: ["React", "JavaScript"],
    github: "https://github.com/Manzi-ol/bmi-calculator",
  },
  {
    title: "Pomodoro Timer",
    description: "Vanilla JS Pomodoro timer with SVG ring, auto-advance, and session log.",
    tags: ["JavaScript", "CSS"],
    github: "https://github.com/Manzi-ol/pomodoro-timer",
  },
  {
    title: "Number Converter",
    description: "Live binary, octal, decimal & hex converter with step-by-step explanation.",
    tags: ["JavaScript"],
    github: "https://github.com/Manzi-ol/number-converter",
  },
  {
    title: "Markdown Notes",
    description: "React markdown notes app with live preview & localStorage.",
    tags: ["React", "JavaScript"],
    github: "https://github.com/Manzi-ol/markdown-notes",
  },
  {
    title: "File Organizer",
    description: "Python file organizer with dry-run, undo & custom rules.",
    tags: ["Python", "CLI"],
    github: "https://github.com/Manzi-ol/file-organizer",
  },
  {
    title: "Random Quote Generator",
    description: "Inspirational quote generator with categories & Twitter share.",
    tags: ["JavaScript"],
    github: "https://github.com/Manzi-ol/random-quote-generator",
  },
  {
    title: "Unit Converter",
    description: "Unit converter for length, weight, temperature & area.",
    tags: ["JavaScript"],
    github: "https://github.com/Manzi-ol/unit-converter",
  },
  {
    title: "Calculator App",
    description: "Sleek React calculator with history and scientific mode.",
    tags: ["React", "JavaScript"],
    github: "https://github.com/Manzi-ol/calculator-app",
  },
  {
    title: "Password Generator",
    description: "Python CLI password generator with custom options and strength rating.",
    tags: ["Python", "CLI"],
    github: "https://github.com/Manzi-ol/password-generator",
  },
  {
    title: "Todo CLI",
    description: "Python CLI task manager with priorities, due dates & JSON storage.",
    tags: ["Python", "CLI"],
    github: "https://github.com/Manzi-ol/todo-cli",
  },
  {
    title: "Umudugudu Manager",
    description: "Community management system for Rwandan local governance.",
    tags: ["Web App"],
    github: "https://github.com/Manzi-ol/umudugudu-manager",
  },
];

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

const tagColors: Record<string, string> = {
  Python: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
  React: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
  JavaScript: "text-yellow-300 bg-yellow-300/10 border-yellow-300/20",
  TypeScript: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  Flask: "text-gray-300 bg-gray-300/10 border-gray-300/20",
  "Next.js": "text-white bg-white/10 border-white/20",
  CLI: "text-green-400 bg-green-400/10 border-green-400/20",
};

function Tag({ label }: { label: string }) {
  const cls = tagColors[label] ?? "text-gray-400 bg-gray-400/10 border-gray-400/20";
  return (
    <span className={`text-xs font-mono px-2 py-0.5 rounded-md border ${cls}`}>
      {label}
    </span>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="section-subheading">My Work</p>
          <h2 className="section-heading">Projects</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            {projects.length + 1} projects built across web, CLI, APIs, and automation.
          </p>
        </div>

        {/* Featured */}
        <div className="relative card bg-gradient-to-br from-accent/20 to-transparent mb-12 overflow-hidden">
          <div className="absolute top-4 right-4 bg-accent/20 text-accent text-xs font-mono px-3 py-1 rounded-full border border-accent/30">
            Featured
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">{featured.title}</h3>
          <p className="text-gray-400 leading-relaxed mb-5 max-w-2xl">{featured.description}</p>
          <div className="flex flex-wrap gap-2 mb-6">
            {featured.tags.map((t) => <Tag key={t} label={t} />)}
          </div>
          <div className="flex gap-4">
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

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p) => (
            <div key={p.title} className="card flex flex-col gap-3">
              <h3 className="text-white font-semibold">{p.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed flex-1">{p.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {p.tags.map((t) => <Tag key={t} label={t} />)}
              </div>
              <a href={p.github} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-xs mt-1 w-fit">
                <GithubIcon /> View on GitHub
              </a>
            </div>
          ))}
        </div>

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
