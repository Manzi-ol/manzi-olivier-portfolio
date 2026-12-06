const stats = [
  { value: "100/100", label: "Milestones Shipped" },
  { value: "102", label: "Public Repos" },
  { value: "5", label: "Build Phases" },
  { value: "UR", label: "University" },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <p className="section-subheading">About Me</p>
            <h2 className="section-heading">
              Passionate about tech that{" "}
              <span className="text-accent">matters</span>
            </h2>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                I&apos;m a software engineering student at the{" "}
                <span className="text-white font-medium">University of Rwanda</span>,
                serving as <span className="text-white font-medium">Team Leader of Dev Squad</span>.
                I love building software that solves real problems for real people.
              </p>
              <p>
                My flagship project,{" "}
                <span className="text-accent font-medium">HealthBridge Connect</span>,
                bridges Rwanda&apos;s healthcare access gap through AI triage,
                multilingual support (Kinyarwanda, English, French), and USSD/SMS
                for basic phones — reaching patients without smartphones.
              </p>
              <p>
                I also just completed a{" "}
                <span className="text-white font-medium">100-project roadmap</span> in public:
                {" "}102 repositories across foundations, real-world apps, AI tools, full-stack
                platforms, and flagship builds. Every project ships with a README, tests, and a
                local-only fallback so it runs without API keys or network access.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Problem Solver", "Team Leader", "Open Source", "100-Project Roadmap", "Healthcare Tech"].map((tag) => (
                <span
                  key={tag}
                  className="bg-gray-800 text-gray-300 text-sm px-4 py-1.5 rounded-full border border-gray-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="card text-center">
                <div className="text-4xl font-extrabold text-accent mb-2">{s.value}</div>
                <div className="text-gray-400 text-sm font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
