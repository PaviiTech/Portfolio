"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Briefcase, Mail, MapPin, ExternalLink, Play, Layers, ArrowRight } from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolioData";

export default function PortfolioBottom() {
  return (
    <>
      {/* 4. PROJECTS SHOWCASE */}
      <section id="projects" className="space-y-8">
        <div className="space-y-1">
          <p className="font-mono text-xs text-emerald-400">// 03. SHIPPED_SYSTEMS</p>
          <h2 className="text-3xl font-bold text-white font-mono">&gt; _projects</h2>
          <p className="text-zinc-400 text-sm">
            Production-grade RAG pipelines, tool-calling agents, and Node.js AI architectures.
          </p>
        </div>

        <div className="grid gap-8">
          {PROJECTS.map((proj, idx) => {
            const steps = proj.architecture.split("->").map((s) => s.trim());
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="group p-6 md:p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-emerald-500/50 transition-all duration-300 space-y-6 hover:shadow-[0_0_40px_rgba(16,185,129,0.08)]"
              >
                <div className="flex flex-wrap justify-between items-start gap-4">
                  <div className="space-y-1.5">
                    <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 tracking-wider">
                      {proj.tag}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-emerald-300 transition">
                      {proj.title}
                    </h3>
                    <p className="text-zinc-400 text-sm max-w-3xl leading-relaxed">{proj.problem}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {proj.metrics.map((m, i) => (
                      <span
                        key={i}
                        className="font-mono text-xs px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/25"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Visual Pipeline Nodes */}
                <div className="bg-zinc-950/90 border border-zinc-800/90 rounded-xl p-4 space-y-2.5">
                  <span className="font-mono text-[11px] text-zinc-500 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-cyan-400" /> // ARCHITECTURE_FLOW
                  </span>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    {steps.map((step, sIdx) => (
                      <React.Fragment key={sIdx}>
                        <span className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700/80 text-cyan-300 shadow-sm">
                          {step}
                        </span>
                        {sIdx < steps.length - 1 && (
                          <ArrowRight className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap justify-between items-center gap-4 pt-1">
                  <div className="flex flex-wrap gap-2">
                    {proj.stack.map((tech, i) => (
                      <span key={i} className="font-mono text-xs px-3 py-1 rounded-full bg-zinc-800/70 text-zinc-300 border border-zinc-700/50">
                        {tech}
                      </span>
                    ))}
                  </div>

                  
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 5. CONTACT SECTION */}
      <section id="contact" className="p-8 md:p-10 rounded-2xl bg-gradient-to-br from-zinc-900/60 to-zinc-950 border border-zinc-800/80 space-y-6">
        <div className="space-y-1">
          <p className="font-mono text-xs text-cyan-400">// 04. OPEN_CONNECTION</p>
          <h2 className="text-3xl font-bold text-white">Get in Touch</h2>
          <p className="text-zinc-400 text-sm">
            Open to Gen AI Engineer, Applied AI, and Full-Stack AI roles (Chennai / Remote).
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
          <a href={`mailto:${PROFILE.email}`} className="p-4 rounded-xl bg-zinc-950/90 border border-zinc-800 hover:border-emerald-400 transition space-y-1.5">
            <span className="text-zinc-500 flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-emerald-400" /> Email</span>
            <p className="text-zinc-200 truncate">{PROFILE.email}</p>
          </a>
          <div className="p-4 rounded-xl bg-zinc-950/90 border border-zinc-800 space-y-1.5">
            <span className="text-zinc-500 flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-cyan-400" /> Location</span>
            <p className="text-zinc-200">{PROFILE.location}</p>
          </div>
          <a href={PROFILE.linkedin} target="_blank" className="p-4 rounded-xl bg-zinc-950/90 border border-zinc-800 hover:border-emerald-400 transition space-y-1.5">
            <span className="text-zinc-500 flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5 text-emerald-400" /> LinkedIn</span>
            <p className="text-emerald-400">Connect -&gt;</p>
          </a>
          <a href={PROFILE.github} target="_blank" className="p-4 rounded-xl bg-zinc-950/90 border border-zinc-800 hover:border-emerald-400 transition space-y-1.5">
            <span className="text-zinc-500 flex items-center gap-1.5"><Code2 className="w-3.5 h-3.5 text-cyan-400" /> GitHub</span>
            <p className="text-emerald-400">View Code -&gt;</p>
          </a>
        </div>
      </section>
    </>
  );
}