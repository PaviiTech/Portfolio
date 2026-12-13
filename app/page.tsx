"use client";

import React, { useState, useEffect } from "react";
import {
  Download,
  Code2,
  Briefcase,
  Mail,
  ExternalLink,
  Play,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Sun,
  Moon,
} from "lucide-react";
import { PROFILE, EXPERIENCE, SKILL_REACTOR, PROJECTS } from "@/data/portfolioData";
import ScrollCard from "@/components/ScrollCard";

const ROLES = [
  "Gen AI Engineer",
  "RAG & Agent Architect",
];

export default function ScrollPortfolio() {
  const [selectedSkill, setSelectedSkill] = useState(SKILL_REACTOR[0]);
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayedRole, setDisplayedRole] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeProj, setActiveProj] = useState(0);
  const [showArch, setShowArch] = useState(true);
  const [lightAccent, setLightAccent] = useState(false);

  useEffect(() => {
    const fullText = ROLES[roleIdx];
    const speed = isDeleting ? 45 : 80;
    const timer = setTimeout(() => {
      if (!isDeleting && displayedRole.length < fullText.length) {
        setDisplayedRole(fullText.slice(0, displayedRole.length + 1));
      } else if (!isDeleting && displayedRole.length === fullText.length) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && displayedRole.length > 0) {
        setDisplayedRole(fullText.slice(0, displayedRole.length - 1));
      } else if (isDeleting && displayedRole.length === 0) {
        setIsDeleting(false);
        setRoleIdx((prev) => (prev + 1) % ROLES.length);
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [displayedRole, isDeleting, roleIdx]);

  const cardTheme = lightAccent ? "bg-[#251140]" : "rich-card-surface";

  return (
    <div className="min-h-screen outer-cyan-aura text-white selection:bg-[#a855f7] selection:text-slate-950">
      <header className="sticky top-0 z-50 bg-[#071522]/90 backdrop-blur-md border-b border-purple-500/20">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <a href="#home" className="text-xl font-black tracking-tight text-white">
            Port<span className="text-[#a855f7]">folio</span>
          </a>

          <nav className="flex flex-wrap items-center gap-5 sm:gap-7 text-xs font-semibold text-slate-300">
            <a href="#home" className="hover:text-[#a855f7] transition">Home</a>
            <a href="#about" className="hover:text-[#a855f7] transition">About</a>
            <a href="#skills" className="hover:text-[#a855f7] transition">Skills</a>
            <a href="#experience" className="hover:text-[#a855f7] transition">Experience</a>
            <a href="#portfolio" className="hover:text-[#a855f7] transition">Projects</a>
            <a href="#contact" className="hover:text-[#a855f7] transition">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setLightAccent(!lightAccent)}
              title="Toggle Shade"
              className="w-11 h-6 rounded-full bg-[#0e2a42] border border-purple-500/30 p-0.5 flex items-center transition"
            >
              <span
                className={`w-4 h-4 rounded-full bg-[#a855f7] flex items-center justify-center transition-transform ${
                  lightAccent ? "translate-x-5" : "translate-x-0"
                }`}
              >
                {lightAccent ? <Sun className="w-2.5 h-2.5 text-slate-950" /> : <Moon className="w-2.5 h-2.5 text-slate-950" />}
              </span>
            </button>

            <a
              href="/resume.pdf"
              download
              className="px-4 py-2 rounded-md bg-[#d81b60] hover:bg-[#e91e63] text-white text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-[#d81b60]/30 transition"
            >
              Download CV <Download className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

            <main className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6 py-4 pb-16">
        {/* 1. HOME */}
        <ScrollCard
          id="home"
          className={`min-h-[82vh] rounded-3xl border border-purple-500/30 shadow-[0_0_70px_rgba(0,180,255,0.2)] p-6 md:p-14 flex flex-col justify-between ${cardTheme}`}
        >
          <div className="my-auto grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 flex justify-center relative">
              <div className="relative w-60 h-60 sm:w-72 sm:h-72 flex items-center justify-center">
                <div className="absolute -inset-3 rounded-full border border-cyan-400/40 rotate-12 pointer-events-none" />
                <div className="w-full h-full organic-cyan-blob p-1.5 overflow-hidden flex items-end justify-center">
                  <img
                    src="/profile.jpg"
                    alt={PROFILE.fullName}
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://dicebear.com";
                    }}
                    className="w-full h-full object-cover rounded-[inherit]"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
              <p className="text-sm font-semibold text-slate-300">Hello, I&apos;m</p>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                {PROFILE.fullName}
              </h1>
              <h2 className="text-lg sm:text-2xl font-bold text-slate-200 min-h-[34px]">
                And I&apos;m a{" "}
                <span className="text-[#a855f7]">
                  {displayedRole}
                  <span className="inline-block w-0.5 h-6 bg-[#a855f7] ml-0.5 animate-pulse align-middle" />
                </span>
              </h2>

              <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                {PROFILE.tagline}
              </p>

              <div className="flex items-center justify-center lg:justify-start gap-2.5 pt-1">
                <a href={PROFILE.github} target="_blank" className="w-8 h-8 rounded bg-[#a855f7] hover:bg-cyan-300 text-slate-950 flex items-center justify-center transition">
                  <Code2 className="w-4 h-4" />
                </a>
                <a href={PROFILE.linkedin} target="_blank" className="w-8 h-8 rounded bg-[#a855f7] hover:bg-cyan-300 text-slate-950 flex items-center justify-center transition">
                  <Briefcase className="w-4 h-4" />
                </a>
                <a href={`mailto:${PROFILE.email}`} className="w-8 h-8 rounded bg-[#a855f7] hover:bg-cyan-300 text-slate-950 flex items-center justify-center transition">
                  <Mail className="w-4 h-4" />
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-3">
                <a href="#contact" className="px-6 py-2.5 rounded bg-[#a855f7] hover:bg-cyan-300 text-slate-950 text-xs font-extrabold shadow-lg shadow-[#a855f7]/25 transition">
                  Hire Me
                </a>
                <a href="#portfolio" className="px-6 py-2.5 rounded border border-slate-500 hover:border-[#a855f7] text-white text-xs font-bold transition">
                  View Projects
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-purple-500/15 grid grid-cols-2 md:grid-cols-4 gap-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 md:border-r border-slate-700/60 pr-4">
              <span className="text-2xl sm:text-3xl font-black text-white">1+</span>
              <span className="text-[11px] text-slate-400 leading-tight">Year of<br />Gen AI Exp</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-3 md:border-r border-slate-700/60 pr-4">
              <span className="text-2xl sm:text-3xl font-black text-white">{PROJECTS.length}+</span>
              <span className="text-[11px] text-slate-400 leading-tight">Production AI<br />Systems Built</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-3 md:border-r border-slate-700/60 pr-4">
              <span className="text-2xl sm:text-3xl font-black text-white">{SKILL_REACTOR.length}+</span>
              <span className="text-[11px] text-slate-400 leading-tight">Technologies<br />Mastered</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-3">
              <span className="text-2xl sm:text-3xl font-black text-[#a855f7]">&lt;1.2s</span>
              <span className="text-[11px] text-slate-400 leading-tight">RAG Pipeline<br />Latency</span>
            </div>
          </div>
        </ScrollCard>

        {/* 2. ABOUT */}
        <ScrollCard
          id="about"
          className={`min-h-[80vh] rounded-3xl border border-purple-500/30 shadow-2xl p-6 md:p-14 flex items-center ${cardTheme}`}
        >
          <div className="w-full grid md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-5 flex justify-center">
              <div className="w-60 h-72 rounded-3xl overflow-hidden border-2 border-[#a855f7]/40 rich-inner-box shadow-xl">
                <img
                  src="/profile.jpg"
                  alt={PROFILE.fullName}
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://dicebear.com";
                  }}
                  className="w-full h-full object-cover"
                />
              </div>
                          </div>
            <div className="md:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#a855f7]">About Me</span>
              <h2 className="text-3xl sm:text-4xl font-black">
                I build AI that <span className="text-[#a855f7]">shows its work</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                I&apos;m {PROFILE.fullName}, a Generative AI Engineer based in {PROFILE.location} with
                1 year of experience. I turn messy documents and hard questions into answers
                people can check.
              </p>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                At Brakes India, I built the AI extraction phase of an RFQ Intelligence platform
                that reads complex documents and engineering drawings, and flags what it
                can&apos;t confirm for human review.
              </p>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                I also built <strong className="text-white">FinGuard AI</strong>, a financial analyst
                that audits its own numbers (80.0% Recall@3, cached queries under 50 ms), and{" "}
                <strong className="text-white">SentinelOps</strong>, a multi-agent compliance engine
                that runs fully offline.
              </p>
              <div className="pt-2">
                <a href="#skills" className="inline-block px-6 py-2.5 rounded bg-[#a855f7] text-slate-950 text-xs font-extrabold">
                  Explore Skills
                </a>
              </div>
            </div>
          </div>
        </ScrollCard>

        {/* 3. SKILLS */}
        <ScrollCard
          id="skills"
          className={`min-h-[80vh] rounded-3xl border border-purple-500/30 shadow-2xl p-6 md:p-14 flex flex-col justify-center space-y-8 ${cardTheme}`}
        >
          <div className="text-center space-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-[#a855f7]">Capabilities</span>
            <h2 className="text-3xl sm:text-4xl font-black">
              Technical <span className="text-[#a855f7]">Skills</span>
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-2.5">
            {SKILL_REACTOR.map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedSkill(s)}
                className={`px-4 py-2 rounded-md text-xs font-bold transition ${
                  selectedSkill.id === s.id
                    ? "bg-[#a855f7] text-slate-950 shadow-lg shadow-[#a855f7]/25"
                    : "bg-[#0d2236] text-slate-300 border border-purple-500/20 hover:border-[#a855f7]"
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>

          <div className="max-w-3xl mx-auto w-full p-6 rounded-2xl rich-inner-box border border-purple-500/25 space-y-3">
            <div className="flex flex-wrap justify-between items-center gap-2">
              <h3 className="text-xl font-extrabold text-white">{selectedSkill.name}</h3>
              <span className="text-xs px-3 py-0.5 rounded bg-[#a855f7]/15 text-[#a855f7] font-bold">
                {selectedSkill.domain}
              </span>
            </div>
            <p className="text-sm text-slate-300">{selectedSkill.usedFor}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              {selectedSkill.ecosystem.map((e, i) => (
                <span key={i} className="text-xs px-2.5 py-1 rounded bg-[#071522] text-cyan-300 font-semibold">
                  {e}
                </span>
              ))}
            </div>
          </div>
        </ScrollCard>

        {/* 4. EXPERIENCE */}
        <ScrollCard
          id="experience"
          className={`min-h-[80vh] rounded-3xl border border-purple-500/30 shadow-2xl p-6 md:p-14 flex flex-col justify-center space-y-8 ${cardTheme}`}
        >
          <div className="text-center space-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-[#a855f7]">Career Path</span>
            <h2 className="text-3xl sm:text-4xl font-black">
              Work <span className="text-[#a855f7]">Experience</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 max-w-4xl mx-auto">
            {EXPERIENCE.map((exp, idx) => (
              <div key={idx} className="p-6 rounded-2xl rich-inner-box border border-purple-500/25 space-y-3">
                <span className="inline-block text-xs px-3 py-0.5 rounded bg-[#a855f7]/15 text-[#a855f7] font-bold">
                  {exp.duration}
                </span>
                <h3 className="text-xl font-extrabold text-white">{exp.role}</h3>
                <p className="text-xs text-slate-400">{exp.company}</p>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-300 pt-1">
                  {exp.highlights.map((h, i) => (
                    <li key={i}>• {h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </ScrollCard>

                {/* 5. PORTFOLIO (All 3 Projects Visible Side-by-Side!) */}
        <ScrollCard
          id="portfolio"
          className={`min-h-[82vh] rounded-3xl border border-purple-500/30 shadow-2xl p-6 md:p-12 flex flex-col justify-center space-y-8 ${cardTheme}`}
        >
          <div className="text-center space-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-[#a855f7]">Featured Work</span>
            <h2 className="text-3xl sm:text-4xl font-black">
              Shipped <span className="text-[#a855f7]">AI Projects</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {PROJECTS.map((p, idx) => (
              <div
                key={idx}
                className="rich-inner-box p-6 rounded-2xl hover:border-purple-400/60 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] px-2.5 py-0.5 rounded bg-[#a855f7]/20 text-purple-300 font-bold tracking-wider">
                      {p.tag}
                    </span>
                    <span className="font-mono text-xs text-purple-300/60 font-bold">0{idx + 1}</span>
                  </div>

                  <h3 className="text-lg font-extrabold text-white leading-snug">{p.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{p.problem}</p>

                  <div className="p-2.5 rounded-lg bg-[#090312]/80 border border-purple-500/20 text-[11px] font-mono text-purple-200 leading-relaxed">
                    {p.architecture}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {p.stack.map((st, i) => (
                      <span key={i} className="text-[10px] px-2.5 py-0.5 rounded bg-[#140726] text-purple-200 font-semibold">
                        {st}
                      </span>
                    ))}
                  </div>
                </div>

                
              </div>
            ))}
          </div>
        </ScrollCard>

        {/* 6. CONTACT */}
        <ScrollCard
          id="contact"
          className={`min-h-[65vh] rounded-3xl border border-purple-500/30 shadow-2xl p-8 md:p-14 flex flex-col items-center justify-center text-center space-y-5 ${cardTheme}`}
        >
          <span className="text-xs font-bold uppercase tracking-widest text-[#a855f7]">Get In Touch</span>
          <h2 className="text-3xl sm:text-4xl font-black">
            Let&apos;s Build <span className="text-[#a855f7]">Together</span>
          </h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Available for Gen AI Engineer &amp; Full-Stack Developer roles in {PROFILE.location} or Remote.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a href={`mailto:${PROFILE.email}`} className="px-7 py-3 rounded bg-[#a855f7] hover:bg-cyan-300 text-slate-950 text-xs font-extrabold shadow-lg transition">
              {PROFILE.email}
            </a>
                        <a href={PROFILE.linkedin} target="_blank" className="px-6 py-3 rounded border border-slate-500 hover:border-[#a855f7] text-white text-xs font-bold transition">
              LinkedIn Profile
            </a>
          </div>
          <p className="text-xs text-slate-500 pt-6">
            © 2026 {PROFILE.fullName} • {PROFILE.location}
          </p>
        </ScrollCard>
      </main>
    </div>
  );
}


