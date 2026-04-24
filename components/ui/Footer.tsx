"use client";

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-white/5">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-text-muted">
          Designed & built by Vedant Pandya
        </p>
        <p className="text-xs text-text-muted/50">
          Next.js · Three.js · Framer Motion · TailwindCSS
        </p>
      </div>
    </footer>
  );
}
