"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { experience } from "@/lib/data";

export default function ExperienceSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = experience[activeIdx];

  return (
    <section id="experience" className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent text-sm font-mono mb-3">02 — Experience</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12">
            Where I&apos;ve worked
          </h2>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {/* Tabs */}
          <div className="flex md:flex-col gap-2">
            {experience.map((exp, i) => (
              <button
                key={exp.id}
                onClick={() => setActiveIdx(i)}
                className={`text-left px-4 py-3 rounded-xl text-sm transition-all duration-200 ${
                  activeIdx === i
                    ? "bg-accent/10 text-accent border border-accent/20"
                    : "text-text-muted hover:text-white hover:bg-surface-light border border-transparent"
                }`}
              >
                <div className="font-medium">{exp.company}</div>
                <div className="text-xs mt-0.5 opacity-60">{exp.period}</div>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="md:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="glass rounded-2xl p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{active.role}</h3>
                    <p className="text-accent mt-1">{active.company}</p>
                    <p className="text-sm text-text-muted mt-1">{active.location}</p>
                  </div>
                  <span className="text-sm text-text-muted font-mono bg-surface rounded-full px-4 py-1.5">
                    {active.period}
                  </span>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                  {active.stats.map((stat) => (
                    <div key={stat.label} className="bg-surface rounded-xl p-3 text-center">
                      <div className="text-lg font-bold text-accent">{stat.value}</div>
                      <div className="text-xs text-text-muted mt-0.5">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* Highlights */}
                <ul className="space-y-3 mb-6">
                  {active.highlights.slice(0, 5).map((h, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-text-muted leading-relaxed">
                      <span className="text-accent mt-1.5 flex-shrink-0">▹</span>
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Stack */}
                <div className="flex flex-wrap gap-2">
                  {active.stack.map((tech) => (
                    <span key={tech} className="tag">{tech}</span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
