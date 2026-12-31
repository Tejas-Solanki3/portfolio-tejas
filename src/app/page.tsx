"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  FileText,
  MapPin,
  Briefcase,
  Search,
  Sun,
  Moon,
  ExternalLink,
  Award,
  Terminal,
} from "lucide-react";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
import { portfolioData } from "@/data/portfolioData";
import PikachuCompanion from "@/components/PikachuCompanion";

const HIGHLIGHT_TERMS = [
  "GUI automation",
  "pywinauto",
  "custom automation scripts",
  "user engagement strategies",
  "platform design principles",
  "National-level hackathon",
  "4th Runner-Up",
  "₹50,000 cash prize",
  "₹7,000 prize",
  "PanIIT Alumni India",
  "ITM Group of Institutions",
  "consistent excellence",
  "engineering leadership",
];

function highlightText(text: string) {
  const regex = new RegExp(`(${HIGHLIGHT_TERMS.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  const parts = text.split(regex);
  return parts.map((part, i) =>
    HIGHLIGHT_TERMS.some((term) => term.toLowerCase() === part.toLowerCase()) ? (
      <strong key={i} className="text-[var(--fg)] font-medium">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

const INDEX_ITEMS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function Home() {
  const [isDark, setIsDark] = useState(true);
  const [activeSection, setActiveSection] = useState("about");
  const [projectFilter, setProjectFilter] = useState("All");
  const [skillFilter, setSkillFilter] = useState("All");
  const [mumbaiTime, setMumbaiTime] = useState("");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setMumbaiTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-25% 0px -60% 0px" }
    );

    INDEX_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  const projectCategories = ["All", "AI & Vision", "LLM & Agents"];
  const filteredProjects = portfolioData.projects.filter((p) => {
    if (projectFilter === "All") return true;
    if (projectFilter === "AI & Vision")
      return (
        p.category.includes("Biometrics") ||
        p.category.includes("Vision") ||
        p.category.includes("Pose")
      );
    if (projectFilter === "LLM & Agents") return p.category.includes("LLM");
    return true;
  });

  const skillCategories = ["All", ...portfolioData.skills.map((s) => s.category)];
  const visibleSkills = Array.from(
    new Set(
      skillFilter === "All"
        ? portfolioData.skills.flatMap((s) => s.skills)
        : portfolioData.skills.find((s) => s.category === skillFilter)?.skills ?? []
    )
  );

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] relative selection:bg-yellow-400/20 selection:text-yellow-200">
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-[var(--fg)] origin-left z-50"
      />
      <PikachuCompanion />

      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
        <div className="max-w-[780px] mx-auto px-5 h-14 flex items-center justify-between border-x border-[var(--border)]">
          <a
            href="#"
            className="font-serif-display text-xl tracking-tight text-[var(--fg)] hover:opacity-80 transition-opacity"
          >
            Tejas
          </a>

          <nav className="flex items-center gap-4 sm:gap-5 text-xs sm:text-sm text-[var(--muted)]">
            {[
              { label: "Home", href: "#about", id: "about" },
              { label: "Experience", href: "#experience", id: "experience" },
              { label: "Projects", href: "#projects", id: "projects" },
              { label: "Contact", href: "#contact", id: "contact" },
            ].map((nav) => (
              <motion.a
                key={nav.id}
                href={nav.href}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.94 }}
                className={`relative py-1 transition-colors ${
                  activeSection === nav.id
                    ? "text-[var(--fg)] font-medium"
                    : "hover:text-[var(--fg)]"
                }`}
              >
                {nav.label}
                {activeSection === nav.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[var(--fg)] rounded-full"
                  />
                )}
              </motion.a>
            ))}
            <motion.button
              whileHover={{ scale: 1.08, rotate: 12 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="p-1.5 rounded-md hover:bg-[var(--surface-hover)] text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </motion.button>
          </nav>
        </div>
      </header>

      {/* Main Centered Column */}
      <main className="max-w-[780px] mx-auto border-x border-[var(--border)] relative">
        {/* Sticky Right-Side Index (Desktop) */}
        <aside className="hidden xl:block fixed top-28 left-[calc(50%+420px)] w-36">
          <div className="text-[10px] font-mono uppercase tracking-widest text-[var(--muted)] mb-3">
            Index
          </div>
          <ul className="space-y-2 text-xs font-mono">
            {INDEX_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`flex items-center gap-2 transition-colors ${
                      active
                        ? "text-[var(--fg)] font-medium"
                        : "text-[var(--muted)] hover:text-[var(--fg)]"
                    }`}
                  >
                    <span className="w-3 inline-block text-center">
                      {active ? "—" : ""}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Hero Banner & Profile */}
        <section className="p-5 sm:p-6">
          <div className="w-full h-32 sm:h-36 rounded-xl overflow-hidden border border-[var(--border)] relative bg-[var(--surface)] flex items-center justify-center">
            <img
              src="/banner.gif"
              alt="Portfolio Banner"
              className="h-24 sm:h-28 w-auto object-contain"
            />
          </div>

          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src="/memoji.png"
                alt={portfolioData.about.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl border border-[var(--border)] bg-[var(--surface)] object-cover"
              />
              <div>
                <h1 className="font-serif-display text-3xl sm:text-4xl tracking-tight text-[var(--fg)]">
                  {portfolioData.about.name}
                </h1>
                <p className="text-sm text-[var(--muted)] mt-0.5">
                  {portfolioData.about.role}
                </p>
                <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs font-mono text-[var(--muted)]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    Mumbai, India
                  </span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="w-3 h-3" />
                    Open to opportunities
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="hatched-divider" />

        {/* About Section */}
        <motion.section
          id="about"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="p-5 sm:p-6 scroll-mt-16"
        >
          <div className="flex items-center gap-2.5 mb-4">
            <h2 className="font-serif-display text-2xl sm:text-3xl text-[var(--fg)]">
              About
            </h2>
            <img src="/gifs/emoji-1.gif" alt="" className="w-14 h-14 object-contain" />
          </div>
          <ul className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-[var(--muted)]">
            <li className="flex gap-2.5">
              <span className="text-[var(--fg)] select-none">•</span>
              <span>
                Hey, I&apos;m <strong className="text-[var(--fg)] font-medium">Tejas</strong>, an AI
                Engineer and Software Developer building production-grade intelligent systems, LLM
                agents, and automation workflows.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="text-[var(--fg)] select-none">•</span>
              <span>
                I develop robust AI solutions, from multi-service LLM orchestration and real-time
                computer vision to scalable backend architectures and Windows desktop automation.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="text-[var(--fg)] select-none">•</span>
              <span>
                Driven by tackling complex engineering challenges and delivering performant,
                high-impact products.
              </span>
            </li>
          </ul>

          {/* Developer Snapshot */}
          <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex-1">
              <div className="text-[10px] font-mono uppercase tracking-widest text-[var(--muted)] mb-3">
                Developer Snapshot
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono text-[var(--fg)]">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>LLM Orchestration &amp; AI Agents</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Real-time Computer Vision</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Python, FastAPI &amp; Next.js</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Desktop &amp; Workflow Automation</span>
                </div>
              </div>
            </div>
            <img
              src="/gifs/hacker.gif"
              alt=""
              className="w-20 h-20 rounded-lg object-cover shrink-0 self-end sm:self-center"
            />
          </div>
        </motion.section>

        <div className="hatched-divider" />

        {/* Experience Section (ABOVE Projects as requested) */}
        <motion.section
          id="experience"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="p-5 sm:p-6 scroll-mt-16"
        >
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <h2 className="font-serif-display text-2xl sm:text-3xl text-[var(--fg)]">
                Experience
              </h2>
              <img src="/gifs/emoji-3.gif" alt="" className="w-14 h-14 object-contain" />
            </div>
            <a
              href={portfolioData.resume.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
            >
              Resume ↗
            </a>
          </div>

          <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
            {portfolioData.experience.map((exp, idx) => (
              <div key={idx} className="py-5 first:pt-4 last:pb-1">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1.5">
                  <h3 className="text-base font-medium text-[var(--fg)]">
                    {exp.role}
                  </h3>
                  <span className="text-xs font-mono text-[var(--muted)]">
                    {exp.period}
                  </span>
                </div>
                <div className="text-xs font-mono text-[var(--muted)] mb-3">
                  {exp.company}
                </div>
                <ul className="space-y-1.5 text-sm text-[var(--muted)] leading-relaxed">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-[var(--muted)] select-none">–</span>
                      <span>{highlightText(h)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.section>

        <div className="hatched-divider" />

        {/* Projects Section */}
        <section id="projects" className="p-5 sm:p-6 scroll-mt-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5">
              <h2 className="font-serif-display text-2xl sm:text-3xl text-[var(--fg)]">
                Projects
              </h2>
              <img src="/gifs/emoji-2.gif" alt="" className="w-14 h-14 object-contain" />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {projectCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setProjectFilter(cat)}
                  className={`px-2.5 py-1 rounded-md text-xs font-mono transition-colors ${
                    projectFilter === cat
                      ? "bg-[var(--fg)] text-[var(--bg)] font-medium"
                      : "border border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredProjects.map((project) => (
              <div
                key={project.title}
                className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 flex flex-col justify-between hover:border-white/20 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider border border-[var(--border)] text-[var(--muted)]">
                      {project.liveUrl && (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      )}
                      {project.category}
                    </span>
                    <Terminal className="w-3.5 h-3.5 text-[var(--muted)] opacity-60" />
                  </div>

                  <h3 className="text-base font-semibold text-[var(--fg)] mb-1.5">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[var(--muted)] leading-relaxed mb-4">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.techstack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[11px] font-mono border border-[var(--border)] text-[var(--muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 pt-3 border-t border-[var(--border)] text-xs font-mono text-[var(--muted)]">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[var(--fg)] transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[var(--fg)] transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live</span>
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[var(--fg)] transition-colors"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                        <span>Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="hatched-divider" />

        {/* Achievements Section */}
        <section id="achievements" className="p-5 sm:p-6 scroll-mt-16">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <h2 className="font-serif-display text-2xl sm:text-3xl text-[var(--fg)]">
                Achievements
              </h2>
              <img src="/gifs/emoji-6.gif" alt="" className="w-14 h-14 object-contain" />
            </div>
            <Award className="w-4 h-4 text-[var(--muted)]" />
          </div>

          <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
            {portfolioData.achievements.map((item, idx) => (
              <a
                key={idx}
                href={item.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-4 hover:bg-[var(--surface-hover)] -mx-2 px-2 rounded-lg transition-colors"
              >
                <div>
                  <div className="text-sm font-medium text-[var(--fg)]">
                    {item.title}
                  </div>
                  <p className="text-xs text-[var(--muted)] mt-0.5">
                    {highlightText(item.description)}
                  </p>
                </div>
                <span className="self-start sm:self-center shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-mono border border-[var(--border)] text-[var(--muted)]">
                  {item.badge}
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </a>
            ))}
          </div>
        </section>

        <div className="hatched-divider" />

        {/* Tech Stack / Skills Section */}
        <section id="skills" className="p-5 sm:p-6 scroll-mt-16">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <h2 className="font-serif-display text-2xl sm:text-3xl text-[var(--fg)]">
                Tech Stack
              </h2>
              <img src="/gifs/emoji-4.gif" alt="" className="w-14 h-14 object-contain" />
            </div>
            <span className="text-[11px] font-mono text-[var(--muted)]">
              ( select tab to filter )
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] mb-5">
            {skillCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSkillFilter(cat)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-colors ${
                  skillFilter === cat
                    ? "bg-[var(--fg)] text-[var(--bg)] font-medium"
                    : "text-[var(--muted)] hover:text-[var(--fg)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {visibleSkills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-xs font-mono text-[var(--fg)]"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        <div className="hatched-divider" />

        {/* Scrolled Too Far CTA */}
        <section className="p-8 sm:p-10 text-center">
          <div className="flex items-center justify-center gap-2.5 mb-2">
            <h2 className="font-serif-display text-2xl sm:text-3xl text-[var(--fg)]">
              Scrolled Too Far
            </h2>
            <img src="/gifs/emoji-7.gif" alt="" className="w-16 h-16 object-contain" />
          </div>
          <p className="text-xs sm:text-sm text-[var(--muted)] max-w-md mx-auto mb-5">
            I&apos;m open to AI engineering and software development roles. If your team
            works on intelligent systems, LLMs, or automation, let&apos;s connect.
          </p>
          <a
            href={`mailto:${portfolioData.contact.email}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--fg)] text-[var(--bg)] text-xs font-mono font-medium hover:opacity-90 transition-opacity"
          >
            <span>Let&apos;s Talk</span>
            <span>→</span>
          </a>
        </section>

        <div className="hatched-divider" />

        {/* Contact Bar (at the end) */}
        <section id="contact" className="scroll-mt-16">
          <div className="px-5 sm:px-6 pt-5 pb-3">
            <h2 className="font-serif-display text-2xl sm:text-3xl text-[var(--fg)]">
              Contact
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-[var(--border)]">
            <a
              href={portfolioData.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3.5 text-xs font-mono text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-hover)] border-r border-b sm:border-b-0 border-[var(--border)] transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href={portfolioData.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3.5 text-xs font-mono text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-hover)] sm:border-r border-b sm:border-b-0 border-[var(--border)] transition-colors"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href={`mailto:${portfolioData.contact.email}`}
              className="flex items-center justify-center gap-2 py-3.5 text-xs font-mono text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-hover)] border-r border-[var(--border)] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Mail</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href={portfolioData.resume.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3.5 text-xs font-mono text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-hover)] transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </section>

        <div className="hatched-divider" />

        {/* Footer */}
        <footer className="p-6 text-center text-xs font-mono text-[var(--muted)] space-y-1.5">
          <p className="text-[var(--fg)]">Portfolio of Tejas Solanki</p>
          <p>© {new Date().getFullYear()} • Built with Next.js &amp; Tailwind CSS</p>
          <p className="inline-flex items-center justify-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Mumbai, India</span>
            {mumbaiTime && <span>• {mumbaiTime}</span>}
            <img src="/gifs/emoji-5.gif" alt="" className="w-10 h-10 object-contain ml-1" />
          </p>
        </footer>
      </main>
    </div>
  );
}
