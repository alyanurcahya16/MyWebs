'use client';
import { useState, useEffect } from 'react';

const links = ['home', 'about', 'project', 'contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id === 'home' ? 'hero' : id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setActive(id);
  };

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '0 48px', height: '64px',
      background: scrolled ? 'rgba(10,10,18,0.92)' : 'transparent',
      borderBottom: scrolled ? '0.5px solid rgba(168,196,244,0.1)' : 'none',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      transition: 'all 0.3s ease',
    }}>
      <span style={{
        fontFamily: 'Syne, sans-serif', fontSize: '20px', fontWeight: 700,
        color: 'var(--blue)', letterSpacing: '-0.02em'
      }}>nrchya.</span>

      <div style={{ display: 'flex', gap: '32px' }}>
        {links.map(link => (
          <button key={link} onClick={() => scrollTo(link)} style={{
            background: 'none', border: 'none', padding: '4px 0',
            fontSize: '13px', fontWeight: 400, letterSpacing: '0.05em',
            color: active === link ? 'var(--blue)' : 'var(--text-muted)',
            borderBottom: active === link ? '1px solid var(--blue)' : '1px solid transparent',
            transition: 'all 0.2s', cursor: 'pointer',
          }}>{link}</button>
        ))}
      </div>
    </nav>
  );
}
