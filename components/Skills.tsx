const skillGroups = [
  {
    category: "Frontend",
    icon: "🎨",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS"],
  },
  {
    category: "Backend",
    icon: "⚙️",
    skills: ["Node.js", "Prisma", "PostgreSQL", "REST APIs", "USSD/SMS"],
  },
  {
    category: "Programming Languages",
    icon: "💻",
    skills: ["TypeScript", "JavaScript", "C++", "C", "Python", "SQL"],
  },
  {
    category: "Human Languages",
    icon: "🌍",
    skills: ["Kinyarwanda (Native)", "English (Fluent)", "French (Intermediate)", "Swahili (Basic)"],
  },
  {
    category: "Tools & Platforms",
    icon: "🛠️",
    skills: ["Git", "GitHub", "Vercel", "VS Code", "Linux", "Postman", "Figma"],
  },
  {
    category: "AI & Integrations",
    icon: "🤖",
    skills: ["Claude API", "AI Triage", "Multilingual NLP", "OpenAI API", "Prompt Engineering"],
  },
  {
    category: "Soft Skills",
    icon: "🚀",
    skills: ["Team Leadership", "Agile/Scrum", "Problem Solving", "Communication", "Mentoring"],
  },
  {
    category: "Currently Learning",
    icon: "📚",
    skills: ["Docker", "AWS", "React Native", "GraphQL", "Rust"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="section-subheading">What I Know</p>
          <h2 className="section-heading">Skills & Technologies</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {skillGroups.map((group) => (
            <div key={group.category} className="card">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{group.icon}</span>
                <h3 className="text-white font-semibold text-sm">{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-gray-800 text-gray-300 text-xs px-3 py-1.5 rounded-lg border border-gray-700 hover:border-accent/50 hover:text-accent transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
