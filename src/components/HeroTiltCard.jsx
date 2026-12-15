import { useRef } from 'react';

const badges = [
  { label: 'React', className: 'hero-tilt-badge--react' },
  { label: 'Node.js', className: 'hero-tilt-badge--node' },
  { label: 'Next.js', className: 'hero-tilt-badge--next' },
  { label: 'JavaScript', className: 'hero-tilt-badge--javascript' },
];

export default function HeroTiltCard() {
  const cardRef = useRef(null);

  const handlePointerMove = (event) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 768px)').matches
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    const card = cardRef.current;

    if (card) {
      card.style.transform = `rotateX(${y * -20}deg) rotateY(${x * 26}deg)`;
      card.style.transitionDuration = '120ms';
    }
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
    cardRef.current.style.transitionDuration = '600ms';
  };

  return (
    <div
      className="hero-tilt-scene relative flex h-full w-full items-center justify-center"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div
        ref={cardRef}
        className="hero-tilt-card relative z-[1] w-[min(100%,390px)] rounded-2xl border p-5 sm:p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-main)',
        }}
      >
        <header
          className="flex items-center gap-2 border-b pb-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--primary)' }} />
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--accent-cyan)' }} />
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--accent-emerald)' }} />
          <span className="ml-2 font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
            Developer.tsx
          </span>
        </header>

        <div
          className="mt-4 rounded-xl border p-4 font-mono text-xs leading-6 sm:text-sm"
          style={{
            backgroundColor: 'var(--bg-surface-elevated)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div><span style={{ color: 'var(--primary)' }}>const</span> developer = {'{'}</div>
          <div className="pl-4">
            name: <span style={{ color: 'var(--accent-cyan)' }}>&quot;Developer&quot;</span>,
          </div>
          <div className="pl-4">
            stack: <span style={{ color: 'var(--accent-cyan)' }}>&quot;React · Node.js&quot;</span>,
          </div>
          <div className="pl-4">
            available: <span style={{ color: 'var(--accent-emerald)' }}>true</span>,
          </div>
          <div>{'}'};</div>
        </div>

        <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold sm:text-xs">
          <span className="rounded-full border px-3 py-1.5" style={{ borderColor: 'var(--border-subtle)' }}>
            <span style={{ color: 'var(--accent-emerald)' }}>99.9%</span>
            <span style={{ color: 'var(--text-muted)' }}> Performance</span>
          </span>
          <span className="rounded-full border px-3 py-1.5" style={{ borderColor: 'var(--border-subtle)' }}>
            <span style={{ color: 'var(--accent-cyan)' }}>100%</span>
            <span style={{ color: 'var(--text-muted)' }}> Responsive</span>
          </span>
        </footer>
      </div>

      {badges.map(({ label, className }) => (
        <div key={label} className={`hero-tilt-badge ${className}`}>
          <span
            className="hero-tilt-badge-float rounded-full border px-3 py-1.5 text-xs font-semibold shadow-lg backdrop-blur-md"
            style={{
              backgroundColor: 'var(--bg-surface-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-main)',
            }}
          >
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
