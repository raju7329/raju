import React, { useState, useEffect } from 'react'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '0 24px',
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: scrolled ? 'rgba(255,255,255,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.06)' : 'none',
        transition: 'all 0.4s cubic-bezier(0.25,0.46,0.45,0.94)',
      }}>
        <a href="#" style={{
          fontFamily: 'Instrument Serif, serif',
          fontSize: 22,
          fontWeight: 400,
          color: '#1d1d1f',
          letterSpacing: '-0.01em',
        }}>
          Raju Kumar
        </a>

        {/* Desktop Links */}
        <div style={{ display: 'flex', gap: 32, alignItems: 'center' }} className="nav-desktop">
          {NAV_LINKS.map(l => (
            <a key={l.label} href={l.href} style={{
              fontSize: 14,
              fontWeight: 500,
              color: '#1d1d1f',
              opacity: 0.8,
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => e.target.style.opacity = 1}
            onMouseLeave={e => e.target.style.opacity = 0.8}
            >{l.label}</a>
          ))}
          <a href="#contact" style={{
            fontSize: 14,
            fontWeight: 500,
            background: '#0071e3',
            color: 'white',
            padding: '8px 20px',
            borderRadius: 980,
            transition: 'background 0.2s',
          }}
          onMouseEnter={e => e.target.style.background = '#0077ed'}
          onMouseLeave={e => e.target.style.background = '#0071e3'}
          >Hire Me</a>
        </div>

        {/* Mobile Hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} style={{
          display: 'none',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: 8,
          flexDirection: 'column',
          gap: 5,
        }} className="nav-mobile-btn" aria-label="Menu">
          <span style={{ display: 'block', width: 22, height: 2, background: '#1d1d1f', borderRadius: 2, transition: 'all 0.3s', transform: menuOpen ? 'rotate(45deg) translate(5px,5px)' : 'none' }}></span>
          <span style={{ display: 'block', width: 22, height: 2, background: '#1d1d1f', borderRadius: 2, opacity: menuOpen ? 0 : 1, transition: 'all 0.3s' }}></span>
          <span style={{ display: 'block', width: 22, height: 2, background: '#1d1d1f', borderRadius: 2, transition: 'all 0.3s', transform: menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }}></span>
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed',
          top: 64,
          left: 0,
          right: 0,
          zIndex: 999,
          background: 'rgba(255,255,255,0.97)',
          backdropFilter: 'blur(20px)',
          padding: '16px 24px 24px',
          borderBottom: '1px solid rgba(0,0,0,0.08)',
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
        }}>
          {NAV_LINKS.map(l => (
            <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)} style={{
              fontSize: 17,
              fontWeight: 500,
              color: '#1d1d1f',
              padding: '12px 0',
              borderBottom: '1px solid rgba(0,0,0,0.06)',
            }}>{l.label}</a>
          ))}
          <a href="#contact" onClick={() => setMenuOpen(false)} style={{
            marginTop: 12,
            fontSize: 15,
            fontWeight: 600,
            background: '#0071e3',
            color: 'white',
            padding: '12px 20px',
            borderRadius: 12,
            textAlign: 'center',
          }}>Hire Me</a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: flex !important; }
        }
      `}</style>
    </>
  )
}
