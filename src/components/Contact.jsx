import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { personalInfo, socialLinks } from '../data/portfolioData';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xpprlekd';

// Custom clean SVG Social Icons
const GithubIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', category: 'web', message: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const honeypot = e.currentTarget.elements.namedItem('_gotcha').value;
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Please enter your name';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Please enter a valid email';
    if (!formData.message.trim()) newErrors.message = 'Please enter a message';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setSuccess(false);
    setError('');
    setLoading(true);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          project_category: formData.category,
          project_overview: formData.message,
          _gotcha: honeypot,
        }),
      });

      if (!response.ok) {
        setError('Something went wrong, please try again');
        return;
      }

      setSuccess(true);
      setFormData({ name: '', email: '', category: 'web', message: '' });
      setTimeout(() => setSuccess(false), 4000);
    } catch {
      setError('Something went wrong, please try again');
    } finally {
      setLoading(false);
    }
  };

  const socials = [
    { icon: GithubIcon, href: socialLinks.github, label: 'GitHub' },
    { icon: LinkedinIcon, href: socialLinks.linkedin, label: 'LinkedIn' },
  ];

  return (
    <section id="contact" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
      <div className="rounded-3xl bg-[color-mix(in_srgb,var(--bg-surface)_80%,transparent)] border border-[var(--border-subtle)] p-8 sm:p-14 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[color-mix(in_srgb,var(--primary)_10%,transparent)] rounded-full blur-[100px] pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--primary)] bg-[color-mix(in_srgb,var(--primary)_10%,transparent)] px-3 py-1 rounded-full border border-[color-mix(in_srgb,var(--primary)_20%,transparent)]">
                Let's Connect
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-main)] mt-4 tracking-tight leading-tight">
                Have an ambitious Web or App idea?
              </h2>
              <p className="text-[var(--text-muted)] text-sm sm:text-base mt-4 leading-relaxed">
                I am open to discussing new opportunities, full-time engineering roles, and custom freelance products. Let's make it real!
              </p>

              <div className="flex flex-col gap-5 mt-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--primary)]">
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-[var(--text-dim)] uppercase">Email</div>
                    <a href={`mailto:${personalInfo.email}`} className="text-sm font-semibold text-[var(--text-main)] hover:text-[var(--primary)] transition-colors">
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-cyan)]">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-[var(--text-dim)] uppercase">Location</div>
                    <span className="text-sm font-semibold text-[var(--text-main)]">{personalInfo.location}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-8 mt-8 border-t border-[var(--border-subtle)]">
              {socials.map((s, idx) => {
                const Icon = s.icon;
                return (
                  <a
                    key={idx}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-10 h-10 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--border-hover)] transition-all hover:-translate-y-1"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              <input type="text" name="_gotcha" className="hidden" tabIndex="-1" autoComplete="off" />
              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)] mb-2">Your Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Jane Doe"
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-subtle)] text-[var(--text-main)] placeholder:text-[var(--text-dim)] text-sm focus:outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] transition-all"
                />
                {errors.name && <span className="text-[11px] text-[var(--accent-danger)] mt-1 block">{errors.name}</span>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)] mb-2">Your Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="jane@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-subtle)] text-[var(--text-main)] placeholder:text-[var(--text-dim)] text-sm focus:outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] transition-all"
                />
                {errors.email && <span className="text-[11px] text-[var(--accent-danger)] mt-1 block">{errors.email}</span>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)] mb-2">Project Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[var(--text-main)] text-sm focus:outline-none focus:border-[var(--primary)] transition-all"
                >
                  <option value="web">Full-Stack Web App</option>
                  <option value="app">Mobile App (iOS/Android)</option>
                  <option value="both">Both Web & Mobile</option>
                  <option value="other">Other Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)] mb-2">Project Overview</label>
                <textarea
                  rows="4"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me a bit about your idea or project goals..."
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-subtle)] text-[var(--text-main)] placeholder:text-[var(--text-dim)] text-sm focus:outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] transition-all resize-none"
                />
                {errors.message && <span className="text-[11px] text-[var(--accent-danger)] mt-1 block">{errors.message}</span>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl font-semibold text-sm text-[var(--text-main)] bg-[var(--primary)] hover:bg-[color-mix(in_srgb,var(--primary)_85%,black)] shadow-xl shadow-[var(--primary-glow)] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={16} />
                  </>
                )}
              </button>

              {success && (
                <div className="p-3.5 rounded-xl bg-[color-mix(in_srgb,var(--accent-emerald)_10%,transparent)] border border-[color-mix(in_srgb,var(--accent-emerald)_30%,transparent)] text-[var(--accent-emerald)] text-xs flex items-center gap-2">
                  <CheckCircle2 size={16} />
                  <span>Thank you! Your message has been sent successfully.</span>
                </div>
              )}
              {error && (
                <div className="p-3.5 rounded-xl bg-[color-mix(in_srgb,var(--accent-danger)_10%,transparent)] border border-[color-mix(in_srgb,var(--accent-danger)_30%,transparent)] text-[var(--accent-danger)] text-xs">
                  {error}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}