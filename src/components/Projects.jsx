import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { projectsData } from '../data/portfolioData';

// Clean SVG for GitHub
const GithubIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const filteredProjects = filter === 'all' 
    ? projectsData 
    : projectsData.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--primary)] bg-[color-mix(in_srgb,var(--primary)_10%,transparent)] px-3 py-1 rounded-full border border-[color-mix(in_srgb,var(--primary)_20%,transparent)]">
          Portfolio
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-main)] mt-4 tracking-tight">
          Featured Web & App Projects
        </h2>
        <p className="text-[var(--text-muted)] mt-3 text-base">
          A collection of digital products showcasing full-stack web and cross-platform mobile expertise.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex justify-center gap-3 mb-16">
        {[
          { key: 'all', label: 'All Projects' },
          { key: 'web', label: 'Web Apps' },
          { key: 'app', label: 'Mobile Apps' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
              filter === tab.key
                ? 'bg-[var(--primary)] text-[var(--text-main)] shadow-lg shadow-[var(--primary-glow)]'
                : 'bg-[var(--bg-glass)] border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--border-hover)]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <div 
            key={project.id}
            className="rounded-3xl bg-[color-mix(in_srgb,var(--bg-surface)_80%,transparent)] border border-[var(--border-subtle)] overflow-hidden flex flex-col justify-between hover:border-[var(--border-hover)] transition-all duration-300 hover:-translate-y-1.5 group shadow-xl"
          >
            {/* Visual Mockup Header */}
            <div className="relative h-56 bg-gradient-to-br from-[var(--bg-surface-elevated)] via-[var(--code-bg)] to-[var(--bg-base)] border-b border-[var(--border-subtle)] flex items-center justify-center p-6 overflow-hidden">
              <span className="absolute top-4 left-4 font-mono text-[10px] font-semibold text-[var(--text-muted)] bg-[var(--bg-glass)] border border-[var(--border-subtle)] px-2.5 py-1 rounded-full backdrop-blur-md">
                {project.badgeText}
              </span>

              {project.category === 'web' ? (
                <div className="w-4/5 h-36 rounded-xl bg-[var(--mockup-body-bg)] border border-[var(--border-subtle)] p-3 shadow-2xl group-hover:scale-105 transition-transform">
                  <div className="flex items-center gap-1.5 pb-2 mb-2 border-b border-[var(--border-subtle)]">
                    <span className="w-2 h-2 rounded-full bg-[var(--primary)]" />
                    <span className="w-2 h-2 rounded-full bg-[var(--accent-cyan)]" />
                    <span className="w-2 h-2 rounded-full bg-[var(--accent-emerald)]" />
                    <span className="ml-2 font-mono text-[9px] text-[var(--text-dim)]">web-project.io</span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-6 rounded bg-[color-mix(in_srgb,var(--primary)_20%,transparent)] border border-[color-mix(in_srgb,var(--primary)_30%,transparent)] w-3/4" />
                    <div className="grid grid-cols-3 gap-2">
                      <div className="h-10 rounded bg-[var(--bg-glass)]" />
                      <div className="h-10 rounded bg-[var(--bg-glass)]" />
                      <div className="h-10 rounded bg-[var(--bg-glass)]" />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="w-24 h-40 rounded-2xl bg-[var(--mockup-body-bg)] border-2 border-[var(--border-subtle)] p-2 shadow-2xl group-hover:scale-105 group-hover:rotate-2 transition-transform flex flex-col items-center">
                  <div className="w-8 h-1.5 rounded-full bg-[var(--bg-base)] mb-2" />
                  <div className="w-8 h-8 rounded-full border-2 border-[var(--accent-cyan)] mb-2 animate-spin" />
                  <div className="w-full h-2 rounded bg-[var(--bg-surface-elevated)] mb-1" />
                  <div className="w-3/4 h-2 rounded bg-[var(--bg-surface-elevated)]" />
                </div>
              )}
            </div>

            {/* Project Details */}
            <div className="p-8 flex flex-col flex-grow justify-between">
              <div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.tags.map((t) => (
                    <span key={t} className="font-mono text-[11px] text-[var(--primary)] bg-[color-mix(in_srgb,var(--primary)_10%,transparent)] px-2.5 py-0.5 rounded-md border border-[color-mix(in_srgb,var(--primary)_20%,transparent)]">
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold text-[var(--text-main)] mb-2">{project.title}</h3>
                <p className="text-[var(--text-muted)] text-sm leading-relaxed mb-6">{project.desc}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-4 border-t border-[var(--border-subtle)]">
                <a 
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-[var(--text-main)] bg-[var(--primary)] hover:bg-[color-mix(in_srgb,var(--primary)_85%,black)] transition-colors"
                >
                  <ExternalLink size={14} />
                  <span>Live Demo</span>
                </a>

                <a 
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-[var(--text-muted)] bg-[var(--bg-glass)] border border-[var(--border-subtle)] hover:border-[var(--border-hover)] hover:text-[var(--text-main)] transition-colors"
                >
                  <GithubIcon size={14} />
                  <span>Source Code</span>
                </a>
              </div>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}