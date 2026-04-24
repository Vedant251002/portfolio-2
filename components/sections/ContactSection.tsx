"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { profile } from "@/lib/data";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="relative py-32 px-6">
      {/* Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[150px] pointer-events-none" />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent text-sm font-mono mb-3">05 — Contact</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Let&apos;s work together
          </h2>
          <p className="text-text-muted mb-12 max-w-md mx-auto">
            I&apos;m always open to new opportunities, collaborations, and interesting projects. Drop me a message.
          </p>
        </motion.div>

        {sent ? (
          <motion.div
            className="glass rounded-2xl p-12 text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="text-4xl mb-4">✨</div>
            <h3 className="text-xl font-semibold text-white mb-2">Message sent!</h3>
            <p className="text-text-muted mb-6">I&apos;ll get back to you soon.</p>
            <button
              onClick={() => setSent(false)}
              className="text-sm text-accent hover:text-accent-light transition-colors"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            className="glass rounded-2xl p-8 text-left space-y-5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-xs text-text-muted block mb-2">Name</label>
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full bg-surface border border-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-text-muted/50 focus:outline-none focus:border-accent/40 transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-text-muted block mb-2">Email</label>
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="w-full bg-surface border border-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-text-muted/50 focus:outline-none focus:border-accent/40 transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-text-muted block mb-2">Message</label>
              <textarea
                required
                rows={5}
                placeholder="Tell me about your project..."
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className="w-full bg-surface border border-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-text-muted/50 focus:outline-none focus:border-accent/40 transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-accent hover:bg-accent-light text-white py-3.5 rounded-xl text-sm font-medium transition-all duration-200 accent-glow"
            >
              Send Message
            </button>
          </motion.form>
        )}

        {/* Social links */}
        <motion.div
          className="flex justify-center gap-6 mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {[
            { label: "Email", href: `mailto:${profile.email}`, value: profile.email },
            { label: "LinkedIn", href: profile.linkedin, value: "vedantpandya25" },
            { label: "GitHub", href: profile.github, value: "Vedant251002" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="text-sm text-text-muted hover:text-accent transition-colors"
            >
              {link.label}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
