'use client';
import { useState, useEffect } from 'react';
import { Save, Plus, X, Upload, Award, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

function Field({ label, value, onChange, placeholder }: any) {
  return (
    <div>
      <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text2)', marginBottom: 4, letterSpacing: '0.1em' }}>{label.toUpperCase()}</label>
      <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{ width: '100%', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(245,158,11,0.1)', borderRadius: 7, padding: '7px 10px', color: 'var(--text)', fontSize: '0.82rem', outline: 'none', transition: 'border-color 0.2s', fontFamily: 'var(--font-mono)' }}
        onFocus={e => e.target.style.borderColor = 'var(--amber)'} onBlur={e => e.target.style.borderColor = 'rgba(245,158,11,0.1)'} />
    </div>
  );
}

export default function CertificatesTab({ portfolio, onSave }: { portfolio: any; onSave: (d: any) => void }) {
  const [dbCerts, setDbCerts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [portfolioCerts, setPortfolioCerts] = useState<any[]>(portfolio.certifications || []);

  useEffect(() => { fetchCerts(); }, []);

  async function fetchCerts() {
    setLoading(true);
    const res = await fetch('/api/certificates');
    const data = await res.json();
    setDbCerts(Array.isArray(data) ? data : []);
    setLoading(false);
  }

  async function addCert() {
    const id = toast.loading('Creating...');
    try {
      const res = await fetch('/api/certificates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: 'New Certificate', issuer: '', date: '' }),
      });
      const data = await res.json();
      setDbCerts(c => [data, ...c]);
      toast.success('Certificate added!', { id });
    } catch { toast.error('Failed', { id }); }
  }

  async function updateCert(certId: string, updates: any) {
    const id = toast.loading('Saving...');
    try {
      const res = await fetch(`/api/certificates/${certId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      const data = await res.json();
      setDbCerts(c => c.map(x => x._id === certId ? data : x));
      toast.success('Saved!', { id });
    } catch { toast.error('Failed', { id }); }
  }

  async function deleteCert(certId: string) {
    if (!confirm('Delete this certificate?')) return;
    const id = toast.loading('Deleting...');
    try {
      await fetch(`/api/certificates/${certId}`, { method: 'DELETE' });
      setDbCerts(c => c.filter(x => x._id !== certId));
      toast.success('Deleted!', { id });
    } catch { toast.error('Failed', { id }); }
  }

  function handleImageUpload(certId: string, e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setDbCerts(c => c.map(x => x._id === certId ? { ...x, image: result.split(',')[1], imageType: file.type } : x));
    };
    reader.readAsDataURL(file);
  }

  function updatePortfolioCert(i: number, key: string, val: string) {
    const c = [...portfolioCerts]; c[i] = { ...c[i], [key]: val }; setPortfolioCerts(c);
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
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.3rem', color: 'var(--text)', letterSpacing: '0.04em' }}>CERTIFICATES</h2>
        <button onClick={() => onSave({ certifications: portfolioCerts })} style={btnBase}><Save size={14} /> Save Courses</button>
      </div>

      {/* Certificate image uploads */}
      <div style={{ background: 'var(--surface)', border: '1px solid rgba(245,158,11,0.1)', borderRadius: 12, padding: 20, marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h3 style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', letterSpacing: '0.04em' }}>CERTIFICATE IMAGES</h3>
          <button onClick={addCert} style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.25)', color: 'var(--amber)', borderRadius: 7, padding: '6px 12px', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', cursor: 'pointer' }}>
            <Plus size={11} /> Add Certificate
          </button>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '24px 0' }}>
            <Loader2 size={24} color="var(--amber)" style={{ animation: 'spin 1s linear infinite' }} />
          </div>
        ) : dbCerts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '24px 0', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text3)' }}>
            No certificates yet. Click &quot;Add Certificate&quot; to upload your Charge Man cert and others.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {dbCerts.map((cert) => (
              <div key={cert._id} style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(245,158,11,0.08)', borderRadius: 10, padding: 16, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                {/* Image preview */}
                <div style={{ width: 120, flexShrink: 0 }}>
                  <div style={{
                    width: 120, height: 90, borderRadius: 8, overflow: 'hidden',
                    background: '#0d1117', border: '1px solid rgba(245,158,11,0.15)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8,
                  }}>
                    {cert.image
                      ? <img src={`data:${cert.imageType || 'image/jpeg'};base64,${cert.image}`} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      : <Award size={28} color="var(--text3)" />
                    }
                  </div>
                  <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)', color: 'var(--amber)', padding: '5px 8px', borderRadius: 6, fontFamily: 'var(--font-mono)', fontSize: '0.62rem', cursor: 'pointer' }}>
                    <Upload size={10} /> {cert.image ? 'Replace' : 'Upload'}
                    <input type="file" accept="image/*,application/pdf" onChange={e => handleImageUpload(cert._id, e)} style={{ display: 'none' }} />
                  </label>
                </div>

                {/* Fields */}
                <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <div style={{ gridColumn: '1/-1' }}>
                    <Field label="Title" value={cert.title} onChange={(v: string) => setDbCerts(c => c.map(x => x._id === cert._id ? { ...x, title: v } : x))} placeholder="Certificate Title" />
                  </div>
                  <Field label="Issuer" value={cert.issuer} onChange={(v: string) => setDbCerts(c => c.map(x => x._id === cert._id ? { ...x, issuer: v } : x))} placeholder="Issuing body" />
                  <Field label="Date" value={cert.date} onChange={(v: string) => setDbCerts(c => c.map(x => x._id === cert._id ? { ...x, date: v } : x))} placeholder="November 2024" />
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, justifyContent: 'flex-start' }}>
                  <button onClick={() => updateCert(cert._id, cert)} style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.25)', color: 'var(--green)', borderRadius: 6, padding: '6px 10px', cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: '0.68rem', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Save size={11} /> Save
                  </button>
                  <button onClick={() => deleteCert(cert._id)} style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#ef4444', borderRadius: 6, padding: '6px 10px', cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: '0.68rem', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <X size={11} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Portfolio course certifications */}
      <div style={{ background: 'var(--surface)', border: '1px solid rgba(34,197,94,0.1)', borderRadius: 12, padding: 20, marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h3 style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', letterSpacing: '0.04em' }}>PROFESSIONAL COURSES</h3>
          <button onClick={() => setPortfolioCerts(c => [...c, { title: '', issuer: '', date: '' }])}
            style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.25)', color: 'var(--green)', borderRadius: 7, padding: '6px 12px', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', cursor: 'pointer' }}>
            <Plus size={11} /> Add Course
          </button>
        </div>

        {portfolioCerts.length === 0 && (
          <div style={{ textAlign: 'center', padding: '20px 0', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text3)' }}>No courses added yet.</div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {portfolioCerts.map((cert, i) => (
            <div key={i} style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(34,197,94,0.08)', borderRadius: 10, padding: 14, position: 'relative' }}>
              <button onClick={() => setPortfolioCerts(c => c.filter((_, j) => j !== i))}
                style={{ position: 'absolute', top: 8, right: 8, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#ef4444', borderRadius: 5, padding: '3px 6px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                <X size={10} />
              </button>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 10, paddingRight: 36 }}>
                <Field label="Title" value={cert.title} onChange={(v: string) => updatePortfolioCert(i, 'title', v)} placeholder="Course/Certificate name" />
                <Field label="Issuer" value={cert.issuer} onChange={(v: string) => updatePortfolioCert(i, 'issuer', v)} placeholder="Issuing body" />
                <Field label="Date" value={cert.date} onChange={(v: string) => updatePortfolioCert(i, 'date', v)} placeholder="March 2017" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ textAlign: 'right' }}>
        <button onClick={() => onSave({ certifications: portfolioCerts })} style={btnBase}><Save size={14} /> Save All Courses</button>
      </div>
      <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
