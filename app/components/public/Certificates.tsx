'use client';
import { useState } from 'react';
import { Award, X, ZoomIn, Shield, Calendar } from 'lucide-react';

interface DbCert { _id: string; title: string; issuer: string; date: string; description?: string; image?: string; imageType?: string; }
interface PortfolioCert { title: string; issuer: string; date: string; }

interface Props {
  certificates: DbCert[];
  portfolioCerts: PortfolioCert[];
}

export default function Certificates({ certificates, portfolioCerts }: Props) {
  const [lightbox, setLightbox] = useState<DbCert | null>(null);

  const safeCerts = Array.isArray(certificates) ? certificates : [];
  const safePCerts = Array.isArray(portfolioCerts) ? portfolioCerts : [];
  const hasImages = safeCerts.filter(c => c.image);

  return (
    <section id="certificates" style={{ padding: '100px 0', background: 'rgba(13,17,23,0.6)', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(245,158,11,0.3), transparent)' }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <div style={{ marginBottom: 56 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <div style={{ width: 3, height: 24, background: 'var(--amber)', borderRadius: 2 }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--amber)', letterSpacing: '0.2em' }}>QUALIFICATIONS</span>
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: 'var(--text)' }}>
            Licences &amp; <span style={{ color: 'var(--amber)' }}>Certificates</span>
          </h2>
        </div>

        {/* MBOT Feature Card */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(245,158,11,0.08), rgba(34,197,94,0.04))',
          border: '1px solid rgba(245,158,11,0.3)', borderRadius: 14,
          padding: '28px 32px', marginBottom: 40,
          display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap',
          boxShadow: '0 0 40px rgba(245,158,11,0.06)',
        }}>
          <div style={{
            width: 64, height: 64, borderRadius: '50%', flexShrink: 0,
            background: 'rgba(245,158,11,0.12)', border: '2px solid rgba(245,158,11,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 24px rgba(245,158,11,0.2)',
          }}>
            <Shield size={30} color="var(--amber)" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--green)', letterSpacing: '0.15em', marginBottom: 4 }}>
              AKTIF — LEMBAGA TEKNOLOGIS MALAYSIA
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', color: 'var(--amber)', marginBottom: 4 }}>
              Juruteknik Bertauliah — CT24110064
            </h3>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text2)' }}>
              Malaysia Electrical &amp; Electronics Technology (EE) · Registered: 13 Nov 2024
            </p>
          </div>
          <div style={{
            background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)',
            borderRadius: 6, padding: '8px 14px', textAlign: 'center',
          }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text2)' }}>EXPIRES</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', color: 'var(--green)' }}>12 NOV 2025</div>
          </div>
        </div>

        {/* Certificate images gallery */}
        {hasImages.length > 0 && (
          <div style={{ marginBottom: 48 }}>
            <h3 style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: '1rem', color: 'var(--text2)', marginBottom: 20, letterSpacing: '0.08em' }}>
              CERTIFICATE GALLERY
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
              {hasImages.map((cert) => (
                <div key={cert._id}
                  onClick={() => setLightbox(cert)}
                  style={{
                    background: 'var(--surface)', border: '1px solid rgba(245,158,11,0.12)',
                    borderRadius: 10, overflow: 'hidden', cursor: 'pointer',
                    transition: 'all 0.3s',
                    position: 'relative',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,158,11,0.4)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(245,158,11,0.12)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,158,11,0.12)'; (e.currentTarget as HTMLElement).style.transform = 'none'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
                >
                  <div style={{ height: 160, overflow: 'hidden', position: 'relative', background: '#0d1117' }}>
                    <img
                      src={`data:${cert.imageType || 'image/jpeg'};base64,${cert.image}`}
                      alt={cert.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
                    />
                    <div style={{
                      position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      opacity: 0, transition: 'opacity 0.2s',
                    }} className="cert-overlay">
                      <ZoomIn size={28} color="var(--amber)" />
                    </div>
                  </div>
                  <div style={{ padding: '12px 14px' }}>
                    <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: '0.82rem', color: 'var(--text)', marginBottom: 4 }}>{cert.title}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--amber)' }}>{cert.issuer}</div>
                    {cert.date && <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text3)', marginTop: 4 }}>{cert.date}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Course certificates list */}
        {safePCerts.length > 0 && (
          <div>
            <h3 style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: '1rem', color: 'var(--text2)', marginBottom: 20, letterSpacing: '0.08em' }}>
              PROFESSIONAL COURSES
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 12 }}>
              {safePCerts.map((cert, i) => (
                <div key={i} style={{
                  background: 'var(--surface)', border: '1px solid rgba(245,158,11,0.1)',
                  borderRadius: 10, padding: '16px 18px',
                  display: 'flex', alignItems: 'flex-start', gap: 12,
                  transition: 'border-color 0.2s',
                }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,158,11,0.3)'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,158,11,0.1)'}
                >
                  <div style={{
                    width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                    background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.25)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Award size={14} color="var(--amber)" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text)', marginBottom: 3 }}>
                      {cert.title}
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--amber)', marginBottom: 2 }}>
                      {cert.issuer}
                    </div>
                    {cert.date && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text3)' }}>
                        <Calendar size={8} /> {cert.date}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.92)',
            zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 20, backdropFilter: 'blur(8px)',
          }}
        >
          <div onClick={e => e.stopPropagation()} style={{
            background: 'var(--surface)', border: '1px solid rgba(245,158,11,0.3)',
            borderRadius: 14, overflow: 'hidden', maxWidth: 800, width: '100%',
            maxHeight: '90vh', display: 'flex', flexDirection: 'column',
          }}>
            <div style={{
              padding: '14px 18px', borderBottom: '1px solid rgba(245,158,11,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div>
                <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, color: 'var(--text)', fontSize: '0.95rem' }}>{lightbox.title}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--amber)' }}>{lightbox.issuer} · {lightbox.date}</div>
              </div>
              <button onClick={() => setLightbox(null)} style={{
                background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
                color: '#ef4444', borderRadius: 6, padding: '6px 10px',
                display: 'flex', alignItems: 'center',
              }}><X size={14} /></button>
            </div>
            <div style={{ flex: 1, overflow: 'auto', background: '#0d1117', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
              <img
                src={`data:${lightbox.imageType || 'image/jpeg'};base64,${lightbox.image}`}
                alt={lightbox.title}
                style={{ maxWidth: '100%', maxHeight: '70vh', objectFit: 'contain', borderRadius: 8 }}
              />
            </div>
          </div>
        </div>
      )}

      <style>{`.cert-overlay:hover{opacity:1!important}`}</style>
    </section>
  );
}