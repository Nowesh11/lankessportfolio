'use client';
import { useState } from 'react';
import { Save, Upload, X, FileText, ImageIcon } from 'lucide-react';

function Field({ label, value, onChange, placeholder, type = 'text', multiline = false }: any) {
  const base: React.CSSProperties = {
    width: '100%', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(245,158,11,0.12)',
    borderRadius: 8, padding: '9px 12px', color: 'var(--text)',
    fontSize: '0.85rem', outline: 'none', transition: 'border-color 0.2s', fontFamily: 'var(--font-mono)',
  };
  return (
    <div>
      <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--text2)', marginBottom: 5, letterSpacing: '0.12em' }}>
        {label.toUpperCase()}
      </label>
      {multiline
        ? <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={3}
            style={{ ...base, resize: 'vertical' }}
            onFocus={e => e.target.style.borderColor = 'var(--amber)'}
            onBlur={e => e.target.style.borderColor = 'rgba(245,158,11,0.12)'} />
        : <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
            style={base}
            onFocus={e => e.target.style.borderColor = 'var(--amber)'}
            onBlur={e => e.target.style.borderColor = 'rgba(245,158,11,0.12)'} />
      }
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid rgba(245,158,11,0.1)', borderRadius: 12, padding: 22, marginBottom: 18 }}>
      <h3 style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: '0.9rem', color: 'var(--amber)', marginBottom: 18, letterSpacing: '0.06em' }}>
        {title}
      </h3>
      {children}
    </div>
  );
}

export default function ProfileTab({ portfolio, onSave }: { portfolio: any; onSave: (d: any) => void }) {
  const [form, setForm] = useState({
    name: portfolio.name || '', title: portfolio.title || '',
    tagline: portfolio.tagline || '', bio: portfolio.bio || '',
    email: portfolio.email || '', phone: portfolio.phone || '', location: portfolio.location || '',
    linkedin: portfolio.linkedin || '', github: portfolio.github || '',
    profileImage: portfolio.profileImage || '', profileImageType: portfolio.profileImageType || 'image/jpeg',
    resumeFile: portfolio.resumeFile || '', resumeFileName: portfolio.resumeFileName || 'resume.pdf',
    stats: portfolio.stats || [],
    mbot: portfolio.mbot || { certNo: '', field: '', issuedDate: '', expiryDate: '' },
  });

  const set = (key: string) => (val: any) => setForm(f => ({ ...f, [key]: val }));
  const setMbot = (key: string) => (val: string) => setForm(f => ({ ...f, mbot: { ...f.mbot, [key]: val } }));

  function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setForm(f => ({ ...f, profileImage: result.split(',')[1], profileImageType: file.type }));
    };
    reader.readAsDataURL(file);
  }

  function handleResumeUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm(f => ({ ...f, resumeFile: reader.result as string, resumeFileName: file.name }));
    reader.readAsDataURL(file);
  }

  function updateStat(i: number, key: string, val: string) {
    const s = [...form.stats]; s[i] = { ...s[i], [key]: val }; setForm(f => ({ ...f, stats: s }));
  }

  const btnStyle: React.CSSProperties = {
    display: 'flex', alignItems: 'center', gap: 8,
    background: 'var(--amber)', color: '#080b0e', border: 'none',
    padding: '10px 22px', borderRadius: 8, fontFamily: 'var(--font-ui)',
    fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.04em', cursor: 'pointer',
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.3rem', color: 'var(--text)', letterSpacing: '0.04em' }}>
          PROFILE SETTINGS
        </h2>
        <button onClick={() => onSave(form)} style={btnStyle}><Save size={14} /> Save</button>
      </div>

      {/* Image + Resume */}
      <Card title="⚡ Profile & Resume">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }} className="upload-grid">
          <div>
            <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--text2)', marginBottom: 8, letterSpacing: '0.12em' }}>PROFILE PICTURE</label>
            <div style={{ border: '2px dashed rgba(245,158,11,0.2)', borderRadius: 10, padding: 18, textAlign: 'center', background: 'rgba(0,0,0,0.2)' }}>
              {form.profileImage ? (
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  <img src={`data:${form.profileImageType};base64,${form.profileImage}`} alt="Profile" style={{ width: 90, height: 90, borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(245,158,11,0.3)' }} />
                  <button onClick={() => setForm(f => ({ ...f, profileImage: '', profileImageType: 'image/jpeg' }))} style={{ position: 'absolute', top: -5, right: -5, width: 20, height: 20, borderRadius: '50%', background: '#ef4444', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}><X size={9} /></button>
                </div>
              ) : (
                <div style={{ marginBottom: 10 }}><ImageIcon size={28} color="var(--text3)" style={{ marginBottom: 6 }} /><div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text2)' }}>No image</div></div>
              )}
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 5, marginTop: 10, background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.25)', color: 'var(--amber)', padding: '6px 12px', borderRadius: 6, fontFamily: 'var(--font-mono)', fontSize: '0.68rem', cursor: 'pointer' }}>
                <Upload size={11} /> Upload
                <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
              </label>
            </div>
          </div>
          <div>
            <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--text2)', marginBottom: 8, letterSpacing: '0.12em' }}>RESUME (PDF)</label>
            <div style={{ border: '2px dashed rgba(245,158,11,0.2)', borderRadius: 10, padding: 18, textAlign: 'center', background: 'rgba(0,0,0,0.2)' }}>
              <FileText size={28} color={form.resumeFile ? 'var(--amber)' : 'var(--text3)'} style={{ marginBottom: 6 }} />
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: form.resumeFile ? 'var(--amber)' : 'var(--text2)', marginBottom: 10 }}>
                {form.resumeFile ? form.resumeFileName : 'No resume'}
              </div>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.25)', color: 'var(--green)', padding: '6px 12px', borderRadius: 6, fontFamily: 'var(--font-mono)', fontSize: '0.68rem', cursor: 'pointer' }}>
                <Upload size={11} /> Upload PDF
                <input type="file" accept=".pdf" onChange={handleResumeUpload} style={{ display: 'none' }} />
              </label>
            </div>
          </div>
        </div>
      </Card>

      {/* Basic Info */}
      <Card title="👤 Basic Information">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Full Name" value={form.name} onChange={set('name')} placeholder="Your Name" />
          <Field label="Title" value={form.title} onChange={set('title')} placeholder="Charge Man A0" />
          <div style={{ gridColumn: '1/-1' }}><Field label="Tagline" value={form.tagline} onChange={set('tagline')} placeholder="Certified EE Professional" /></div>
          <div style={{ gridColumn: '1/-1' }}><Field label="Bio" value={form.bio} onChange={set('bio')} placeholder="Professional summary..." multiline /></div>
        </div>
      </Card>

      {/* Contact */}
      <Card title="📬 Contact Information">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Email" value={form.email} onChange={set('email')} placeholder="you@email.com" type="email" />
          <Field label="Phone" value={form.phone} onChange={set('phone')} placeholder="014-XXXXXXX" />
          <div style={{ gridColumn: '1/-1' }}><Field label="Location" value={form.location} onChange={set('location')} placeholder="Penang, Malaysia" /></div>
          <Field label="LinkedIn URL" value={form.linkedin} onChange={set('linkedin')} placeholder="https://linkedin.com/in/..." />
          <Field label="GitHub URL" value={form.github} onChange={set('github')} placeholder="https://github.com/..." />
        </div>
      </Card>

      {/* MBOT */}
      <Card title="🛡️ MBOT Certification">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Certificate No." value={form.mbot.certNo} onChange={setMbot('certNo')} placeholder="CT24110064" />
          <div style={{ gridColumn: '1/-1' }}><Field label="Field" value={form.mbot.field} onChange={setMbot('field')} placeholder="Malaysia Electrical & Electronics Technology (EE)" /></div>
          <Field label="Issue Date" value={form.mbot.issuedDate} onChange={setMbot('issuedDate')} placeholder="13 NOVEMBER 2024" />
          <Field label="Expiry Date" value={form.mbot.expiryDate} onChange={setMbot('expiryDate')} placeholder="12 NOVEMBER 2025" />
        </div>
      </Card>

      {/* Stats */}
      <Card title="📊 Statistics">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 10, marginBottom: 12 }}>
          {form.stats.map((s: any, i: number) => (
            <div key={i} style={{ background: 'rgba(0,0,0,0.25)', border: '1px solid rgba(245,158,11,0.1)', borderRadius: 10, padding: 12, position: 'relative' }}>
              <button onClick={() => setForm(f => ({ ...f, stats: f.stats.filter((_: any, j: number) => j !== i) }))}
                style={{ position: 'absolute', top: 6, right: 6, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text2)' }}>
                <X size={11} />
              </button>
              <input value={s.value} onChange={e => updateStat(i, 'value', e.target.value)}
                style={{ width: '100%', background: 'transparent', border: 'none', color: 'var(--amber)', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.4rem', outline: 'none', marginBottom: 4 }} />
              <input value={s.label} onChange={e => updateStat(i, 'label', e.target.value)}
                style={{ width: '100%', background: 'transparent', border: 'none', color: 'var(--text2)', fontFamily: 'var(--font-mono)', fontSize: '0.65rem', outline: 'none' }} />
            </div>
          ))}
        </div>
        <button onClick={() => setForm(f => ({ ...f, stats: [...f.stats, { label: 'New Stat', value: '0+' }] }))}
          style={{ background: 'transparent', border: '1px dashed rgba(245,158,11,0.2)', color: 'var(--text2)', padding: '7px 16px', borderRadius: 6, fontFamily: 'var(--font-mono)', fontSize: '0.72rem', cursor: 'pointer' }}>
          + Add Stat
        </button>
      </Card>

      <div style={{ textAlign: 'right' }}>
        <button onClick={() => onSave(form)} style={btnStyle}><Save size={14} /> Save All Changes</button>
      </div>
      <style>{`@media(max-width:600px){.upload-grid{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
