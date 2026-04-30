'use client';

const skills = [
  { name: 'React', color: 'blue' },
  { name: 'Next.js', color: 'blue' },
  { name: 'TypeScript', color: 'blue' },
  { name: 'Tailwind CSS', color: 'blue' },
  { name: 'Node.js', color: 'blue' },
  { name: 'CyberArk', color: 'pink' },
  { name: 'PAM', color: 'pink' },
  { name: 'Vault DR', color: 'pink' },
  { name: 'PVWA', color: 'pink' },
  { name: 'PSM', color: 'pink' },
];

const experiences = [
  { role: 'Frontend Developer', desc: 'Membangun web app modern dengan React & Next.js, fokus pada performa dan UX.' },
  { role: 'PAM Engineer', desc: 'Implementasi & konfigurasi CyberArk Vault, PVWA, PSM di environment enterprise.' },
  { role: 'Disaster Recovery', desc: 'Setup dan maintenance DR Vault termasuk troubleshooting PADR & failover.' },
];

export default function About() {
  return (
    <section id="about" style={{
      padding: '100px 48px',
      borderBottom: '0.5px solid var(--border)',
      background: 'var(--bg2)',
    }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ marginBottom: '48px' }}>
          <span style={{
            fontSize: '11px', letterSpacing: '0.12em', color: 'var(--pink)',
            fontWeight: 500, textTransform: 'uppercase',
          }}>about me</span>
          <h2 style={{ fontSize: '36px', color: 'var(--text)', marginTop: '8px', letterSpacing: '-0.02em' }}>
            Siapa saya?
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '60px', alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.85, fontSize: '15px' }}>
              Saya seorang <span style={{ color: 'var(--blue)', fontWeight: 500 }}>Frontend Developer</span> dan{' '}
              <span style={{ color: 'var(--pink)', fontWeight: 500 }}>PAM Engineer</span> yang passionate dalam membangun antarmuka web modern sekaligus mengamankan sistem privileged access di lingkungan enterprise.
            </p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.85, fontSize: '15px' }}>
              Saya percaya bahwa keamanan dan estetika bisa berjalan beriringan — sistem yang aman harus tetap nyaman digunakan.
            </p>

            <div style={{ marginTop: '8px' }}>
              <div style={{ fontSize: '12px', color: 'var(--text-dim)', letterSpacing: '0.08em', marginBottom: '12px', textTransform: 'uppercase' }}>Tech Stack</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {skills.map(s => (
                  <span key={s.name} style={{
                    fontSize: '12px', padding: '5px 14px', borderRadius: '20px', fontWeight: 500,
                    background: s.color === 'blue' ? 'var(--blue-soft)' : 'var(--pink-soft)',
                    border: `0.5px solid ${s.color === 'blue' ? 'var(--blue-border)' : 'var(--pink-border)'}`,
                    color: s.color === 'blue' ? 'var(--blue)' : 'var(--pink)',
                  }}>{s.name}</span>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {experiences.map((exp, i) => (
              <div key={i} style={{
                padding: '20px 24px',
                background: 'var(--bg3)',
                border: '0.5px solid var(--border)',
                borderRadius: '12px',
                borderLeft: `2px solid ${i % 2 === 0 ? 'var(--blue)' : 'var(--pink)'}`,
                borderTopLeftRadius: '0', borderBottomLeftRadius: '0',
              }}>
                <div style={{
                  fontSize: '14px', fontWeight: 600, fontFamily: 'Syne, sans-serif',
                  color: i % 2 === 0 ? 'var(--blue)' : 'var(--pink)',
                  marginBottom: '6px',
                }}>{exp.role}</div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.7 }}>{exp.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
