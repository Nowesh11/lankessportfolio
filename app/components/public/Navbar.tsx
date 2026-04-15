'use client';
import { useState, useEffect } from 'react';
import { Menu, X, Zap, Download } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'rgba(8,11,14,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(245,158,11,0.15)' : 'none',
      transition: 'all 0.3s ease',
    }}>
      {/* Top accent line */}
      {scrolled && (
        <div style={{ height: 2, background: 'linear-gradient(90deg, transparent, var(--amber), transparent)' }} />
      )}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        {/* Logo */}
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{
            width: 34, height: 34, borderRadius: 8,
            background: 'linear-gradient(135deg, rgba(245,158,11,0.2), rgba(34,197,94,0.1))',
            border: '1px solid rgba(245,158,11,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 12px rgba(245,158,11,0.2)',
          }}>
            <Zap size={16} color="var(--amber)" />
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.75rem', color: 'var(--amber)', letterSpacing: '0.1em' }}>
              {name.split(' ')[0].toUpperCase()}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.55rem', color: 'var(--text2)', letterSpacing: '0.15em' }}>
              CHARGE MAN A0
            </div>
          </div>
        </a>

        {/* Desktop links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }} className="nav-links">
          {navLinks.map(l => (
            <a key={l.href} href={l.href}
              style={{
                fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: '0.85rem',
                color: 'var(--text2)', textDecoration: 'none', letterSpacing: '0.08em',
                transition: 'color 0.2s', position: 'relative',
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--amber)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text2)'}
            >{l.label}</a>
          ))}
        </div>

        {/* Resume btn */}
        <div className="nav-links">
          <a href="/api/resume" download style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.4)',
            color: 'var(--amber)', borderRadius: 6, padding: '7px 16px',
            fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: '0.8rem',
            textDecoration: 'none', letterSpacing: '0.05em', transition: 'all 0.2s',
          }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(245,158,11,0.2)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 0 16px rgba(245,158,11,0.2)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(245,158,11,0.1)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
          >
            <Download size={13} /> Resume
          </a>
        </div>

        {/* Mobile button */}
        <button onClick={() => setOpen(!open)}
          style={{ background: 'none', border: 'none', color: 'var(--text)', display: 'none' }}
          className="mobile-btn">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{
          background: 'rgba(8,11,14,0.98)', backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(245,158,11,0.2)', padding: '12px 24px 20px',
        }}>
          {navLinks.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
              display: 'block', padding: '12px 0',
              fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: '0.9rem',
              color: 'var(--text2)', textDecoration: 'none',
              borderBottom: '1px solid rgba(245,158,11,0.08)',
            }}>{l.label}</a>
          ))}
          <a href="/api/resume" download style={{
            display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 14,
            color: 'var(--amber)', fontFamily: 'var(--font-ui)', fontSize: '0.85rem',
            textDecoration: 'none',
          }}><Download size={13} /> Download Resume</a>
        </div>
      )}

      <style>{`
        @media(max-width:768px){
          .nav-links{display:none!important}
          .mobile-btn{display:flex!important}
        }
      `}</style>
    </nav>
  );
}
