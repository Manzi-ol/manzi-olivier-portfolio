export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-4xl mx-auto text-center">
        {/* Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 text-accent text-sm font-mono px-4 py-2 rounded-full">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Available for opportunities
          </div>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 bg-gray-900 border border-gray-800 hover:border-accent/40 text-gray-300 hover:text-white text-sm font-mono px-4 py-2 rounded-full transition-colors"
          >
            <span className="text-accent">100 / 100</span> projects shipped
          </a>
        </div>

        {/* Name */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 animate-slide-up leading-tight">
          Hi, I&apos;m{" "}
          <span className="text-accent">Manzi Olivier</span>
        </h1>

        {/* Tagline */}
        <p className="text-xl md:text-2xl text-gray-400 mb-4 animate-slide-up font-light max-w-2xl mx-auto">
          Full-Stack Developer &amp; Team Leader
        </p>
        <p className="text-base md:text-lg text-gray-500 mb-12 animate-slide-up max-w-2xl mx-auto leading-relaxed">
          Building impactful software for Rwanda and beyond — from AI-powered
          healthcare to a 100-project public roadmap of tools, APIs, and full-stack products.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
          <a href="#projects" className="btn-primary">
            View 100 Projects
          </a>
          <a href="#contact" className="btn-outline">
            Get In Touch
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="mt-20 flex flex-col items-center gap-2 text-gray-600 animate-fade-in">
          <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-gray-600 to-transparent" />
        </div>
      </div>
    </section>
  );
}
