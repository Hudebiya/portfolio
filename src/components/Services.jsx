import React from 'react';
import { Layout, Smartphone, Palette, CheckCircle2 } from 'lucide-react';
import { servicesData } from '../data/portfolioData';

export default function Services() {
  const icons = [Layout, Smartphone, Palette];
  const colors = ['text-indigo-400', 'text-cyan-400', 'text-purple-400'];

  return (
    <section id="services" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
          Services
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 tracking-tight">
          What I Can Build For You
        </h2>
        <p className="text-slate-400 mt-3 text-base">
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
              className="relative rounded-3xl bg-[#0f141f]/70 border border-white/10 p-8 flex flex-col justify-between hover:border-indigo-500/40 transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="absolute top-6 right-8 font-mono text-3xl font-extrabold text-white/5 group-hover:text-white/15 transition-colors">
                {srv.num}
              </div>

              <div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon size={24} className={color} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{srv.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">{srv.desc}</p>
              </div>

              <ul className="flex flex-col gap-2.5 pt-6 border-t border-white/5">
                {srv.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2 text-xs font-medium text-slate-300">
                    <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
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