"use client";

import { motion } from "framer-motion";
import { projects } from "@/lib/data";

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      className={`grid md:grid-cols-2 gap-8 items-center ${!isEven ? "md:direction-rtl" : ""}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      {/* Visual */}
      <div className={`${!isEven ? "md:order-2" : ""}`}>
        <div className="glass rounded-2xl p-8 aspect-[4/3] flex items-center justify-center relative overflow-hidden group">
          {/* Gradient bg */}
          <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-purple-500/10 opacity-50 group-hover:opacity-80 transition-opacity duration-500" />

          {/* Icon + stats */}
          <div className="relative z-10 text-center">
            <div className="text-6xl mb-6">{project.icon}</div>
            <div className="grid grid-cols-3 gap-4">
              {project.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-xl font-bold text-accent">{stat.value}</div>
                  <div className="text-xs text-text-muted mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className={`${!isEven ? "md:order-1 md:text-right" : ""}`}>
        <p className="text-accent text-sm font-mono mb-2">Featured Project</p>
        <h3 className="text-2xl font-bold text-white mb-2">{project.name}</h3>
        <p className="text-sm text-accent-light mb-4">{project.tagline}</p>

        <div className="glass rounded-2xl p-6 mb-6">
          <p className="text-sm text-text-muted leading-relaxed">{project.description}</p>
        </div>

        {/* Features */}
        <ul className={`space-y-2 mb-6 ${!isEven ? "md:ml-auto" : ""}`}>
          {project.features.slice(0, 3).map((f, i) => (
            <li key={i} className={`flex items-start gap-2 text-sm text-text-muted ${!isEven ? "md:flex-row-reverse md:text-right" : ""}`}>
              <span className="text-accent flex-shrink-0">▹</span>
              {f}
            </li>
          ))}
        </ul>

        {/* Stack */}
        <div className={`flex flex-wrap gap-2 mb-6 ${!isEven ? "md:justify-end" : ""}`}>
          {project.stack.map((tech) => (
            <span key={tech} className="tag">{tech}</span>
          ))}
        </div>

        {/* Links */}
        <div className={`flex gap-3 ${!isEven ? "md:justify-end" : ""}`}>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-accent transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
            Source Code
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-accent transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent text-sm font-mono mb-3">03 — Projects</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-16">
            Things I&apos;ve built
          </h2>
        </motion.div>

        <div className="space-y-24">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
