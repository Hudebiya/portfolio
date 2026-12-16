import React from 'react';
import { Layers, Smartphone, Cpu, Zap } from 'lucide-react';
import { statsData, aboutData } from '../data/portfolioData';

export default function BentoGrid() {
  const cardIcons = [Cpu, Smartphone, Zap];

  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
      
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--primary)] bg-[color-mix(in_srgb,var(--primary)_10%,transparent)] px-3 py-1 rounded-full border border-[color-mix(in_srgb,var(--primary)_20%,transparent)]">
          Overview
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-main)] mt-4 tracking-tight">
          {aboutData.title}
        </h2>
        <p className="text-[var(--text-muted)] mt-3 text-base">
          {aboutData.subtitle}
        </p>
      </div>

      {/* Bento Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Wide Bio */}
        <div className="md:col-span-2 rounded-3xl bg-[color-mix(in_srgb,var(--bg-surface)_70%,transparent)] border border-[var(--border-subtle)] p-8 flex flex-col justify-between hover:border-[var(--border-hover)] transition-all duration-300 group hover:-translate-y-1">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-[color-mix(in_srgb,var(--primary)_10%,transparent)] border border-[color-mix(in_srgb,var(--primary)_20%,transparent)] flex items-center justify-center text-[var(--primary)] mb-6 group-hover:scale-110 transition-transform">
              <Layers size={24} />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-main)] mb-3">
              {aboutData.mainHeading}
            </h3>
            <p className="text-[var(--text-muted)] text-sm sm:text-base leading-relaxed">
              {aboutData.mainDesc}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-6 mt-6 border-t border-[var(--border-subtle)]">
            {aboutData.pills.map((pill) => (
              <span key={pill} className="text-xs px-3 py-1 rounded-lg bg-[var(--bg-glass)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
                {pill}
              </span>
            ))}
          </div>
        </div>

        {/* Card 2: Stats Counter */}
        <div className="rounded-3xl bg-gradient-to-b from-[var(--bg-surface-elevated)] to-[var(--bg-surface)] border border-[var(--border-subtle)] p-8 flex flex-col justify-around text-center hover:border-[var(--border-hover)] transition-all duration-300 hover:-translate-y-1">
          {statsData.map((stat, idx) => (
            <div key={stat.label} className={idx !== statsData.length - 1 ? 'border-b border-[var(--border-subtle)] pb-6' : ''}>
              <div className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[var(--accent-cyan)] tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-[var(--text-muted)] mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Cards */}
        {aboutData.cards.map((card, idx) => {
          const Icon = cardIcons[idx % cardIcons.length];
          const colors = [
            'text-[var(--accent-cyan)] bg-[color-mix(in_srgb,var(--accent-cyan)_10%,transparent)] border-[color-mix(in_srgb,var(--accent-cyan)_20%,transparent)]',
            'text-[var(--accent-purple)] bg-[color-mix(in_srgb,var(--accent-purple)_10%,transparent)] border-[color-mix(in_srgb,var(--accent-purple)_20%,transparent)]',
            'text-[var(--accent-emerald)] bg-[color-mix(in_srgb,var(--accent-emerald)_10%,transparent)] border-[color-mix(in_srgb,var(--accent-emerald)_20%,transparent)]'
          ];
          const activeColor = colors[idx % colors.length];

          return (
            <div key={card.title} className="rounded-3xl bg-[color-mix(in_srgb,var(--bg-surface)_70%,transparent)] border border-[var(--border-subtle)] p-8 hover:border-[var(--border-hover)] transition-all duration-300 group hover:-translate-y-1">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border ${activeColor}`}>
                <Icon size={24} />
              </div>
              <h3 className="text-lg font-bold text-[var(--text-main)] mb-2">{card.title}</h3>
              <p className="text-[var(--text-muted)] text-sm leading-relaxed">{card.desc}</p>
            </div>
          );
        })}

      </div>
    </section>
  );
}