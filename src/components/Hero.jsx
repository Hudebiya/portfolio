import { useState, useEffect } from 'react';
import { ArrowRight, Mail, Check } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import HeroTiltCard from './HeroTiltCard';

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const [textIndex, setTextIndex] = useState(0);

  // Auto-slide titles
  useEffect(() => {
    if (!personalInfo.titles || personalInfo.titles.length === 0) return;
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % personalInfo.titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="hero" className="relative min-h-[calc(100vh-80px)] flex items-center py-16 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
        
        {/* Left Column: Headline */}
        <div className="lg:col-span-7 flex flex-col items-start z-10">
          {personalInfo.availableForHire && (
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[var(--bg-glass)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-muted)] mb-6 backdrop-blur-md">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-emerald)] animate-pulse" />
              <span>{personalInfo.statusText}</span>
            </div>
          )}

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.15] mb-6 text-[var(--text-main)]">
            {personalInfo.tagline} <br />
            <span className="bg-gradient-to-r from-[var(--primary)] via-[var(--accent-cyan)] to-[var(--accent-purple)] bg-clip-text text-transparent inline-block">
              {personalInfo.titles[textIndex]}
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-xl leading-relaxed mb-8">
            {personalInfo.bio}
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto">
            <a 
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-[var(--text-main)] bg-[var(--primary)] hover:bg-[color-mix(in_srgb,var(--primary)_85%,black)] shadow-xl shadow-[var(--primary-glow)] transition-all hover:-translate-y-0.5"
            >
              <span>Explore My Work</span>
              <ArrowRight size={18} />
            </a>

            <button 
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-[var(--text-muted)] bg-[var(--bg-glass)] border border-[var(--border-subtle)] hover:border-[var(--border-hover)] hover:text-[var(--text-main)] transition-all"
            >
              {copied ? <Check size={18} className="text-[var(--accent-emerald)]" /> : <Mail size={18} />}
              <span>{copied ? 'Email Copied!' : personalInfo.email}</span>
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-dim)]">Core Technologies</span>
            <div className="flex flex-wrap gap-2">
              {personalInfo.heroCoreTech.map((tech) => (
                <span 
                  key={tech} 
                  className="px-3 py-1 rounded-lg text-xs font-medium bg-[var(--bg-glass)] border border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--border-hover)] transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Interactive 3D code card */}
        <div className="lg:col-span-5 flex justify-center items-center min-w-0 z-10">
          <div className="w-full max-w-[420px] h-[280px] sm:h-[340px] lg:h-[420px]">
            <HeroTiltCard />
          </div>
        </div>

      </div>
    </section>
  );
}