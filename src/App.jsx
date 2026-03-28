import { useState, useEffect, useRef } from "react";

const portfolioData = {
  name: "Macee Khalid",
  title: "Frontend Developer",
  tagline: "Crafting digital experiences that leave a mark.",
  about:
    "I'm a passionate frontend developer who turns ideas into sleek, performant web experiences. I love clean code, bold design, and building things that matter. Currently open to full-time roles and freelance projects.",
  email: "m.k.moderncodes@gmail.com",
  github: "https://github.com/mkmoderncodes",
  instagram: "https://instagram.com/_macee.khalid",
  skills: [
    { name: "React", level: 90, icon: "⚛️" },
    { name: "TypeScript", level: 82, icon: "🟦" },
    { name: "Tailwind CSS", level: 88, icon: "🎨" },
    { name: "Node.js", level: 74, icon: "🟩" },
    { name: "Next.js", level: 78, icon: "▲" },
    { name: "Figma", level: 70, icon: "🖌️" },
    { name: "Git & GitHub", level: 85, icon: "🔗" },
    { name: "REST APIs", level: 80, icon: "🔌" },
  ],
  projects: [
    {
      title: "CurrencyConvertor",
      description:
        "Converts between 20 world currencies using approximate USD-relative rates. Includes a quick-compare grid for favourite currencies, a conversion history log, and a swap button with animated rotation.",
      tags: [
        "React",
        "useState",
        "Currency Rates",
        "Utility Functions",
        "Number Formatting",
        "Swap Animation",
        "Conversion History",
        "Intl AP",
      ],
      emoji: "💱",
      color: "#FF6B6B",
      live: "https://macee-currency-convertor.vercel.app/",
      github: "https://github.com/mkmoderncodes/Macee-CurrencyConvertor",
    },
    {
      title: "Todo",
      description:
        "A fully-featured task manager with categories, priority levels (high/medium/low), inline editing, search, filter by status, sort by newest/priority/A–Z, animated progress bar, and bulk delete for completed tasks.",
      tags: [
        "React",
        "useState",
        "Custom Hook",
        "CRUD",
        "Operations",
        "Inline Editing",
        "Filter & Sort",
        "CSS Animations",
        "Component Composition",
        "Utility Functions",
      ],
      emoji: "✅",
      color: "#4ECDC4",
      live: "https://macee-todo.vercel.app/",
      github: "https://github.com/mkmoderncodes/Todo",
    },
    {
      title: "Memory Game",
      description:
        "A classic emoji pair-matching game with Easy/Medium/Hard difficulty settings. Tracks moves, highlights best and worst laps, has a countdown timer per difficulty, and saves your best score per mode.",
      tags: [
        "React",
        "Custom Hook",
        "useCallback",
        "Game Logic",
        "Flip Animation",
        "Array Shuffle",
        "Difficulty Levels",
        "Best Score Tracking",
      ],
      emoji: "🃏",
      color: "#A78BFA",
      live: "https://macee-memory-game.vercel.app/",
      github: "https://github.com/mkmoderncodes/Macee-MemoryGame",
    },
    {
      title: "Blog",
      description:
        "A developer blog with featured posts, category filtering, live search, per-post like button, full article reader view, and an email newsletter subscription form — with dark/light mode toggle.",
      tags: [
        "React",
        "useState",
        "Multi-view Navigation",
        "Search & Filter",
        "Dark / Light Mode",
        "Component Splitting",
        "Newsletter Form",
        "Prop Drilling",
      ],
      emoji: "📝",
      color: "#FCD34D",
      live: "https://macee-blog.vercel.app/",
      github: "https://github.com/mkmoderncodes/Macee-Blog",
    },
    {
      title: "Quote Generator",
      description:
        "Pulls random quotes from a curated library across 6 categories (Motivation, Wisdom, Life, Philosophy, Humor, Inspiration). Includes a favorites list, copy to clipboard, Web Share API integration, and a quote history trail.",
      tags: [
        "React",
        "useState",
        "Clipboard API",
        "Web Share API",
        "Array Manipulation",
        "Favourites List",
        "Fade Animation",
        "Static Data",
      ],
      emoji: "✨",
      color: "#34D399",
      live: "https://macee-quote-generator.vercel.app/",
      github: "https://github.com/mkmoderncodes/Macee-QuoteGenerator",
    },
    {
      title: "StockViz",
      description:
        "Interactive stock trading dashboard with live charts, portfolio tracker, and news feed integration.",
      tags: ["React", "D3.js", "Recharts"],
      emoji: "📈",
      color: "#F97316",
      live: "#",
      github: "#",
    },
  ],
  experience: [
    {
      role: "Frontend Developer Intern",
      company: "TechNova Inc.",
      period: "Jun 2023 – Dec 2023",
      desc: "Built reusable UI components in React, improved page load speed by 40%, and collaborated on a design system used by 3 teams.",
    },
    {
      role: "Freelance Web Developer",
      company: "Self-employed",
      period: "Jan 2024 – Present",
      desc: "Delivered 8+ client projects including e-commerce stores, portfolios, and dashboards. Average client satisfaction: 5⭐",
    },
  ],
};

// ── Animated number counter ──────────────────────────────────────────────
function Counter({ target, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const step = target / 50;
          const timer = setInterval(() => {
            start += step;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 30);
        }
      },
      { threshold: 0.5 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

// ── Skill bar ────────────────────────────────────────────────────────────
function SkillBar({ skill, dark, index }) {
  const [animated, setAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setAnimated(true), index * 80);
        }
      },
      { threshold: 0.3 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-sm font-semibold flex items-center gap-1">
          <span>{skill.icon}</span> {skill.name}
        </span>
        <span
          className="text-sm font-mono font-bold"
          style={{ color: "#FF6B6B" }}
        >
          {skill.level}%
        </span>
      </div>
      <div
        className="h-2 rounded-full overflow-hidden"
        style={{
          background: dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
        }}
      >
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: animated ? `${skill.level}%` : "0%",
            background: "linear-gradient(90deg, #FF6B6B, #A78BFA)",
          }}
        />
      </div>
    </div>
  );
}

// ── Project card ─────────────────────────────────────────────────────────
function ProjectCard({ project, dark }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer"
      style={{
        background: dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)",
        border: `1px solid ${hovered ? project.color : dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hovered ? `0 20px 60px ${project.color}33` : "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="p-6 flex items-center gap-3"
        style={{ borderBottom: `2px solid ${project.color}` }}
      >
        <span className="text-3xl">{project.emoji}</span>
        <h3 className="text-xl font-bold">{project.title}</h3>
      </div>
      <div className="p-6">
        <p className="text-sm leading-relaxed mb-4 opacity-70">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 rounded-md text-xs font-semibold"
              style={{
                background: `${project.color}22`,
                color: project.color,
                border: `1px solid ${project.color}44`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-3">
          <a
            href={project.live}
            className="flex-1 py-2 rounded-lg text-center text-sm font-bold text-white transition-opacity hover:opacity-80"
            style={{ background: project.color }}
          >
            Live Demo ↗
          </a>
          <a
            href={project.github}
            className="flex-1 py-2 rounded-lg text-center text-sm font-bold transition-all hover:opacity-80"
            style={{
              border: `1px solid ${project.color}`,
              color: project.color,
            }}
          >
            GitHub →
          </a>
        </div>
      </div>
    </div>
  );
}

// ── Main Portfolio ────────────────────────────────────────────────────────
export default function Portfolio() {
  const [dark, setDark] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const titles = [
    "Frontend Developer",
    "UI/UX Enthusiast",
    "React Specialist",
    "Problem Solver",
  ];
  const titleRef = useRef({ titleIdx: 0, charIdx: 0, deleting: false });

  // Typing animation
  useEffect(() => {
    const tick = () => {
      const { titleIdx, charIdx, deleting } = titleRef.current;
      const current = titles[titleIdx];

      if (!deleting && charIdx < current.length) {
        setTypedText(current.slice(0, charIdx + 1));
        titleRef.current.charIdx++;
      } else if (!deleting && charIdx === current.length) {
        setTimeout(() => {
          titleRef.current.deleting = true;
        }, 1500);
      } else if (deleting && charIdx > 0) {
        setTypedText(current.slice(0, charIdx - 1));
        titleRef.current.charIdx--;
      } else if (deleting && charIdx === 0) {
        titleRef.current.deleting = false;
        titleRef.current.titleIdx = (titleIdx + 1) % titles.length;
      }
    };
    const interval = setInterval(tick, 80);
    return () => clearInterval(interval);
  }, []);

  // Scroll spy
  useEffect(() => {
    const sections = [
      "home",
      "about",
      "skills",
      "projects",
      "experience",
      "contact",
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.4 },
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const bg = dark ? "#0D0D0F" : "#F8F7F4";
  const text = dark ? "#F0EEE9" : "#1A1A2E";
  const cardBg = dark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)";
  const border = dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
  const navBg = dark ? "rgba(13,13,15,0.85)" : "rgba(248,247,244,0.85)";

  const navLinks = [
    "home",
    "about",
    "skills",
    "projects",
    "experience",
    "contact",
  ];

  const handleFormChange = (e) =>
    setFormState({ ...formState, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setFormState({ name: "", email: "", message: "" });
  };

  return (
    <div
      style={{
        background: bg,
        color: text,
        fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
        minHeight: "100vh",
        transition: "background 0.4s, color 0.4s",
      }}
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&family=Syne:wght@700;800&display=swap');
        * { scroll-behavior: smooth; box-sizing: border-box; }
        ::selection { background: #FF6B6B44; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #FF6B6B; border-radius: 4px; }
        .syne { font-family: 'Syne', sans-serif; }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes pulse-ring {
          0% { transform: scale(0.8); opacity: 1; }
          100% { transform: scale(2); opacity: 0; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-slideUp { animation: slideUp 0.7s ease forwards; }
        .animate-fadeIn { animation: fadeIn 0.5s ease forwards; }
        .float { animation: float 4s ease-in-out infinite; }
        .gradient-text {
          background: linear-gradient(135deg, #FF6B6B, #A78BFA);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .cursor-blink {
          display: inline-block;
          width: 2px;
          height: 1.1em;
          background: #FF6B6B;
          margin-left: 2px;
          vertical-align: text-bottom;
          animation: blink 0.8s step-end infinite;
        }
        @keyframes blink {
          50% { opacity: 0; }
        }
        .noise::before {
          content: '';
          position: fixed;
          top: 0; left: 0; width: 100%; height: 100%;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 9999;
          opacity: 0.025;
        }
        .section-animate {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .section-animate.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      {/* ── NAV ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl"
        style={{
          background: navBg,
          borderBottom: `1px solid ${border}`,
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span
            className="syne text-xl font-bold gradient-text cursor-pointer"
            onClick={() => scrollTo("home")}
          >
            &lt;Macee /&gt;
          </span>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className="text-sm font-medium capitalize transition-all duration-200 hover:opacity-100"
                style={{
                  opacity: activeSection === link ? 1 : 0.5,
                  color: activeSection === link ? "#FF6B6B" : text,
                  fontWeight: activeSection === link ? "700" : "500",
                }}
              >
                {link}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {/* Dark/Light toggle */}
            <button
              onClick={() => setDark(!dark)}
              className="w-12 h-6 rounded-full relative transition-all duration-300 flex items-center px-1"
              style={{ background: dark ? "#FF6B6B" : "#A78BFA" }}
            >
              <div
                className="w-4 h-4 rounded-full bg-white transition-all duration-300 flex items-center justify-center text-xs"
                style={{
                  transform: dark ? "translateX(0)" : "translateX(24px)",
                }}
              >
                {dark ? "🌙" : "☀️"}
              </div>
            </button>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              style={{ opacity: 0.7 }}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            className="md:hidden px-6 pb-4 flex flex-col gap-3 animate-fadeIn"
            style={{ borderTop: `1px solid ${border}` }}
          >
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className="text-left text-sm font-medium capitalize py-2"
                style={{
                  opacity: activeSection === link ? 1 : 0.6,
                  color: activeSection === link ? "#FF6B6B" : text,
                }}
              >
                {link}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
      >
        {/* Background orbs */}
        <div
          className="absolute top-20 right-20 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{
            background: "radial-gradient(circle, #FF6B6B, transparent)",
          }}
        />
        <div
          className="absolute bottom-20 left-10 w-72 h-72 rounded-full opacity-10 blur-3xl"
          style={{
            background: "radial-gradient(circle, #A78BFA, transparent)",
          }}
        />

        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-slideUp">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
              style={{
                background: "#FF6B6B22",
                border: "1px solid #FF6B6B44",
                color: "#FF6B6B",
              }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{
                  background: "#FF6B6B",
                  animation: "pulse-ring 1.5s ease-out infinite",
                }}
              />
              Available for hire
            </div>

            <h1 className="syne text-5xl md:text-7xl font-extrabold leading-tight mb-4">
              Hi, I'm{" "}
              <span className="gradient-text">
                {portfolioData.name.split(" ")[0]}
              </span>
              <br />
              {portfolioData.name.split(" ")[1]}
            </h1>

            <div
              className="text-xl md:text-2xl font-medium mb-4 h-8"
              style={{ opacity: 0.7 }}
            >
              <span>{typedText}</span>
              <span className="cursor-blink" />
            </div>

            <p
              className="text-base leading-relaxed mb-8 max-w-md"
              style={{ opacity: 0.6 }}
            >
              {portfolioData.tagline}
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollTo("projects")}
                className="px-6 py-3 rounded-xl font-bold text-white transition-all hover:scale-105 hover:shadow-2xl"
                style={{
                  background: "linear-gradient(135deg, #FF6B6B, #A78BFA)",
                  boxShadow: "0 8px 30px #FF6B6B44",
                }}
              >
                View My Work ↓
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className="px-6 py-3 rounded-xl font-bold transition-all hover:scale-105"
                style={{
                  border: `1px solid ${border}`,
                  background: cardBg,
                }}
              >
                Contact Me →
              </button>
            </div>

            {/* Social icons */}
            <div className="flex gap-4 mt-8">
              {[
                { label: "GitHub", icon: "🐙", href: portfolioData.github },
                {
                  label: "LinkedIn",
                  icon: "💼",
                  href: portfolioData.instagram,
                },
                {
                  label: "Email",
                  icon: "✉️",
                  href: `mailto:${portfolioData.email}`,
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  title={s.label}
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all hover:scale-110"
                  style={{ background: cardBg, border: `1px solid ${border}` }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Avatar / visual */}
          <div className="flex justify-center">
            <div className="relative float">
              <div
                className="w-64 h-64 md:w-80 md:h-80 rounded-3xl flex items-center justify-center text-8xl md:text-9xl"
                style={{
                  background: dark
                    ? "linear-gradient(135deg, rgba(255,107,107,0.15), rgba(167,139,250,0.15))"
                    : "linear-gradient(135deg, rgba(255,107,107,0.1), rgba(167,139,250,0.1))",
                  border: "2px solid",
                  borderColor: dark
                    ? "rgba(255,107,107,0.3)"
                    : "rgba(167,139,250,0.3)",
                  boxShadow: "0 30px 80px rgba(255,107,107,0.15)",
                }}
              >
                👨‍💻
              </div>
              {/* Floating badges */}
              {[
                {
                  text: "5+ Projects",
                  pos: "-top-4 -right-4",
                  color: "#FF6B6B",
                },
                {
                  text: "React ⚛️",
                  pos: "-bottom-4 -left-4",
                  color: "#4ECDC4",
                },
                {
                  text: "Open to Work",
                  pos: "-bottom-4 right-8",
                  color: "#A78BFA",
                },
              ].map((b) => (
                <div
                  key={b.text}
                  className={`absolute ${b.pos} px-3 py-1 rounded-full text-xs font-bold text-white whitespace-nowrap`}
                  style={{
                    background: b.color,
                    boxShadow: `0 4px 12px ${b.color}66`,
                  }}
                >
                  {b.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <div
        className="py-10"
        style={{
          borderTop: `1px solid ${border}`,
          borderBottom: `1px solid ${border}`,
        }}
      >
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: 6, suffix: "+", label: "Projects Built" },
            { value: 2, suffix: "+", label: "Years Coding" },
            { value: 8, suffix: "+", label: "Happy Clients" },
            { value: 100, suffix: "%", label: "Passion for Code" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="syne text-4xl font-extrabold gradient-text">
                <Counter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm mt-1" style={{ opacity: 0.5 }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── ABOUT ── */}
      <section id="about" className="py-24">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p
              className="text-sm font-bold uppercase tracking-widest mb-3"
              style={{ color: "#FF6B6B" }}
            >
              About Me
            </p>
            <h2 className="syne text-4xl md:text-5xl font-extrabold mb-6">
              Who I Am &<br />
              <span className="gradient-text">What I Do</span>
            </h2>
            <p
              className="text-base leading-relaxed mb-6"
              style={{ opacity: 0.7 }}
            >
              {portfolioData.about}
            </p>
            <p
              className="text-base leading-relaxed mb-8"
              style={{ opacity: 0.7 }}
            >
              When I'm not coding, I'm exploring UI trends, contributing to open
              source, or mentoring junior devs. I believe great software is
              built with empathy and attention to detail.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white transition-all hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #FF6B6B, #A78BFA)",
              }}
            >
              📄 Download Resume
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              {
                icon: "⚡",
                title: "Performance First",
                desc: "I build fast, optimized apps that users love.",
              },
              {
                icon: "🎨",
                title: "Design Sense",
                desc: "Clean UI, thoughtful UX — I care about both.",
              },
              {
                icon: "🔧",
                title: "Clean Code",
                desc: "Readable, maintainable, well-documented code.",
              },
              {
                icon: "🚀",
                title: "Always Shipping",
                desc: "I iterate fast and deliver on time, every time.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="p-5 rounded-2xl transition-all hover:-translate-y-1"
                style={{
                  background: cardBg,
                  border: `1px solid ${border}`,
                }}
              >
                <div className="text-2xl mb-2">{card.icon}</div>
                <h4 className="font-bold text-sm mb-1">{card.title}</h4>
                <p className="text-xs leading-relaxed" style={{ opacity: 0.6 }}>
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section
        id="skills"
        className="py-24"
        style={{
          background: dark ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.02)",
        }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <p
            className="text-sm font-bold uppercase tracking-widest mb-3 text-center"
            style={{ color: "#A78BFA" }}
          >
            My Stack
          </p>
          <h2 className="syne text-4xl md:text-5xl font-extrabold text-center mb-14">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-x-16 gap-y-2">
            {portfolioData.skills.map((skill, i) => (
              <SkillBar key={skill.name} skill={skill} dark={dark} index={i} />
            ))}
          </div>

          {/* Tech pills */}
          <div className="mt-14">
            <h3
              className="text-center font-semibold mb-6 text-sm uppercase tracking-widest"
              style={{ opacity: 0.5 }}
            >
              Also familiar with
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Redux",
                "GraphQL",
                "Docker",
                "PostgreSQL",
                "AWS",
                "Jest",
                "Cypress",
                "Webpack",
                "Vite",
                "Framer Motion",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-full text-sm font-medium transition-all hover:scale-105"
                  style={{ background: cardBg, border: `1px solid ${border}` }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <p
            className="text-sm font-bold uppercase tracking-widest mb-3 text-center"
            style={{ color: "#FF6B6B" }}
          >
            Portfolio
          </p>
          <h2 className="syne text-4xl md:text-5xl font-extrabold text-center mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p
            className="text-center mb-14 max-w-xl mx-auto"
            style={{ opacity: 0.5 }}
          >
            A selection of projects I'm proud of — each one solving a real
            problem with clean code and great design.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioData.projects.map((project) => (
              <ProjectCard key={project.title} project={project} dark={dark} />
            ))}
          </div>
          <div className="text-center mt-12">
            <a
              href={portfolioData.github}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all hover:scale-105"
              style={{ border: `1px solid ${border}`, background: cardBg }}
            >
              🐙 View All on GitHub
            </a>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section
        id="experience"
        className="py-24"
        style={{
          background: dark ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.02)",
        }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <p
            className="text-sm font-bold uppercase tracking-widest mb-3 text-center"
            style={{ color: "#4ECDC4" }}
          >
            Journey
          </p>
          <h2 className="syne text-4xl md:text-5xl font-extrabold text-center mb-14">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="relative">
            {/* Timeline line */}
            <div
              className="absolute left-6 top-0 bottom-0 w-px"
              style={{
                background: `linear-gradient(180deg, #FF6B6B, #A78BFA)`,
              }}
            />
            {portfolioData.experience.map((exp, i) => (
              <div key={i} className="relative pl-16 mb-10">
                {/* Dot */}
                <div
                  className="absolute left-4 top-2 w-4 h-4 rounded-full border-2"
                  style={{
                    background: i === 0 ? "#FF6B6B" : "#A78BFA",
                    borderColor: bg,
                    boxShadow: `0 0 10px ${i === 0 ? "#FF6B6B" : "#A78BFA"}`,
                  }}
                />
                <div
                  className="p-6 rounded-2xl"
                  style={{ background: cardBg, border: `1px solid ${border}` }}
                >
                  <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                    <div>
                      <h3 className="font-bold text-lg">{exp.role}</h3>
                      <p
                        className="font-semibold text-sm"
                        style={{ color: "#FF6B6B" }}
                      >
                        {exp.company}
                      </p>
                    </div>
                    <span
                      className="text-xs px-3 py-1 rounded-full font-medium"
                      style={{
                        background: "#A78BFA22",
                        color: "#A78BFA",
                        border: "1px solid #A78BFA44",
                      }}
                    >
                      {exp.period}
                    </span>
                  </div>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ opacity: 0.7 }}
                  >
                    {exp.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <p
            className="text-sm font-bold uppercase tracking-widest mb-3 text-center"
            style={{ color: "#FCD34D" }}
          >
            Get In Touch
          </p>
          <h2 className="syne text-4xl md:text-5xl font-extrabold text-center mb-4">
            Let's <span className="gradient-text">Work Together</span>
          </h2>
          <p
            className="text-center mb-14 max-w-lg mx-auto"
            style={{ opacity: 0.5 }}
          >
            Have a project in mind or want to chat? I'm always open to great
            opportunities and collaborations.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact info */}
            <div className="flex flex-col gap-5">
              {[
                {
                  icon: "✉️",
                  label: "Email",
                  value: portfolioData.email,
                  href: `mailto:${portfolioData.email}`,
                },
                {
                  icon: "🐙",
                  label: "GitHub",
                  value: "github.com/mkmoderncodes",
                  href: portfolioData.github,
                },
                {
                  icon: "💼",
                  label: "instagram",
                  value: "instagram.com/_macee.khalid",
                  href: portfolioData.instagram,
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-4 p-5 rounded-2xl transition-all hover:-translate-y-1 hover:shadow-lg"
                  style={{ background: cardBg, border: `1px solid ${border}` }}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <p
                      className="text-xs font-semibold uppercase tracking-widest mb-0.5"
                      style={{ opacity: 0.4 }}
                    >
                      {item.label}
                    </p>
                    <p className="text-sm font-semibold">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Contact form */}
            <div
              className="p-6 rounded-2xl"
              style={{ background: cardBg, border: `1px solid ${border}` }}
            >
              {sent ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-8">
                  <div className="text-5xl">🎉</div>
                  <h3 className="font-bold text-xl">Message Sent!</h3>
                  <p style={{ opacity: 0.6 }}>
                    I'll get back to you soon. Thanks!
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {[
                    {
                      name: "name",
                      label: "Your Name",
                      type: "text",
                      placeholder: "Macee Khalid",
                    },
                    {
                      name: "email",
                      label: "Your Email",
                      type: "email",
                      placeholder: "maceekhalid@gmail.com",
                    },
                  ].map((field) => (
                    <div key={field.name}>
                      <label
                        className="block text-xs font-semibold uppercase tracking-wider mb-2"
                        style={{ opacity: 0.5 }}
                      >
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        name={field.name}
                        value={formState[field.name]}
                        onChange={handleFormChange}
                        placeholder={field.placeholder}
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                        style={{
                          background: dark
                            ? "rgba(255,255,255,0.05)"
                            : "rgba(0,0,0,0.05)",
                          border: `1px solid ${border}`,
                          color: text,
                        }}
                      />
                    </div>
                  ))}
                  <div>
                    <label
                      className="block text-xs font-semibold uppercase tracking-wider mb-2"
                      style={{ opacity: 0.5 }}
                    >
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formState.message}
                      onChange={handleFormChange}
                      placeholder="Tell me about your project..."
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all resize-none"
                      style={{
                        background: dark
                          ? "rgba(255,255,255,0.05)"
                          : "rgba(0,0,0,0.05)",
                        border: `1px solid ${border}`,
                        color: text,
                      }}
                    />
                  </div>
                  <button
                    onClick={handleSubmit}
                    className="w-full py-3 rounded-xl font-bold text-white transition-all hover:scale-105 hover:shadow-xl"
                    style={{
                      background: "linear-gradient(135deg, #FF6B6B, #A78BFA)",
                    }}
                  >
                    Send Message ✉️
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        className="py-8 text-center"
        style={{
          borderTop: `1px solid ${border}`,
          opacity: 0.5,
          fontSize: "0.85rem",
        }}
      >
        Designed & built by{" "}
        <span className="gradient-text font-bold">Macee Khalid</span> ·{" "}
        {new Date().getFullYear()} · <span>All rights reserved</span>
      </footer>
    </div>
  );
}
