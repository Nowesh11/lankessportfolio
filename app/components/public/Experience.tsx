'use client';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';

interface Exp { company: string; role: string; duration: string; description: string; }
interface Edu { institution: string; degree: string; year: string; cgpa?: string; }

export default function Experience({ experience, education }: { experience: Exp[]; education: Edu[] }) {
  if (!experience.length && !education.length) return null;

  return (
    <section id="experience" style={{ padding: '100px 0', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(245,158,11,0.3), transparent)' }} />
      <div style={{ position: 'absolute', top: '40%', right: 0, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,0.03) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <div style={{ marginBottom: 56 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <div style={{ width: 3, height: 24, background: 'var(--amber)', borderRadius: 2 }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--amber)', letterSpacing: '0.2em' }}>CAREER TIMELINE</span>
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: 'var(--text)' }}>
            Experience &amp; <span style={{ color: 'var(--amber)' }}>Education</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: experience.length && education.length ? '1fr 1fr' : '1fr', gap: 60 }} className="exp-grid">

          {/* Experience column */}
          {experience.length > 0 && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 32 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8, background: 'rgba(245,158,11,0.1)',
                  border: '1px solid rgba(245,158,11,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Briefcase size={15} color="var(--amber)" />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--text)', letterSpacing: '0.05em' }}>
                  WORK HISTORY
                </h3>
              </div>

              <div style={{ position: 'relative' }}>
                {/* Timeline line */}
                <div style={{
                  position: 'absolute', left: 7, top: 10, bottom: 0, width: 1,
                  background: 'linear-gradient(180deg, rgba(245,158,11,0.5), transparent)',
                }} />

                {experience.map((exp, i) => (
                  <div key={i} style={{ paddingLeft: 28, marginBottom: 28, position: 'relative' }}>
                    {/* Node dot */}
                    <div style={{
                      position: 'absolute', left: 0, top: 10,
                      width: 15, height: 15, borderRadius: '50%',
                      background: 'var(--bg)', border: '2px solid var(--amber)',
                      boxShadow: '0 0 8px rgba(245,158,11,0.4)',
                    }} />

                    <div style={{
                      background: 'var(--surface)', border: '1px solid rgba(245,158,11,0.1)',
                      borderRadius: 10, padding: '16px 18px',
                      transition: 'border-color 0.2s, box-shadow 0.2s',
                    }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,158,11,0.35)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(245,158,11,0.08)'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,158,11,0.1)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 6, marginBottom: 4 }}>
                        <div>
                          <h4 style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)', marginBottom: 2 }}>
                            {exp.role}
                          </h4>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--amber)' }}>
                            {exp.company}
                          </span>
                        </div>
                        <div style={{
                          display: 'flex', alignItems: 'center', gap: 4,
                          background: 'rgba(245,158,11,0.07)', border: '1px solid rgba(245,158,11,0.18)',
                          borderRadius: 4, padding: '2px 8px',
                          fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text2)',
                        }}>
                          <Calendar size={8} /> {exp.duration}
                        </div>
                      </div>
                      {exp.description && (
                        <p style={{ fontSize: '0.82rem', color: 'var(--text2)', lineHeight: 1.65, marginTop: 8 }}>
                          {exp.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education column */}
          {education.length > 0 && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 32 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8, background: 'rgba(34,197,94,0.1)',
                  border: '1px solid rgba(34,197,94,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <GraduationCap size={15} color="var(--green)" />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--text)', letterSpacing: '0.05em' }}>
                  EDUCATION
                </h3>
              </div>

              <div style={{ position: 'relative' }}>
                <div style={{
                  position: 'absolute', left: 7, top: 10, bottom: 0, width: 1,
                  background: 'linear-gradient(180deg, rgba(34,197,94,0.5), transparent)',
                }} />

                {education.map((edu, i) => (
                  <div key={i} style={{ paddingLeft: 28, marginBottom: 24, position: 'relative' }}>
                    <div style={{
                      position: 'absolute', left: 0, top: 10,
                      width: 15, height: 15, borderRadius: '50%',
                      background: 'var(--bg)', border: '2px solid var(--green)',
                      boxShadow: '0 0 8px rgba(34,197,94,0.4)',
                    }} />

                    <div style={{
                      background: 'var(--surface)', border: '1px solid rgba(34,197,94,0.1)',
                      borderRadius: 10, padding: '16px 18px',
                      transition: 'border-color 0.2s, box-shadow 0.2s',
                    }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(34,197,94,0.35)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(34,197,94,0.08)'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(34,197,94,0.1)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 6 }}>
                        <div>
                          <h4 style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)', marginBottom: 2 }}>
                            {edu.degree}
                          </h4>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--green)' }}>
                            {edu.institution}
                          </span>
                        </div>
                        <div style={{
                          display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4,
                        }}>
                          <div style={{
                            display: 'flex', alignItems: 'center', gap: 4,
                            background: 'rgba(34,197,94,0.07)', border: '1px solid rgba(34,197,94,0.18)',
                            borderRadius: 4, padding: '2px 8px',
                            fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text2)',
                          }}>
                            <Calendar size={8} /> {edu.year}
                          </div>
                          {edu.cgpa && (
                            <div style={{
                              background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.25)',
                              borderRadius: 4, padding: '2px 8px',
                              fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--amber)',
                            }}>
                              CGPA: {edu.cgpa}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`@media(max-width:768px){.exp-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}
