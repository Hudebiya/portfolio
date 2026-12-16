import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg-base)_90%,transparent)] py-12 px-6 max-w-7xl mx-auto relative z-10">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <a href="#hero" className="flex items-center gap-1 font-mono text-lg font-bold">
            <span className="text-[var(--accent-cyan)]">&lt;</span>
            <span className="text-[var(--text-main)]">DevPortfolio</span>
            <span className="text-[var(--primary)]">/</span>
            <span className="text-[var(--accent-cyan)]">&gt;</span>
          </a>
          <p className="text-xs text-[var(--text-dim)] mt-1">
            Engineered with React, Vite, Tailwind CSS & GSAP.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs text-[var(--text-dim)]">
            &copy; {new Date().getFullYear()} All rights reserved.
          </span>

          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--border-hover)] transition-all hover:-translate-y-1"
            title="Back to Top"
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}