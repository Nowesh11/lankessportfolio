'use client';
import { useState } from 'react';
import { Cpu, Code2, Globe, Wrench, BookOpen, Layers } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  'Software & Tools': <Cpu size={18} />,
  'Electrical Skills': <Wrench size={18} />,
  'Programming': <Code2 size={18} />,
  'Languages': <Globe size={18} />,
  'Instrumentation': <Layers size={18} />,
};

const catColors = [
  'var(--amber)', 'var(--green)', '#06b6d4', '#a855f7', '#f97316', '#ec4899',
];

interface SkillsProps {
  skills: { category: string; items: string[] }[];
}

export default function Skills({ skills }: SkillsProps) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="skills" style={{ padding: '100px 0', position: 'relative', background: 'rgba(13,17,23,0.6)' }}>
      {/* Top divider */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(245,158,11,0.3), transparent)' }} />
      {/* Glow */}
      <div style={{ position: 'absolute', top: '30%', left: 0, width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(34,197,94,0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <div style={{ marginBottom: 56 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <div style={{ width: 3, height: 24, background: 'var(--amber)', borderRadius: 2 }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--amber)', letterSpacing: '0.2em' }}>TECHNICAL SKILLS</span>
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 900,
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: 'var(--text)', letterSpacing: '-0.01em',
          }}>
            Tech Stack &amp; <span style={{ color: 'var(--amber)' }}>Expertise</span>
          </h2>
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: 18 }}>
          {skills.map((cat, i) => {
            const color = catColors[i % catColors.length];
            const isHov = hovered === i;
            return (
              <div key={i}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  background: isHov ? `rgba(245,158,11,0.04)` : 'var(--surface)',
                  border: `1px solid ${isHov ? color + '55' : 'rgba(245,158,11,0.1)'}`,
                  borderRadius: 10, padding: 22,
                  transition: 'all 0.3s',
                  transform: isHov ? 'translateY(-4px)' : 'none',
                  boxShadow: isHov ? `0 8px 32px ${color}15` : 'none',
                  position: 'relative', overflow: 'hidden',
                }}
              >
                {/* Corner accent */}
                <div style={{
                  position: 'absolute', top: 0, right: 0, width: 40, height: 40,
                  background: color, opacity: isHov ? 0.12 : 0.05,
                  clipPath: 'polygon(100% 0, 0 0, 100% 100%)',
                  transition: 'opacity 0.3s',
                }} />

                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                  <div style={{
                    width: 34, height: 34, borderRadius: 8,
                    background: `${color}15`, border: `1px solid ${color}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color,
                  }}>
                    {iconMap[cat.category] || <BookOpen size={18} />}
                  </div>
                  <span style={{
                    fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: '0.95rem',
                    color: isHov ? color : 'var(--text)',
                    transition: 'color 0.3s',
                  }}>{cat.category}</span>
                </div>

                {/* Chips */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {cat.items.map((item, j) => (
                    <span key={j} style={{
                      background: `${color}10`, border: `1px solid ${color}20`,
                      color: isHov ? color : 'var(--text2)', padding: '3px 10px',
                      borderRadius: 4, fontSize: '0.72rem',
                      fontFamily: 'var(--font-mono)', letterSpacing: '0.03em',
                      transition: 'all 0.2s',
                    }}>{item}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
