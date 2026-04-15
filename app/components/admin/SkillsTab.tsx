'use client';
import { useState } from 'react';
import { Save, Plus, X } from 'lucide-react';

const colors = ['var(--amber)', 'var(--green)', '#06b6d4', '#a855f7', '#f97316', '#ec4899'];

export default function SkillsTab({ portfolio, onSave }: { portfolio: any; onSave: (d: any) => void }) {
  const [skills, setSkills] = useState<{ category: string; items: string[] }[]>(portfolio.skills || []);
  const [newItem, setNewItem] = useState<Record<number, string>>({});

  function updateCategory(i: number, val: string) {
    const s = [...skills]; s[i] = { ...s[i], category: val }; setSkills(s);
  }
  function addItem(i: number) {
    const val = (newItem[i] || '').trim(); if (!val) return;
    const s = [...skills]; s[i] = { ...s[i], items: [...s[i].items, val] }; setSkills(s);
    setNewItem(n => ({ ...n, [i]: '' }));
  }
  function removeItem(ci: number, ii: number) {
    const s = [...skills]; s[ci] = { ...s[ci], items: s[ci].items.filter((_, j) => j !== ii) }; setSkills(s);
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
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.3rem', color: 'var(--text)', letterSpacing: '0.04em' }}>SKILLS & TECHNOLOGIES</h2>
        <button onClick={() => onSave({ skills })} style={btnBase}><Save size={14} /> Save</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16, marginBottom: 20 }}>
        {skills.map((cat, i) => {
          const color = colors[i % colors.length];
          return (
            <div key={i} style={{ background: 'var(--surface)', border: `1px solid ${color}25`, borderRadius: 12, padding: 18, position: 'relative' }}>
              <button onClick={() => setSkills(s => s.filter((_, j) => j !== i))}
                style={{ position: 'absolute', top: 10, right: 10, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#ef4444', borderRadius: 5, padding: '3px 6px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                <X size={10} />
              </button>
              <div style={{ marginBottom: 12, paddingRight: 30 }}>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text2)', marginBottom: 4, letterSpacing: '0.12em' }}>CATEGORY</label>
                <input value={cat.category} onChange={e => updateCategory(i, e.target.value)}
                  style={{ width: '100%', background: 'rgba(0,0,0,0.3)', border: `1px solid ${color}30`, borderRadius: 6, padding: '7px 10px', color, fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: '0.9rem', outline: 'none' }} />
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 10 }}>
                {cat.items.map((item, j) => (
                  <span key={j} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: `${color}12`, border: `1px solid ${color}25`, color, padding: '2px 8px 2px 10px', borderRadius: 4, fontSize: '0.7rem', fontFamily: 'var(--font-mono)' }}>
                    {item}
                    <button onClick={() => removeItem(i, j)} style={{ background: 'none', border: 'none', cursor: 'pointer', color, opacity: 0.6, padding: 0, display: 'flex' }}><X size={8} /></button>
                  </span>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <input value={newItem[i] || ''} onChange={e => setNewItem(n => ({ ...n, [i]: e.target.value }))}
                  onKeyDown={e => e.key === 'Enter' && addItem(i)} placeholder="Add skill..."
                  style={{ flex: 1, background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(245,158,11,0.1)', borderRadius: 6, padding: '6px 10px', color: 'var(--text)', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', outline: 'none' }}
                  onFocus={e => e.target.style.borderColor = color}
                  onBlur={e => e.target.style.borderColor = 'rgba(245,158,11,0.1)'}
                />
                <button onClick={() => addItem(i)} style={{ background: `${color}18`, border: `1px solid ${color}30`, color, borderRadius: 6, padding: '6px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                  <Plus size={12} />
                </button>
              </div>
            </div>
          );
        })}

        {/* Add category */}
        <button onClick={() => setSkills(s => [...s, { category: 'New Category', items: [] }])}
          style={{ background: 'transparent', border: '2px dashed rgba(245,158,11,0.15)', borderRadius: 12, padding: 18, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, minHeight: 120, transition: 'border-color 0.2s' }}
          onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,158,11,0.35)'}
          onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,158,11,0.15)'}
        >
          <Plus size={22} color="var(--text3)" />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text2)' }}>Add Category</span>
        </button>
      </div>

      <div style={{ textAlign: 'right' }}>
        <button onClick={() => onSave({ skills })} style={btnBase}><Save size={14} /> Save All</button>
      </div>
    </div>
  );
}
