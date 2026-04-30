'use client';

const projects = [
  {
    title: 'Dashboard Admin Panel',
    desc: 'Web dashboard modern dengan sistem autentikasi dan manajemen user berbasis role. Dibangun dengan Next.js dan TypeScript.',
    tags: ['Next.js', 'TypeScript', 'Tailwind'],
    color: 'blue',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="1" y="1" width="18" height="18" rx="3" stroke="var(--blue)" strokeWidth="1.2"/>
        <path d="M4 10h12M4 7h7M4 13h9" stroke="var(--blue)" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: 'CyberArk PAM Setup',
    desc: 'Implementasi lengkap CyberArk Vault, PVWA, PSM, dan PSMP di environment enterprise dengan konfigurasi DR.',
    tags: ['CyberArk', 'PAM', 'Vault DR'],
    color: 'pink',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="8" stroke="var(--pink)" strokeWidth="1.2"/>
        <path d="M7 10l2 2 4-4" stroke="var(--pink)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: 'Portfolio Website',
    desc: 'Personal portfolio dark modern dengan animasi smooth, desain responsif, dan performa tinggi menggunakan Next.js.',
    tags: ['React', 'Next.js', 'CSS'],
    color: 'blue',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 16l5-5 3 3 6-8" stroke="var(--blue)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: 'PAM Monitoring System',
    desc: 'Sistem monitoring real-time untuk aktivitas privileged user dan infrastruktur PAM berbasis Node.js dan REST API.',
    tags: ['Node.js', 'PAM', 'REST API'],
    color: 'pink',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="4" width="16" height="12" rx="2" stroke="var(--pink)" strokeWidth="1.2"/>
        <path d="M6 4V3m8 1V3M2 8h16" stroke="var(--pink)" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export default function Projects() {
  return (
    <section id="project" style={{
      padding: '100px 48px',
      borderBottom: '0.5px solid var(--border)',
    }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ marginBottom: '48px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <span style={{ fontSize: '11px', letterSpacing: '0.12em', color: 'var(--blue)', fontWeight: 500, textTransform: 'uppercase' }}>portfolio</span>
            <h2 style={{ fontSize: '36px', color: 'var(--text)', marginTop: '8px', letterSpacing: '-0.02em' }}>Project pilihan</h2>
          </div>
          <span style={{ fontSize: '13px', color: 'var(--text-dim)' }}>4 projects</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          {projects.map((p, i) => (
            <div key={i} style={{
              background: 'var(--bg2)',
              border: '0.5px solid var(--border)',
              borderRadius: '14px',
              padding: '28px',
              cursor: 'pointer',
              transition: 'border-color 0.25s, background 0.25s',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = p.color === 'blue' ? 'var(--blue-border)' : 'var(--pink-border)';
                e.currentTarget.style.background = p.color === 'blue' ? 'rgba(168,196,244,0.04)' : 'rgba(244,168,208,0.04)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.background = 'var(--bg2)';
              }}
            >
              <div style={{
                width: '40px', height: '40px', borderRadius: '10px',
                background: p.color === 'blue' ? 'var(--blue-soft)' : 'var(--pink-soft)',
                border: `0.5px solid ${p.color === 'blue' ? 'var(--blue-border)' : 'var(--pink-border)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '16px',
              }}>{p.icon}</div>

              <h3 style={{ fontSize: '15px', fontWeight: 600, fontFamily: 'Syne, sans-serif', color: 'var(--text)', marginBottom: '8px' }}>{p.title}</h3>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '16px' }}>{p.desc}</p>

              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {p.tags.map(tag => (
                  <span key={tag} style={{
                    fontSize: '11px', padding: '3px 10px', borderRadius: '10px',
                    background: p.color === 'blue' ? 'var(--blue-soft)' : 'var(--pink-soft)',
                    color: p.color === 'blue' ? 'var(--blue)' : 'var(--pink)',
                    border: `0.5px solid ${p.color === 'blue' ? 'var(--blue-border)' : 'var(--pink-border)'}`,
                  }}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
