import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#07090e]/90 py-12 px-6 max-w-7xl mx-auto relative z-10">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <a href="#hero" className="flex items-center gap-1 font-mono text-lg font-bold">
            <span className="text-cyan-400">&lt;</span>
            <span className="text-white">DevPortfolio</span>
            <span className="text-indigo-500">/</span>
            <span className="text-cyan-400">&gt;</span>
          </a>
          <p className="text-xs text-slate-500 mt-1">
            Engineered with React, Vite, Tailwind CSS & GSAP.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} All rights reserved.
          </span>

          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-indigo-500/50 transition-all hover:-translate-y-1"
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