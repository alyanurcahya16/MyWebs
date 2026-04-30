'use client';

const contacts = [
  { label: 'Email', value: 'nrchya@email.com', color: 'blue' },
  { label: 'LinkedIn', value: 'linkedin.com/in/nrchya', color: 'blue' },
  { label: 'GitHub', value: 'github.com/nrchya', color: 'pink' },
  { label: 'Status', value: 'Open to work', color: 'pink' },
];

export default function Contact() {
  return (
    <section id="contact" style={{
      padding: '100px 48px',
      borderBottom: '0.5px solid var(--border)',
      background: 'var(--bg2)',
    }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ marginBottom: '48px', textAlign: 'center' }}>
          <span style={{ fontSize: '11px', letterSpacing: '0.12em', color: 'var(--pink)', fontWeight: 500, textTransform: 'uppercase' }}>contact</span>
          <h2 style={{ fontSize: '36px', color: 'var(--text)', marginTop: '8px', letterSpacing: '-0.02em' }}>Hubungi saya</h2>
          <p style={{ fontSize: '15px', color: 'var(--text-muted)', marginTop: '12px', maxWidth: '400px', margin: '12px auto 0' }}>
            Terbuka untuk kolaborasi, freelance, atau full-time opportunities.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', maxWidth: '600px', margin: '0 auto' }}>
          {contacts.map((c, i) => (
            <div key={i} style={{
              background: 'var(--bg3)',
              border: `0.5px solid ${c.color === 'blue' ? 'var(--blue-border)' : 'var(--pink-border)'}`,
              borderRadius: '12px', padding: '20px 24px',
            }}>
              <div style={{ fontSize: '11px', color: 'var(--text-dim)', marginBottom: '6px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{c.label}</div>
              <div style={{ fontSize: '14px', fontWeight: 500, color: c.color === 'blue' ? 'var(--blue)' : 'var(--pink)' }}>{c.value}</div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <a href="mailto:alyanurcahyapratiwi@email.com" style={{
            display: 'inline-block',
            background: 'linear-gradient(135deg, var(--blue) 0%, var(--pink) 100%)',
            color: '#0a0a12', fontSize: '14px', fontWeight: 600,
            padding: '14px 36px', borderRadius: '28px',
            letterSpacing: '0.04em',
          }}>
            Kirim Email
          </a>
        </div>
      </div>
    </section>
  );
}
