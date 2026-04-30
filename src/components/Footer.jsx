'use client';

export default function Footer() {
  return (
    <footer style={{
      padding: '24px 48px',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      borderTop: '0.5px solid var(--border)',
    }}>
      <span style={{ fontFamily: 'Syne, sans-serif', fontSize: '16px', fontWeight: 700, color: 'var(--blue)' }}>nrchya.</span>
      <span style={{ fontSize: '12px', color: 'var(--text-dim)' }}>© 2026 — Frontend & PAM Engineer</span>
    </footer>
  );
}
