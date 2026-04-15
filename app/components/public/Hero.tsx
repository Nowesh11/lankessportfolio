'use client';
import { useEffect, useState } from 'react';
import { Download, Link2, GitFork, ChevronDown, Shield, Award, Zap } from 'lucide-react';

interface HeroProps {
  name: string; title: string; tagline: string; bio: string;
  linkedin: string; github: string;
  profileImage: string; profileImageType: string;
  stats: { label: string; value: string }[];
  mbot: { certNo?: string; field?: string; issuedDate?: string; expiryDate?: string };
}

const roles = ['Charge Man A0', 'Electrical Technician', 'Instrumentation Expert', 'PLC Programmer', 'Certified Juruteknik'];

export default function Hero(p: HeroProps) {
  const [typed, setTyped] = useState('');
  const [roleIdx, setRoleIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    const word = roles[roleIdx];
    const speed = deleting ? 40 : 90;
    const timer = setTimeout(() => {
      if (!deleting) {
        setTyped(word.slice(0, charIdx + 1));
        if (charIdx + 1 === word.length) {
          setTimeout(() => setDeleting(true), 1800);
        } else setCharIdx(c => c + 1);
      } else {
        setTyped(word.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setRoleIdx(i => (i + 1) % roles.length);
          setCharIdx(0);
        } else setCharIdx(c => c - 1);
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [typed, deleting, charIdx, roleIdx]);

  return (
    <section id="about" style={{
      minHeight: '100vh', position: 'relative', overflow: 'hidden',
      display: 'flex', alignItems: 'center',
    }}>

      {/* Circuit board background */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, opacity: 0.06 }}>
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="circuit" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M0 40 H30 M50 40 H80 M40 0 V30 M40 50 V80" stroke="#f59e0b" strokeWidth="0.8" fill="none"/>
              <circle cx="40" cy="40" r="4" fill="none" stroke="#f59e0b" strokeWidth="0.8"/>
              <circle cx="0" cy="40" r="2" fill="#f59e0b"/>
              <circle cx="80" cy="40" r="2" fill="#f59e0b"/>
              <circle cx="40" cy="0" r="2" fill="#f59e0b"/>
              <circle cx="40" cy="80" r="2" fill="#f59e0b"/>
              <path d="M10 10 H25 V25" stroke="#22c55e" strokeWidth="0.5" fill="none"/>
              <path d="M70 10 H55 V25" stroke="#22c55e" strokeWidth="0.5" fill="none"/>
              <path d="M10 70 H25 V55" stroke="#22c55e" strokeWidth="0.5" fill="none"/>
              <path d="M70 70 H55 V55" stroke="#22c55e" strokeWidth="0.5" fill="none"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuit)"/>
        </svg>
      </div>

      {/* Amber glow top */}
      <div style={{
        position: 'absolute', top: -100, left: '20%',
        width: 600, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      {/* Green glow bottom right */}
      <div style={{
        position: 'absolute', bottom: -100, right: '10%',
        width: 500, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(34,197,94,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Scanline effect */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)',
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '100px 24px 60px', width: '100%', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 60, alignItems: 'center' }} className="hero-grid">

          {/* LEFT */}
          <div>
            {/* Status badge */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.25)',
              borderRadius: 4, padding: '5px 14px', marginBottom: 24,
            }}>
              <span style={{
                width: 7, height: 7, borderRadius: '50%', background: 'var(--green)',
                display: 'inline-block', animation: 'pulse-amber 2s infinite',
                boxShadow: '0 0 8px var(--green)',
              }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--green)', letterSpacing: '0.15em' }}>
                AVAILABLE FOR FULL-TIME PLACEMENT
              </span>
            </div>

            {/* Name */}
            <h1 style={{
              fontFamily: 'var(--font-display)', fontWeight: 900,
              fontSize: 'clamp(2rem, 5vw, 3.8rem)', lineHeight: 1.05,
              color: 'var(--text)', marginBottom: 6, letterSpacing: '-0.01em',
            }}>
              {p.name || 'LANKESSKUMAR'}
            </h1>

            {/* Typed role */}
            <div style={{ height: 40, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ color: 'var(--amber)', fontFamily: 'var(--font-mono)', fontSize: '0.9rem' }}>{'>'}</span>
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: 'clamp(0.9rem, 2vw, 1.15rem)',
                color: 'var(--amber2)', letterSpacing: '0.05em',
              }}>
                {typed}
                <span style={{ animation: 'blink 1s infinite', display: 'inline-block', color: 'var(--amber)' }}>_</span>
              </span>
            </div>

            {/* Tagline */}
            <p style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text2)',
              letterSpacing: '0.06em', marginBottom: 20,
            }}>
              <span style={{ color: 'var(--green)' }}>// </span>{p.tagline || 'Certified Electrical & Electronics Professional'}
            </p>

            {/* Bio */}
            <p style={{
              fontSize: '1rem', color: 'var(--text2)', lineHeight: 1.75,
              maxWidth: 560, marginBottom: 36, fontWeight: 300,
            }}>{p.bio || 'Experienced electrical & electronics professional with expertise in instrumentation, calibration, PLC programming, and industrial maintenance across semiconductor, pharmaceutical, and manufacturing sectors.'}</p>

            {/* MBOT badge */}
            {p.mbot?.certNo && (
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 12,
                background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.25)',
                borderRadius: 8, padding: '10px 18px', marginBottom: 32,
              }}>
                <Shield size={18} color="var(--amber)" />
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text2)', letterSpacing: '0.1em' }}>
                    LEMBAGA TEKNOLOGIS MALAYSIA
                  </div>
                  <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: '0.9rem', color: 'var(--amber)' }}>
                    Juruteknik Bertauliah — {p.mbot.certNo}
                  </div>
                </div>
              </div>
            )}

            {/* CTA buttons */}
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 36 }}>
              <a href="#contact" style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'var(--amber)', color: '#080b0e',
                padding: '12px 28px', borderRadius: 6, textDecoration: 'none',
                fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: '0.9rem',
                letterSpacing: '0.05em', transition: 'all 0.2s',
                boxShadow: '0 0 24px rgba(245,158,11,0.3)',
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 0 40px rgba(245,158,11,0.5)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 0 24px rgba(245,158,11,0.3)'; (e.currentTarget as HTMLElement).style.transform = 'none'; }}
              >
                <Zap size={15} /> Hire Me
              </a>
              <a href="/api/resume" download style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'transparent', color: 'var(--text)',
                border: '1px solid rgba(245,158,11,0.3)',
                padding: '12px 28px', borderRadius: 6, textDecoration: 'none',
                fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: '0.9rem',
                letterSpacing: '0.05em', transition: 'all 0.2s',
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--amber)'; (e.currentTarget as HTMLElement).style.background = 'rgba(245,158,11,0.06)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,158,11,0.3)'; (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
              >
                <Download size={15} /> Download CV
              </a>
            </div>

            {/* Social links */}
            <div style={{ display: 'flex', gap: 10 }}>
              {p.linkedin && (
                <a href={p.linkedin} target="_blank" rel="noopener noreferrer" style={{
                  width: 40, height: 40, borderRadius: 6,
                  background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--text2)', textDecoration: 'none', transition: 'all 0.2s',
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--amber)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--amber)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text2)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,158,11,0.2)'; }}
                ><Link2 size={17} /></a>
              )}
              {p.github && (
                <a href={p.github} target="_blank" rel="noopener noreferrer" style={{
                  width: 40, height: 40, borderRadius: 6,
                  background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--text2)', textDecoration: 'none', transition: 'all 0.2s',
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--amber)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--amber)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text2)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,158,11,0.2)'; }}
                ><GitFork size={17} /></a>
              )}
            </div>
          </div>

          {/* RIGHT — Profile card */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            {/* Outer ring */}
            <div style={{
              position: 'absolute', inset: -20, borderRadius: '50%',
              border: '1px dashed rgba(245,158,11,0.2)',
              animation: 'spin-slow 30s linear infinite',
            }}>
              {[0, 90, 180, 270].map(deg => (
                <div key={deg} style={{
                  position: 'absolute', width: 8, height: 8, borderRadius: '50%',
                  background: deg === 0 ? 'var(--amber)' : 'var(--green)',
                  top: '50%', left: '50%',
                  transform: `rotate(${deg}deg) translateX(200px) translateY(-50%)`,
                  boxShadow: `0 0 8px ${deg === 0 ? 'var(--amber)' : 'var(--green)'}`,
                }} />
              ))}
            </div>

            {/* Profile circle */}
            <div style={{
              width: 320, height: 320, borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(245,158,11,0.08), rgba(34,197,94,0.04))',
              border: '2px solid rgba(245,158,11,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              overflow: 'hidden', position: 'relative',
              boxShadow: '0 0 60px rgba(245,158,11,0.12), inset 0 0 40px rgba(245,158,11,0.04)',
            }}>
              {p.profileImage ? (
                <img src={`data:${p.profileImageType};base64,${p.profileImage}`} alt={p.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    width: 120, height: 120, borderRadius: '50%', margin: '0 auto 12px',
                    background: 'rgba(245,158,11,0.1)', border: '2px solid rgba(245,158,11,0.3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Zap size={48} color="var(--amber)" />
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text3)' }}>profile.jpg</div>
                </div>
              )}
            </div>

            {/* Floating badge — MBOT cert */}
            <div style={{
              position: 'absolute', bottom: 10, right: -10,
              background: 'rgba(13,17,23,0.95)', border: '1px solid rgba(245,158,11,0.4)',
              borderRadius: 10, padding: '8px 14px', backdropFilter: 'blur(8px)',
              display: 'flex', alignItems: 'center', gap: 8,
              animation: 'float 3s ease-in-out infinite',
              boxShadow: '0 4px 20px rgba(245,158,11,0.15)',
            }}>
              <Award size={14} color="var(--amber)" />
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text2)' }}>Tc. Certified</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.65rem', color: 'var(--amber)' }}>MBOT</div>
              </div>
            </div>

            {/* Floating badge — EE */}
            <div style={{
              position: 'absolute', top: 10, left: -10,
              background: 'rgba(13,17,23,0.95)', border: '1px solid rgba(34,197,94,0.4)',
              borderRadius: 10, padding: '8px 14px', backdropFilter: 'blur(8px)',
              display: 'flex', alignItems: 'center', gap: 8,
              animation: 'float 4s ease-in-out infinite 1s',
              boxShadow: '0 4px 20px rgba(34,197,94,0.12)',
            }}>
              <Zap size={14} color="var(--green)" />
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text2)' }}>Specialization</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.65rem', color: 'var(--green)' }}>EE Tech</div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        {p.stats.length > 0 && (
          <div style={{
            display: 'grid', gridTemplateColumns: `repeat(${Math.min(p.stats.length, 4)}, 1fr)`,
            gap: 1, marginTop: 64, background: 'rgba(245,158,11,0.1)',
            borderRadius: 8, overflow: 'hidden', border: '1px solid rgba(245,158,11,0.15)',
          }} className="stats-grid">
            {p.stats.map((s, i) => (
              <div key={i} style={{
                background: 'var(--surface)', padding: '24px 20px', textAlign: 'center',
              }}>
                <div style={{
                  fontFamily: 'var(--font-display)', fontWeight: 900,
                  fontSize: '2.2rem', color: 'var(--amber)', marginBottom: 4,
                  textShadow: '0 0 20px rgba(245,158,11,0.4)',
                }}>{s.value}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text2)', letterSpacing: '0.1em' }}>
                  {s.label.toUpperCase()}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Scroll indicator */}
        <div style={{ textAlign: 'center', marginTop: 40, animation: 'float 2s ease-in-out infinite', opacity: 0.4 }}>
          <ChevronDown size={20} color="var(--amber)" />
        </div>
      </div>

      <style>{`
        @media(max-width:900px){
          .hero-grid{grid-template-columns:1fr!important}
          .hero-grid>div:last-child{display:none}
        }
        @media(max-width:600px){
          .stats-grid{grid-template-columns:repeat(2,1fr)!important}
        }
      `}</style>
    </section>
  );
}
