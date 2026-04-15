import { headers } from 'next/headers';
import Navbar from './components/public/Navbar';
import Hero from './components/public/Hero';
import Skills from './components/public/Skills';
import Experience from './components/public/Experience';
import Certificates from './components/public/Certificates';
import Contact from './components/public/Contact';

async function getData() {
  try {
    const h = await headers();
    const host = h.get('host');
    const proto = process.env.NODE_ENV === 'production' ? 'https' : 'http';
    const [portfolioRes, certsRes] = await Promise.all([
      fetch(`${proto}://${host}/api/portfolio`, { cache: 'no-store' }),
      fetch(`${proto}://${host}/api/certificates`, { cache: 'no-store' }),
    ]);
    const portfolio = await portfolioRes.json();
    const certificates = await certsRes.json();
    return { portfolio, certificates };
  } catch {
    return { portfolio: {}, certificates: [] };
  }
}

export default async function Home() {
  const { portfolio: p, certificates } = await getData();
  return (
    <main style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <Navbar name={p.name || 'Lankesskumar'} />
      <Hero
        name={p.name || ''} title={p.title || ''} tagline={p.tagline || ''}
        bio={p.bio || ''} linkedin={p.linkedin || ''} github={p.github || ''}
        profileImage={p.profileImage || ''} profileImageType={p.profileImageType || 'image/jpeg'}
        stats={p.stats || []} mbot={p.mbot || {}}
      />
      <Skills skills={p.skills || []} />
      <Experience experience={p.experience || []} education={p.education || []} />
      <Certificates certificates={certificates} portfolioCerts={p.certifications || []} />
      <Contact name={p.name || ''} email={p.email || ''} phone={p.phone || ''} location={p.location || ''} linkedin={p.linkedin || ''} github={p.github || ''} />
    </main>
  );
}
