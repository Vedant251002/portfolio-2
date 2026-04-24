"use client";

import { motion } from "framer-motion";
import { profile, education, certifications } from "@/lib/data";

export default function AboutSection() {
  return (
    <section id="about" className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent text-sm font-mono mb-3">01 — About</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12">
            A bit about me
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-12">
          {/* Bio */}
          <motion.div
            className="md:col-span-3"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-text-muted leading-relaxed text-lg mb-8">
              {profile.summary}
            </p>

            <div className="grid grid-cols-3 gap-6">
              {[
                { value: "3+", label: "Years Experience" },
                { value: "50+", label: "Enterprise Clients" },
                { value: "200+", label: "Test Cases" },
              ].map((stat) => (
                <div key={stat.label} className="glass rounded-2xl p-5 text-center glass-hover">
                  <div className="text-2xl font-bold text-accent mb-1">{stat.value}</div>
                  <div className="text-xs text-text-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            className="md:col-span-2 space-y-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Education */}
            <div className="glass rounded-2xl p-6">
              <p className="text-xs text-text-muted font-mono uppercase tracking-wider mb-4">Education</p>
              <p className="text-white font-medium">{education.university}</p>
              <p className="text-sm text-text-muted mt-1">{education.degree}</p>
              <div className="flex items-center justify-between mt-3">
                <span className="text-xs text-text-muted">{education.period}</span>
                <span className="text-sm font-semibold text-accent">{education.cgpa}</span>
              </div>
            </div>

            {/* Certifications */}
            <div className="glass rounded-2xl p-6">
              <p className="text-xs text-text-muted font-mono uppercase tracking-wider mb-4">Certifications</p>
              <div className="space-y-3">
                {certifications.map((cert) => (
                  <div key={cert.name} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-white">{cert.name}</p>
                      <p className="text-xs text-text-muted">{cert.issuer}</p>
                    </div>
                    <span className="text-xs text-accent font-mono">{cert.year}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="glass rounded-2xl p-6 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <div>
                <p className="text-sm text-white">{profile.location}</p>
                <p className="text-xs text-emerald-400">Open to opportunities</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
