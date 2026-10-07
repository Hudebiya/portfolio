import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Mail, Check, Sparkles, ChevronLeft, ChevronRight, Smartphone, Terminal } from 'lucide-react';
import gsap from 'gsap';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const [textIndex, setTextIndex] = useState(0);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const cardRef = useRef(null);

  // 5 Pictures ki list
  const images = personalInfo.heroImages || [personalInfo.heroImage || '/hero-image.png'];

  // Auto-slide titles
  useEffect(() => {
    if (!personalInfo.titles || personalInfo.titles.length === 0) return;
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % personalInfo.titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // 📸 Auto-slide 5 pictures (Har 3.5 seconds baad)
  useEffect(() => {
    if (images.length <= 1) return;
    const imgInterval = setInterval(() => {
      setCurrentImgIndex((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(imgInterval);
  }, [images.length]);

  // GSAP 3D Interactive Mouse Tilt
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(card, {
        rotationY: x * 0.05,
        rotationX: -y * 0.05,
        ease: 'power2.out',
        duration: 0.5,
        transformPerspective: 1000,
        transformOrigin: 'center center',
      });
    };

    const handleMouseLeave = () => {
      gsap.to(card, {
        rotationY: 0,
        rotationX: 0,
        ease: 'power2.out',
        duration: 0.8,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (card) card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev - 1 + images.length) % images.length);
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

        {/* Right Column: 3D Multi-Image Card */}
        <div className="lg:col-span-5 flex justify-center items-center perspective-1000 z-10">
          <div ref={cardRef} className="relative w-full max-w-[380px] sm:max-w-[420px] preserve-3d cursor-pointer">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-cyan-400 to-purple-600 rounded-3xl blur-xl opacity-35" />

            <div className="relative rounded-3xl bg-[#0f141f]/90 border border-white/15 p-6 shadow-2xl backdrop-blur-2xl">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500" />
                  <span className="w-3 h-3 rounded-full bg-amber-500" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <div className="font-mono text-xs text-slate-400 flex items-center gap-1.5">
                  <Sparkles size={14} className="text-cyan-400" />
                  <span>3D Interactive Showcase</span>
                </div>
              </div>

              {/* 📸 5 Pictures Slider Frame */}
              <div className="relative w-full h-[300px] sm:h-[340px] rounded-2xl overflow-hidden border border-white/10 bg-slate-900 group">
                <img 
                  key={currentImgIndex}
                  src={images[currentImgIndex]} 
                  alt={`Profile ${currentImgIndex + 1}`}
                  className="w-full h-full object-cover object-top transition-all duration-700 animate-in fade-in zoom-in-95"
                />

                {/* Left / Right Quick Buttons on Hover */}
                {images.length > 1 && (
                  <>
                    <button 
                      onClick={prevImage}
                      className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button 
                      onClick={nextImage}
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </>
                )}

                {/* 5 Dots Indicator */}
                {images.length > 1 && (
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                    {images.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={(e) => {
                          e.stopPropagation();
                          setCurrentImgIndex(idx);
                        }}
                        className={`h-1.5 rounded-full transition-all ${
                          currentImgIndex === idx ? 'w-5 bg-indigo-400' : 'w-1.5 bg-white/40'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-4 pt-3 flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="text-emerald-400">● {personalInfo.statusText}</span>
                <span>Photo {currentImgIndex + 1} of {images.length}</span>
              </div>
            </div>

            {/* 3D Floating Badges */}
            <div style={{ transform: 'translateZ(45px)' }} className="absolute -top-4 -right-4 px-3.5 py-2 rounded-xl bg-[#161d2c] border border-cyan-500/30 text-xs font-semibold text-cyan-300 shadow-xl flex items-center gap-2">
              <Smartphone size={14} />
              <span>iOS & Android</span>
            </div>

            <div style={{ transform: 'translateZ(35px)' }} className="absolute -bottom-4 -left-4 px-3.5 py-2 rounded-xl bg-[#161d2c] border border-indigo-500/30 text-xs font-semibold text-indigo-300 shadow-xl flex items-center gap-2">
              <Terminal size={14} />
              <span>React</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}