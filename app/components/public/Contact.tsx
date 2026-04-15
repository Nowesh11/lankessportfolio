'use client';
import { Mail, Phone, MapPin, Link2, GitFork, Send, Terminal } from 'lucide-react';

interface ContactProps {
  name: string; email: string; phone: string; location: string;
  linkedin: string; github: string;
}

export default function Contact(p: ContactProps) {
  return (
    <section id="contact" style={{ padding: '100px 0 60px', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(245,158,11,0.3), transparent)' }} />
      <div style={{ position: 'absolute', bottom: 0, left: '20%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,0.03) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 10 }}>
            <div style={{ height: 1, width: 40, background: 'var(--amber)', opacity: 0.5 }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--amber)', letterSpacing: '0.2em' }}>GET IN TOUCH</span>
            <div style={{ height: 1, width: 40, background: 'var(--amber)', opacity: 0.5 }} />
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: 'var(--text)' }}>
            Let&apos;s <span style={{ color: 'var(--amber)' }}>Connect</span>
          </h2>
          <p style={{ color: 'var(--text2)', fontSize: '0.95rem', marginTop: 12, maxWidth: 480, margin: '12px auto 0' }}>
            Open to full-time opportunities in electrical, instrumentation, and maintenance engineering.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }} className="contact-grid">
          {/* Terminal card */}
          <div>
            <div style={{
              background: 'var(--surface)', border: '1px solid rgba(245,158,11,0.2)',
              borderRadius: 12, overflow: 'hidden', marginBottom: 20,
            }}>
              {/* Terminal top bar */}
              <div style={{
                background: 'rgba(0,0,0,0.4)', padding: '10px 16px',
                borderBottom: '1px solid rgba(245,158,11,0.1)',
                display: 'flex', alignItems: 'center', gap: 8,
              }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ef4444' }} />
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#f59e0b' }} />
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#22c55e' }} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text2)', marginLeft: 8 }}>contact.sh</span>
              </div>
              <div style={{ padding: 22 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', marginBottom: 4 }}>
                  <span style={{ color: 'var(--amber)' }}>$ </span><span style={{ color: 'var(--text2)' }}>whoami</span>
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--green)', marginBottom: 16 }}>
                  Tc. {p.name} — Electrical Engineer
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', marginBottom: 6 }}>
                  <span style={{ color: 'var(--amber)' }}>$ </span><span style={{ color: 'var(--text2)' }}>cat contact.json</span>
                </div>
                <pre style={{
                  fontFamily: 'var(--font-mono)', fontSize: '0.72rem',
                  color: 'var(--text2)', lineHeight: 1.9, margin: 0, whiteSpace: 'pre-wrap',
                }}>{`{
  "email": "${p.email}",
  "phone": "${p.phone}",
  "location": "${p.location}",
  "status": "open_to_work"
}`}</pre>
              </div>
            </div>

            {/* Contact cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { icon: <Mail size={15} />, label: 'Email', value: p.email, href: `mailto:${p.email}`, color: 'var(--amber)' },
                { icon: <Phone size={15} />, label: 'Phone', value: p.phone, href: `tel:${p.phone}`, color: 'var(--green)' },
                { icon: <MapPin size={15} />, label: 'Location', value: p.location, href: '', color: 'var(--cyan)' },
              ].filter(c => c.value).map((c, i) => (
                <a key={i} href={c.href || undefined}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    background: 'var(--surface)', border: '1px solid rgba(245,158,11,0.1)',
                    borderRadius: 8, padding: '12px 16px', textDecoration: 'none',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = c.color; (e.currentTarget as HTMLElement).style.background = 'rgba(245,158,11,0.04)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,158,11,0.1)'; (e.currentTarget as HTMLElement).style.background = 'var(--surface)'; }}
                >
                  <div style={{
                    width: 34, height: 34, borderRadius: 8, flexShrink: 0,
                    background: `${c.color}15`, border: `1px solid ${c.color}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: c.color,
                  }}>{c.icon}</div>
                  <div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--text2)', fontFamily: 'var(--font-mono)', marginBottom: 1 }}>{c.label}</div>
                    <div style={{ fontSize: '0.88rem', color: 'var(--text)', fontFamily: 'var(--font-body)' }}>{c.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* CTA + social */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{
              background: 'linear-gradient(135deg, rgba(245,158,11,0.07), rgba(34,197,94,0.03))',
              border: '1px solid rgba(245,158,11,0.2)',
              borderRadius: 14, padding: 32, textAlign: 'center', flex: 1,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16,
            }}>
              <div style={{
                width: 60, height: 60, borderRadius: 16,
                background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 24px rgba(245,158,11,0.15)',
              }}>
                <Terminal size={26} color="var(--amber)" />
              </div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', color: 'var(--text)', marginBottom: 8 }}>
                  Ready to Work?
                </h3>
                <p style={{ color: 'var(--text2)', fontSize: '0.88rem', lineHeight: 1.65, maxWidth: 260 }}>
                  Send an email and let&apos;s discuss your electrical engineering needs.
                </p>
              </div>
              <a href={`mailto:${p.email}`} style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'var(--amber)', color: '#080b0e',
                padding: '12px 28px', borderRadius: 8,
                textDecoration: 'none', fontFamily: 'var(--font-ui)',
                fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.05em',
                boxShadow: '0 4px 20px rgba(245,158,11,0.3)',
                transition: 'all 0.2s',
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 30px rgba(245,158,11,0.4)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'none'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(245,158,11,0.3)'; }}
              >
                <Send size={14} /> Send Email
              </a>
            </div>

            {/* Social links */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[
                { href: p.linkedin, icon: <Link2 size={18} />, label: 'LinkedIn' },
                { href: p.github, icon: <GitFork size={18} />, label: 'GitHub' },
              ].filter(s => s.href).map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  background: 'var(--surface)', border: '1px solid rgba(245,158,11,0.1)',
                  borderRadius: 8, padding: '14px 16px', textDecoration: 'none',
                  color: 'var(--text2)', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: '0.85rem',
                  transition: 'all 0.2s',
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,158,11,0.3)'; (e.currentTarget as HTMLElement).style.color = 'var(--amber)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,158,11,0.1)'; (e.currentTarget as HTMLElement).style.color = 'var(--text2)'; }}
                >{s.icon} {s.label}</a>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          marginTop: 60, paddingTop: 28, borderTop: '1px solid rgba(245,158,11,0.1)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10,
        }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text3)' }}>
            © {new Date().getFullYear()} Tc. {p.name}. Built with Next.js + MongoDB.
          </span>
          <a href="/admin" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text3)', textDecoration: 'none' }}>
            Admin
          </a>
        </div>
      </div>

      <style>{`@media(max-width:768px){.contact-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}
