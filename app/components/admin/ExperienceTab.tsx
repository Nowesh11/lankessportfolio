'use client';
import { useState } from 'react';
import { Save, Plus, X, Briefcase, GraduationCap } from 'lucide-react';

function Field({ label, value, onChange, placeholder, multiline = false }: any) {
  const base: React.CSSProperties = {
    width: '100%', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(245,158,11,0.1)',
    borderRadius: 7, padding: '8px 10px', color: 'var(--text)',
    fontSize: '0.83rem', outline: 'none', transition: 'border-color 0.2s', fontFamily: 'var(--font-mono)',
  };
  return (
    <div>
      <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text2)', marginBottom: 4, letterSpacing: '0.1em' }}>
        {label.toUpperCase()}
      </label>
      {multiline
        ? <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={2} style={{ ...base, resize: 'vertical' }}
            onFocus={e => e.target.style.borderColor = 'var(--amber)'} onBlur={e => e.target.style.borderColor = 'rgba(245,158,11,0.1)'} />
        : <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={base}
            onFocus={e => e.target.style.borderColor = 'var(--amber)'} onBlur={e => e.target.style.borderColor = 'rgba(245,158,11,0.1)'} />
      }
    </div>
  );
}

export default function ExperienceTab({ portfolio, onSave }: { portfolio: any; onSave: (d: any) => void }) {
  const [experience, setExperience] = useState<any[]>(portfolio.experience || []);
  const [education, setEducation] = useState<any[]>(portfolio.education || []);

  function updateExp(i: number, key: string, val: string) {
    const e = [...experience]; e[i] = { ...e[i], [key]: val }; setExperience(e);
  }
  function updateEdu(i: number, key: string, val: string) {
    const e = [...education]; e[i] = { ...e[i], [key]: val }; setEducation(e);
  }

  const btnBase: React.CSSProperties = {
    display: 'flex', alignItems: 'center', gap: 8,
    background: 'var(--amber)', color: '#080b0e', border: 'none',
    padding: '10px 22px', borderRadius: 8, fontFamily: 'var(--font-ui)',
    fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer',
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.3rem', color: 'var(--text)', letterSpacing: '0.04em' }}>EXPERIENCE & EDUCATION</h2>
        <button onClick={() => onSave({ experience, education })} style={btnBase}><Save size={14} /> Save All</button>
      </div>

      {/* Experience */}
      <div style={{ background: 'var(--surface)', border: '1px solid rgba(245,158,11,0.1)', borderRadius: 12, padding: 20, marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Briefcase size={16} color="var(--amber)" />
            <h3 style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', letterSpacing: '0.04em' }}>WORK EXPERIENCE</h3>
          </div>
          <button onClick={() => setExperience(e => [...e, { company: '', role: '', duration: '', description: '' }])}
            style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.25)', color: 'var(--amber)', borderRadius: 7, padding: '6px 12px', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', cursor: 'pointer' }}>
            <Plus size={11} /> Add
          </button>
        </div>

        {experience.length === 0 && (
          <div style={{ textAlign: 'center', padding: '24px 0', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text3)' }}>
            No experience added. Click &quot;Add&quot; to get started.
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {experience.map((exp, i) => (
            <div key={i} style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(245,158,11,0.08)', borderRadius: 10, padding: 16, position: 'relative' }}>
              <button onClick={() => setExperience(e => e.filter((_, j) => j !== i))}
                style={{ position: 'absolute', top: 10, right: 10, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#ef4444', borderRadius: 5, padding: '3px 6px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                <X size={10} />
              </button>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, paddingRight: 36, marginBottom: 10 }}>
                <Field label="Role / Position" value={exp.role} onChange={(v: string) => updateExp(i, 'role', v)} placeholder="Charge Man A0" />
                <Field label="Company" value={exp.company} onChange={(v: string) => updateExp(i, 'company', v)} placeholder="Boston Scientific" />
                <Field label="Duration" value={exp.duration} onChange={(v: string) => updateExp(i, 'duration', v)} placeholder="March 2025 – Present" />
              </div>
              <Field label="Description" value={exp.description} onChange={(v: string) => updateExp(i, 'description', v)} placeholder="What you did..." multiline />
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div style={{ background: 'var(--surface)', border: '1px solid rgba(34,197,94,0.1)', borderRadius: 12, padding: 20, marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <GraduationCap size={16} color="var(--green)" />
            <h3 style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', letterSpacing: '0.04em' }}>EDUCATION</h3>
          </div>
          <button onClick={() => setEducation(e => [...e, { institution: '', degree: '', year: '', cgpa: '' }])}
            style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.25)', color: 'var(--green)', borderRadius: 7, padding: '6px 12px', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', cursor: 'pointer' }}>
            <Plus size={11} /> Add
          </button>
        </div>

        {education.length === 0 && (
          <div style={{ textAlign: 'center', padding: '24px 0', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text3)' }}>No education added yet.</div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {education.map((edu, i) => (
            <div key={i} style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(34,197,94,0.08)', borderRadius: 10, padding: 16, position: 'relative' }}>
              <button onClick={() => setEducation(e => e.filter((_, j) => j !== i))}
                style={{ position: 'absolute', top: 10, right: 10, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#ef4444', borderRadius: 5, padding: '3px 6px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                <X size={10} />
              </button>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, paddingRight: 36 }}>
                <Field label="Degree / Course" value={edu.degree} onChange={(v: string) => updateEdu(i, 'degree', v)} placeholder="Diploma in Electrical Engineering" />
                <Field label="Institution" value={edu.institution} onChange={(v: string) => updateEdu(i, 'institution', v)} placeholder="Politeknik TSB" />
                <Field label="Year" value={edu.year} onChange={(v: string) => updateEdu(i, 'year', v)} placeholder="2017 – 2020" />
                <Field label="CGPA" value={edu.cgpa || ''} onChange={(v: string) => updateEdu(i, 'cgpa', v)} placeholder="3.67" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ textAlign: 'right' }}>
        <button onClick={() => onSave({ experience, education })} style={btnBase}><Save size={14} /> Save All Changes</button>
      </div>
    </div>
  );
}
