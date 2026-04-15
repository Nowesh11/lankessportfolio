'use client';
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';
import toast from 'react-hot-toast';
import { User, Briefcase, Award, Settings, LogOut, Zap, Home, ChevronRight, Loader2, Menu } from 'lucide-react';
import ProfileTab from '@/app/components/admin/ProfileTab';
import SkillsTab from '@/app/components/admin/SkillsTab';
import ExperienceTab from '@/app/components/admin/ExperienceTab';
import CertificatesTab from '@/app/components/admin/CertificatesTab';

const tabs = [
  { id: 'profile', label: 'Profile', icon: <User size={15} /> },
  { id: 'skills', label: 'Skills', icon: <Settings size={15} /> },
  { id: 'experience', label: 'Experience', icon: <Briefcase size={15} /> },
  { id: 'certificates', label: 'Certificates', icon: <Award size={15} /> },
];

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('profile');
  const [portfolio, setPortfolio] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => { if (status === 'unauthenticated') router.push('/admin/login'); }, [status, router]);
  useEffect(() => { if (status === 'authenticated') fetchPortfolio(); }, [status]);

  async function fetchPortfolio() {
    setLoading(true);
    const res = await fetch('/api/portfolio');
    const data = await res.json();
    setPortfolio(data);
    setLoading(false);
  }

  async function savePortfolio(updates: any) {
    const id = toast.loading('Saving...');
    try {
      const res = await fetch('/api/portfolio', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setPortfolio(data);
      toast.success('Saved!', { id });
    } catch { toast.error('Failed to save', { id }); }
  }

  const sidebarStyle: React.CSSProperties = {
    width: 220, flexShrink: 0, background: 'rgba(8,11,14,0.98)',
    borderRight: '1px solid rgba(245,158,11,0.12)', display: 'flex', flexDirection: 'column',
    position: 'fixed', top: 0, bottom: 0, left: 0, zIndex: 50,
    transition: 'transform 0.3s',
  };

  if (status === 'loading' || loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
        <div style={{ textAlign: 'center' }}>
          <Loader2 size={32} color="var(--amber)" style={{ animation: 'spin 1s linear infinite', marginBottom: 12 }} />
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text2)' }}>Loading dashboard...</div>
        </div>
        <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
      </div>
    );
  }

  if (!session) return null;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: 'var(--bg)' }}>
      {/* Sidebar */}
      <aside style={{ ...sidebarStyle }} className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        {/* Top accent */}
        <div style={{ height: 2, background: 'linear-gradient(90deg, var(--amber), var(--green))' }} />

        {/* Logo */}
        <div style={{ padding: '18px 16px 14px', borderBottom: '1px solid rgba(245,158,11,0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 12px rgba(245,158,11,0.15)',
            }}>
              <Zap size={15} color="var(--amber)" />
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.72rem', color: 'var(--text)', letterSpacing: '0.05em' }}>
                ADMIN PANEL
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.55rem', color: 'var(--text2)' }}>
                portfolio.admin
              </div>
            </div>
          </div>
        </div>

        {/* Nav tabs */}
        <nav style={{ flex: 1, padding: '10px 8px', overflowY: 'auto' }}>
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => { setActiveTab(tab.id); setSidebarOpen(false); }}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                padding: '9px 12px', borderRadius: 8, marginBottom: 2,
                background: activeTab === tab.id ? 'rgba(245,158,11,0.1)' : 'transparent',
                border: activeTab === tab.id ? '1px solid rgba(245,158,11,0.25)' : '1px solid transparent',
                color: activeTab === tab.id ? 'var(--amber)' : 'var(--text2)',
                fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: '0.82rem', letterSpacing: '0.04em',
                cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s',
              }}>
              {tab.icon} {tab.label}
              {activeTab === tab.id && <ChevronRight size={11} style={{ marginLeft: 'auto' }} />}
            </button>
          ))}
        </nav>

        {/* Bottom actions */}
        <div style={{ padding: '10px 8px', borderTop: '1px solid rgba(245,158,11,0.1)', display: 'flex', flexDirection: 'column', gap: 4 }}>
          <a href="/" target="_blank" style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', borderRadius: 8,
            textDecoration: 'none', color: 'var(--text2)', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: '0.8rem', transition: 'color 0.2s',
          }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'var(--text)'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'var(--text2)'}
          >
            <Home size={15} /> View Site
          </a>
          <button onClick={() => signOut({ callbackUrl: '/admin/login' })} style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', borderRadius: 8,
            background: 'none', border: 'none', color: 'var(--text2)', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: '0.8rem',
            cursor: 'pointer', textAlign: 'left', transition: 'color 0.2s', width: '100%',
          }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#ef4444'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'var(--text2)'}
          >
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 40 }} />
      )}

      {/* Main content */}
      <main style={{ flex: 1, marginLeft: 220, minHeight: '100vh', display: 'flex', flexDirection: 'column' }} className="dash-main">
        {/* Top bar */}
        <div style={{
          padding: '14px 24px', borderBottom: '1px solid rgba(245,158,11,0.1)',
          background: 'rgba(8,11,14,0.9)', backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 30,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="mobile-menu-btn"
              style={{ background: 'none', border: 'none', color: 'var(--text2)', display: 'none' }}>
              <Menu size={20} />
            </button>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem', color: 'var(--text)', letterSpacing: '0.05em' }}>
                {tabs.find(t => t.id === activeTab)?.label.toUpperCase()}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text2)' }}>
                Edit portfolio content
              </div>
            </div>
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 6,
            background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)',
            borderRadius: 100, padding: '4px 12px',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)', display: 'inline-block' }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--green)' }}>
              {session.user?.email}
            </span>
          </div>
        </div>

        {/* Tab content */}
        <div style={{ flex: 1, padding: 24 }}>
          {portfolio && (
            <>
              {activeTab === 'profile' && <ProfileTab portfolio={portfolio} onSave={savePortfolio} />}
              {activeTab === 'skills' && <SkillsTab portfolio={portfolio} onSave={savePortfolio} />}
              {activeTab === 'experience' && <ExperienceTab portfolio={portfolio} onSave={savePortfolio} />}
              {activeTab === 'certificates' && <CertificatesTab portfolio={portfolio} onSave={savePortfolio} />}
            </>
          )}
        </div>
      </main>

      <style>{`
        @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @media(max-width:768px){
          .sidebar{transform:translateX(-100%)}
          .sidebar.open{transform:translateX(0)!important}
          .dash-main{margin-left:0!important}
          .mobile-menu-btn{display:flex!important}
        }
      `}</style>
    </div>
  );
}
