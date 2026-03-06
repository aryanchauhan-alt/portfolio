"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ExternalLink,
  ChevronDown,
  MapPin,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Bot,
  Menu,
  X,
} from "lucide-react";

/* ─── Data ─────────────────────────────────────────────────────────── */

const NAV_LINKS = ["About", "Skills", "Projects", "Contact"];

const SKILLS = [
  {
    category: "Languages",
    icon: <Code2 className="w-5 h-5" />,
    items: ["Java", "Python", "TypeScript", "JavaScript", "SQL", "HTML", "CSS"],
  },
  {
    category: "Frontend",
    icon: <Globe className="w-5 h-5" />,
    items: ["React.js", "Next.js", "Vite", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Backend",
    icon: <Layers className="w-5 h-5" />,
    items: ["Spring Boot", "FastAPI", "REST APIs", "WebSockets", "JWT Auth"],
  },
  {
    category: "AI / ML",
    icon: <Bot className="w-5 h-5" />,
    items: ["LangChain", "LangGraph", "RAG Systems", "TensorFlow.js", "Gemini API", "Groq API"],
  },
  {
    category: "Databases",
    icon: <Database className="w-5 h-5" />,
    items: ["PostgreSQL", "Supabase", "Redis", "ChromaDB"],
  },
  {
    category: "DevOps & Tools",
    icon: <Cpu className="w-5 h-5" />,
    items: ["Docker", "Docker Compose", "Vercel", "Render", "Git", "OAuth 2.0"],
  },
];

const PROJECTS = [
  {
    name: "WasteVisionX",
    tagline: "AI-powered smart waste management platform",
    description:
      "A production-grade platform combining multimodal AI, edge inference, and geospatial visualisation to tackle urban waste management. Features real-time object detection in the browser using TensorFlow.js, Gemini multimodal AI for waste classification and verification, and an interactive Mapbox 3D simulation for waste flow analysis.",
    tech: ["Next.js 15", "TensorFlow.js", "Gemini AI", "Mapbox", "PostgreSQL", "Drizzle ORM", "Razorpay"],
    highlights: [
      "Edge AI — TensorFlow.js object detection running entirely in the browser",
      "Gemini multimodal AI for waste classification & real-time verification",
      "Mapbox 3D geospatial simulation with live data overlays",
      "Full payment integration with Razorpay",
    ],
    github: "https://github.com/aryanchauhan-alt",
    color: "from-emerald-500/20 to-teal-500/10",
    border: "border-emerald-500/30",
    accent: "text-emerald-400",
    badge: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
  },
  {
    name: "DoorStep",
    tagline: "Urban Company–style home services marketplace",
    description:
      "A full-stack service marketplace with enterprise-grade backend architecture. Role-based authentication (customer, provider, admin), real-time booking & status updates via WebSockets, Redis caching layer, and a Next.js frontend. Built with microservice-style separation and containerised with Docker.",
    tech: ["Java Spring Boot", "Next.js", "PostgreSQL", "Redis", "WebSockets", "JWT", "Docker"],
    highlights: [
      "Role-based JWT authentication (customer / provider / admin)",
      "Real-time booking updates via WebSockets",
      "Redis caching for performance-critical endpoints",
      "Fully containerised with Docker Compose",
    ],
    github: "https://github.com/aryanchauhan-alt/DoorStep",
    color: "from-blue-500/20 to-indigo-500/10",
    border: "border-blue-500/30",
    accent: "text-blue-400",
    badge: "bg-blue-500/10 text-blue-300 border-blue-500/20",
  },
  {
    name: "Mindwave AI",
    tagline: "Multi-agent mental wellness AI system",
    description:
      "An advanced LLM-powered mental wellness platform using multi-agent architecture with LangGraph. Features a persistent RAG memory system using ChromaDB for personalised context, emotion analysis pipeline, and n8n automation workflows. Each conversation is contextually aware across sessions.",
    tech: ["FastAPI", "LangChain", "LangGraph", "ChromaDB", "Supabase", "Groq LLM", "n8n"],
    highlights: [
      "Multi-agent architecture orchestrated with LangGraph",
      "Persistent RAG memory via ChromaDB vector search",
      "Emotion analysis pipeline for personalised responses",
      "n8n automation workflows for background tasks",
    ],
    github: "https://github.com/aryanchauhan-alt",
    color: "from-violet-500/20 to-purple-500/10",
    border: "border-violet-500/30",
    accent: "text-violet-400",
    badge: "bg-violet-500/10 text-violet-300 border-violet-500/20",
  },
];

/* ─── FadeIn helper ─────────────────────────────────────────────────── */

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Page ──────────────────────────────────────────────────────────── */

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* ── Navbar ── */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800/60 shadow-xl" : ""
        }`}
      >
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-bold text-lg tracking-tight"
          >
            <span className="text-indigo-400">AC</span>
            <span className="text-zinc-400">.</span>
          </motion.span>

          {/* Desktop nav */}
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="hidden md:flex items-center gap-8"
          >
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <button
                  onClick={() => scrollTo(link)}
                  className="text-sm text-zinc-400 hover:text-white transition-colors"
                >
                  {link}
                </button>
              </li>
            ))}
            <li>
              <a
                href="https://github.com/aryanchauhan-alt"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
            </li>
          </motion.ul>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-zinc-400 hover:text-white"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-zinc-900 border-b border-zinc-800 px-6 pb-4 space-y-3"
            >
              {NAV_LINKS.map((link) => (
                <button
                  key={link}
                  onClick={() => scrollTo(link)}
                  className="block w-full text-left text-zinc-300 hover:text-white py-2 text-sm"
                >
                  {link}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── Hero ── */}
      <section className="min-h-screen flex flex-col items-center justify-center relative px-6 pt-16 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-3xl" />
          <div className="absolute top-2/3 left-1/4 w-[300px] h-[300px] bg-violet-600/8 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium mb-8"
          >
            <MapPin className="w-3.5 h-3.5" /> Bangalore, India
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tight mb-6"
          >
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-pink-400 bg-clip-text text-transparent">
              Aryan Chauhan
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-zinc-400 mb-4 font-medium"
          >
            Full-Stack Developer &amp; AI Engineer
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-zinc-500 text-lg max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            B.E. Information Science @ RVCE &apos;28 · Building production-grade web apps,
            multi-agent AI systems, and everything in between.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <button
              onClick={() => scrollTo("Projects")}
              className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold transition-all hover:scale-105 shadow-lg shadow-indigo-500/20"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollTo("Contact")}
              className="px-8 py-3.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl font-semibold transition-all border border-zinc-700 hover:scale-105"
            >
              Get in Touch
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex justify-center gap-6 mt-10"
          >
            {[
              { icon: <Github className="w-5 h-5" />, href: "https://github.com/aryanchauhan-alt" },
              { icon: <Linkedin className="w-5 h-5" />, href: "https://www.linkedin.com/in/aryanchauhan-2006" },
              { icon: <Mail className="w-5 h-5" />, href: "mailto:aryanchauhan31@icloud.com" },
            ].map(({ icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-zinc-800/60 border border-zinc-700/50 text-zinc-400 hover:text-white hover:border-indigo-500/50 hover:bg-zinc-700 transition-all"
              >
                {icon}
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="w-6 h-6 text-zinc-600 animate-bounce" />
        </motion.div>
      </section>

      {/* ── About ── */}
      <section id="about" className="py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-black mb-2">About</h2>
            <div className="w-12 h-1 bg-indigo-500 rounded mb-12" />
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <FadeIn delay={0.1}>
              <p className="text-zinc-300 text-lg leading-relaxed mb-6">
                I&apos;m a second-year Information Science student at{" "}
                <span className="text-indigo-400 font-semibold">R.V. College of Engineering, Bangalore</span>{" "}
                with a CGPA of <span className="text-indigo-400 font-semibold">9.83</span>.
              </p>
              <p className="text-zinc-400 text-lg leading-relaxed mb-6">
                I build full-stack products and AI systems — from enterprise backends with Spring Boot &amp; Docker
                to multi-agent LLM pipelines with LangGraph. I care deeply about clean architecture,
                real-world impact, and shipping things that actually work.
              </p>
              <p className="text-zinc-500 text-base leading-relaxed">
                When I&apos;m not coding, I&apos;m exploring new AI research, contributing to open source,
                or thinking about system design.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "CGPA", value: "9.83", sub: "out of 10" },
                  { label: "Year", value: "2nd", sub: "B.E. ISE" },
                  { label: "Projects", value: "10+", sub: "built & shipped" },
                  { label: "Focus", value: "AI + FS", sub: "Full-Stack & AI" },
                ].map(({ label, value, sub }) => (
                  <div key={label} className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 text-center">
                    <div className="text-3xl font-black text-indigo-400 mb-1">{value}</div>
                    <div className="text-xs text-zinc-500 uppercase tracking-wider">{label}</div>
                    <div className="text-xs text-zinc-600 mt-0.5">{sub}</div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Skills ── */}
      <section id="skills" className="py-28 px-6 bg-zinc-900/40">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-black mb-2">Skills</h2>
            <div className="w-12 h-1 bg-indigo-500 rounded mb-12" />
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILLS.map((group, i) => (
              <FadeIn key={group.category} delay={i * 0.07}>
                <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 h-full hover:border-indigo-500/40 transition-colors group">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500/20 transition-colors">
                      {group.icon}
                    </div>
                    <h3 className="font-bold text-white">{group.category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="px-3 py-1 text-xs font-medium rounded-lg bg-zinc-800 text-zinc-300 border border-zinc-700/50">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Projects ── */}
      <section id="projects" className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-black mb-2">Projects</h2>
            <div className="w-12 h-1 bg-indigo-500 rounded mb-4" />
            <p className="text-zinc-500 mb-12 text-lg">A selection of my best work — each built end-to-end.</p>
          </FadeIn>

          <div className="flex flex-col gap-10">
            {PROJECTS.map((project, i) => (
              <FadeIn key={project.name} delay={i * 0.1}>
                <div className={`rounded-3xl bg-gradient-to-br ${project.color} border ${project.border} p-8 hover:scale-[1.01] transition-transform`}>
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                    <div>
                      <h3 className={`text-2xl font-black mb-1 ${project.accent}`}>{project.name}</h3>
                      <p className="text-zinc-300 font-medium">{project.tagline}</p>
                    </div>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 hover:text-white text-sm font-medium transition-colors"
                    >
                      <Github className="w-4 h-4" /> GitHub <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>
                  </div>

                  <p className="text-zinc-400 leading-relaxed mb-6">{project.description}</p>

                  <ul className="grid sm:grid-cols-2 gap-2 mb-6">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-zinc-300">
                        <span className={`${project.accent} mt-0.5 flex-shrink-0`}>▸</span>
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className={`px-3 py-1 text-xs font-semibold rounded-lg border ${project.badge}`}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="py-28 px-6 bg-zinc-900/40">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-4xl font-black mb-2">Get in Touch</h2>
            <div className="w-12 h-1 bg-indigo-500 rounded mx-auto mb-6" />
            <p className="text-zinc-400 text-lg mb-12">
              Open to internships, collaborations, and interesting problems. Feel free to reach out — I reply fast.
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="grid sm:grid-cols-3 gap-4 mb-10">
              {[
                { icon: <Mail className="w-5 h-5" />, label: "Email", value: "aryanchauhan31@icloud.com", href: "mailto:aryanchauhan31@icloud.com" },
                { icon: <Phone className="w-5 h-5" />, label: "Phone", value: "+91 8073452017", href: "tel:+918073452017" },
                { icon: <Linkedin className="w-5 h-5" />, label: "LinkedIn", value: "aryanchauhan-2006", href: "https://www.linkedin.com/in/aryanchauhan-2006" },
              ].map(({ icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-indigo-500/50 hover:bg-zinc-800 transition-all group"
                >
                  <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500/20 transition-colors">
                    {icon}
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">{label}</div>
                    <div className="text-sm text-zinc-300 font-medium">{value}</div>
                  </div>
                </a>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="flex justify-center gap-4 flex-wrap">
              <a
                href="https://github.com/aryanchauhan-alt"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-xl text-white font-medium transition-all hover:scale-105"
              >
                <Github className="w-5 h-5" /> GitHub Profile
              </a>
              <a
                href="https://www.linkedin.com/in/aryanchauhan-2006"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white font-medium transition-all hover:scale-105"
              >
                <Linkedin className="w-5 h-5" /> LinkedIn
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-8 px-6 border-t border-zinc-800 text-center">
        <p className="text-zinc-600 text-sm">
          © 2026 Aryan Chauhan · Built with Next.js &amp; Tailwind CSS
        </p>
      </footer>
    </div>
  );
}
