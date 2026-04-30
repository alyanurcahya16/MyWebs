'use client';
import { useEffect, useRef } from 'react';

export default function Hero() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = 0;
    el.style.transform = 'translateY(24px)';
    setTimeout(() => {
      el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
    }, 100);
  }, []);

  return (
    <section id="hero" style={{
      minHeight: '100vh', display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      borderBottom: '0.5px solid var(--border)',
    }}>
      <div ref={ref} style={{
        padding: '140px 48px 80px',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center', gap: '20px',
      }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          background: 'var(--pink-soft)', border: '0.5px solid var(--pink-border)',
          borderRadius: '20px', padding: '6px 16px', width: 'fit-content',
        }}>
          <span style={{
            width: '6px', height: '6px', borderRadius: '50%',
            background: 'var(--pink)', display: 'inline-block',
            animation: 'pulse 2s infinite',
          }} />
          <span style={{ fontSize: '12px', color: 'var(--pink)', fontWeight: 500, letterSpacing: '0.06em' }}>
            available for work
          </span>
        </div>

        <h1 style={{ fontSize: 'clamp(40px, 5vw, 64px)', color: 'var(--text)', letterSpacing: '-0.03em' }}>
          Hi, I'm{' '}
          <span style={{ color: 'var(--blue)' }}>nrchya</span>
          <br />
          <span style={{ color: 'var(--pink)' }}>Frontend</span> &{' '}
          <br />
          PAM Engineer.
        </h1>

        <p style={{ fontSize: '15px', color: 'var(--text-muted)', maxWidth: '380px', lineHeight: 1.8 }}>
          Membangun antarmuka web yang modern dan mengamankan sistem privileged access di lingkungan enterprise.
        </p>

        <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
          <a href="#project" style={{
            background: 'var(--blue)', color: '#061428',
            fontSize: '13px', fontWeight: 600, padding: '12px 28px',
            borderRadius: '24px', border: 'none', letterSpacing: '0.04em',
            transition: 'opacity 0.2s',
          }}
            onMouseEnter={e => e.target.style.opacity = '0.85'}
            onMouseLeave={e => e.target.style.opacity = '1'}
          >
            Lihat Project
          </a>
          <a href="#contact" style={{
            background: 'transparent', color: 'var(--blue)',
            fontSize: '13px', fontWeight: 500, padding: '12px 28px',
            borderRadius: '24px', border: '0.5px solid var(--blue-border)',
            letterSpacing: '0.04em', transition: 'background 0.2s',
          }}
            onMouseEnter={e => e.target.style.background = 'var(--blue-soft)'}
            onMouseLeave={e => e.target.style.background = 'transparent'}
          >
            Hubungi Saya
          </a>
        </div>

        <div style={{ display: 'flex', gap: '32px', marginTop: '16px', paddingTop: '24px', borderTop: '0.5px solid var(--border)' }}>
          {[['2+', 'tahun exp'], ['15+', 'proyek'], ['PAM', 'CyberArk']].map(([num, label]) => (
            <div key={label}>
              <div style={{ fontSize: '22px', fontWeight: 600, fontFamily: 'Syne, sans-serif', color: 'var(--blue)' }}>{num}</div>
              <div style={{ fontSize: '12px', color: 'var(--text-dim)', marginTop: '2px' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        background: 'var(--bg2)', borderLeft: '0.5px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', width: '300px', height: '300px',
          borderRadius: '50%', background: 'rgba(168,196,244,0.04)',
          border: '0.5px solid var(--blue-border)',
          top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
        }} />
        <div style={{
          position: 'absolute', width: '200px', height: '200px',
          borderRadius: '50%', background: 'rgba(244,168,208,0.04)',
          border: '0.5px solid var(--pink-border)',
          top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
        }} />

        <div style={{
          width: '220px', height: '280px',
          background: 'var(--bg3)', borderRadius: '16px',
          border: '0.5px solid var(--blue-border)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: '12px',
          position: 'relative', zIndex: 1,
        }}>
          <div style={{
            width: '80px', height: '80px', borderRadius: '50%',
            background: 'var(--blue-soft)', border: '0.5px solid var(--blue-border)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="13" r="7" fill="var(--blue)" opacity="0.7" />
              <path d="M4 34c0-8 6-13 14-13s14 5 14 13" fill="var(--blue)" opacity="0.4" />
            </svg>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'Syne,sans-serif', fontWeight: 600, fontSize: '16px', color: 'var(--text)' }}>nrchya</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>Frontend & PAM Engineer</div>
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-dim)', fontStyle: 'italic' }}>ganti dengan foto kamu</div>
        </div>

        <div style={{
          position: 'absolute', bottom: '32px', right: '32px',
          background: 'var(--pink-soft)', border: '0.5px solid var(--pink-border)',
          borderRadius: '10px', padding: '10px 16px',
        }}>
          <div style={{ fontSize: '12px', color: 'var(--pink)', fontWeight: 500 }}>open to work</div>
          <div style={{ fontSize: '10px', color: 'rgba(244,168,208,0.5)', marginTop: '2px' }}>remote / hybrid</div>
        </div>
      </div>

      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
    </section>
  );
}
