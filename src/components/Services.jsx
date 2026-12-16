import React from 'react';
import { Layout, Smartphone, Palette, CheckCircle2 } from 'lucide-react';
import { servicesData } from '../data/portfolioData';

export default function Services() {
  const icons = [Layout, Smartphone, Palette];
  const colors = ['text-[var(--primary)]', 'text-[var(--accent-cyan)]', 'text-[var(--accent-purple)]'];

  return (
    <section id="services" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-purple)] bg-[color-mix(in_srgb,var(--accent-purple)_10%,transparent)] px-3 py-1 rounded-full border border-[color-mix(in_srgb,var(--accent-purple)_20%,transparent)]">
          Services
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-main)] mt-4 tracking-tight">
          What I Can Build For You
        </h2>
        <p className="text-[var(--text-muted)] mt-3 text-base">
          End-to-end development services tailored to launch and scale your modern digital ideas.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {servicesData.map((srv, idx) => {
          const Icon = icons[idx % icons.length];
          const color = colors[idx % colors.length];

          return (
            <div 
              key={srv.title}
              className="relative rounded-3xl bg-[color-mix(in_srgb,var(--bg-surface)_70%,transparent)] border border-[var(--border-subtle)] p-8 flex flex-col justify-between hover:border-[var(--border-hover)] transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="absolute top-6 right-8 font-mono text-3xl font-extrabold text-[color-mix(in_srgb,var(--text-main)_5%,transparent)] group-hover:text-[color-mix(in_srgb,var(--text-main)_15%,transparent)] transition-colors">
                {srv.num}
              </div>

              <div>
                <div className="w-12 h-12 rounded-2xl bg-[var(--bg-glass)] border border-[var(--border-subtle)] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon size={24} className={color} />
                </div>
                <h3 className="text-xl font-bold text-[var(--text-main)] mb-3">{srv.title}</h3>
                <p className="text-[var(--text-muted)] text-sm leading-relaxed mb-6">{srv.desc}</p>
              </div>

              <ul className="flex flex-col gap-2.5 pt-6 border-t border-[var(--border-subtle)]">
                {srv.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
                    <CheckCircle2 size={15} className="text-[var(--accent-emerald)] shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

    </section>
  );
}