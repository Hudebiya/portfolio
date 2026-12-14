import { lazy, Suspense, useState, useEffect } from 'react';
import { ArrowRight, Mail, Check } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const HeroGlass = lazy(() => import('./HeroGlass'));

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
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-slate-300 mb-6 backdrop-blur-md">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>{personalInfo.statusText}</span>
            </div>
          )}

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.15] mb-6 text-white dark:text-white text-slate-900">
            {personalInfo.tagline} <br />
            <span className="bg-gradient-to-r from-indigo-500 via-cyan-400 to-purple-500 bg-clip-text text-transparent inline-block">
              {personalInfo.titles[textIndex]}
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed mb-8">
            {personalInfo.bio}
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto">
            <a 
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-xl shadow-indigo-600/30 transition-all hover:-translate-y-0.5"
            >
              <span>Explore My Work</span>
              <ArrowRight size={18} />
            </a>

            <button 
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-slate-300 bg-white/5 border border-white/10 hover:border-indigo-500/50 hover:text-white transition-all"
            >
              {copied ? <Check size={18} className="text-emerald-400" /> : <Mail size={18} />}
              <span>{copied ? 'Email Copied!' : personalInfo.email}</span>
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="font-mono text-xs uppercase tracking-wider text-slate-500">Core Technologies</span>
            <div className="flex flex-wrap gap-2">
              {personalInfo.heroCoreTech.map((tech) => (
                <span 
                  key={tech} 
                  className="px-3 py-1 rounded-lg text-xs font-medium bg-white/5 border border-white/10 text-slate-300 hover:border-indigo-500/40 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Interactive 3D glass composition */}
        <div className="lg:col-span-5 flex justify-center items-center min-w-0 z-10">
          <div className="w-full max-w-[420px] h-[280px] sm:h-[340px] lg:h-[420px]">
            <Suspense fallback={<div className="h-full w-full" />}>
              <HeroGlass />
            </Suspense>
          </div>
        </div>

      </div>
    </section>
  );
}