import React from 'react';
import { Globe, Smartphone, Database } from 'lucide-react';
import { skillsData } from '../data/portfolioData';

export default function Skills() {
  const icons = [Globe, Smartphone, Database];
  const iconColors = ['text-[var(--primary)]', 'text-[var(--accent-cyan)]', 'text-[var(--accent-emerald)]'];

  return (
    <section id="skills" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-cyan)] bg-[color-mix(in_srgb,var(--accent-cyan)_10%,transparent)] px-3 py-1 rounded-full border border-[color-mix(in_srgb,var(--accent-cyan)_20%,transparent)]">
          Tech Stack
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-main)] mt-4 tracking-tight">
          Tools & Technologies I Master
        </h2>
        <p className="text-[var(--text-muted)] mt-3 text-base">
          Constantly leveling up with the latest modern frameworks to build robust digital products.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {skillsData.map((cat, idx) => {
          const Icon = icons[idx % icons.length];
          const iconColor = iconColors[idx % iconColors.length];

          return (
            <div 
              key={cat.title} 
              className="rounded-3xl bg-[color-mix(in_srgb,var(--bg-surface)_70%,transparent)] border border-[var(--border-subtle)] p-8 hover:border-[var(--border-hover)] transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-6">
                <span className={`font-mono text-xs font-semibold px-2.5 py-1 rounded-md border ${cat.badgeBg}`}>
                  {cat.badge}
                </span>
                <Icon size={22} className={iconColor} />
              </div>

              <h3 className="text-xl font-bold text-[var(--text-main)] mb-6">{cat.title}</h3>

              <div className="flex flex-col gap-5">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-xs font-medium text-[var(--text-muted)] mb-2">
                      <span>{skill.name}</span>
                      <span className="font-mono text-[var(--text-dim)]">{skill.level}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[var(--bg-glass)] overflow-hidden">
                      <div 
                        className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent-cyan)] transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}