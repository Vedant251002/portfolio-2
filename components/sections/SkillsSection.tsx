"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";

const categoryIcons: Record<string, string> = {
  Languages: "⚡",
  Frontend: "🎨",
  Backend: "⚙️",
  Databases: "🗄️",
  "Cloud & Infra": "☁️",
  "AI & LLM": "🤖",
};

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent text-sm font-mono mb-3">04 — Skills</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12">
            My toolkit
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(skills).map(([category, items], idx) => (
            <motion.div
              key={category}
              className="glass rounded-2xl p-6 glass-hover"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xl">{categoryIcons[category] || "📦"}</span>
                <h3 className="text-sm font-semibold text-white">{category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span key={skill} className="tag">{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
