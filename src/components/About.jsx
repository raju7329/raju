import React, { useEffect, useRef, useState } from 'react'

function useInView() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return [ref, inView]
}

export default function About() {
  const [ref, inView] = useInView()

  return (
    <section id="about" ref={ref} style={{
      padding: '96px 24px',
      background: '#f5f5f7',
    }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <div style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.25,0.46,0.45,0.94)',
        }}>
          <p style={{
            fontSize: 13,
            fontWeight: 600,
            color: '#0071e3',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: 12,
          }}>About</p>
          <h2 style={{
            fontFamily: 'Instrument Serif, serif',
            fontSize: 'clamp(28px, 4vw, 40px)',
            fontWeight: 400,
            color: '#1d1d1f',
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
            marginBottom: 48,
            maxWidth: 560,
          }}>
            Building connections,<br />
            <em style={{ fontStyle: 'italic', color: '#6e6e73' }}>one deal at a time.</em>
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 24,
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 0.2s',
        }}>
          {/* Summary Card */}
          <div style={{
            background: 'white',
            borderRadius: 20,
            padding: 32,
            boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
            gridColumn: 'span 2',
          }} className="about-main">
            <p style={{
              fontSize: 18,
              lineHeight: 1.8,
              color: '#1d1d1f',
              fontWeight: 300,
            }}>
              I'm a self-dependent and hardworking professional with experience in sales and entrepreneurship. 
              Having worked since Class 10, I bring a strong work ethic and practical business understanding 
              to everything I do. I'm the owner of{' '}
              <strong style={{ fontWeight: 600 }}>Sharda Street Cafe</strong> and a Sales Executive at{' '}
              <strong style={{ fontWeight: 600 }}>RailRestro</strong> — building customer relationships 
              and growing businesses from the ground up.
            </p>
          </div>

          {/* Education Card */}
          <div style={{
            background: 'white',
            borderRadius: 20,
            padding: 32,
            boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
          }}>
            <div style={{ fontSize: 28, marginBottom: 12 }}>🎓</div>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16, color: '#1d1d1f' }}>Education</h3>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: '#1d1d1f' }}>BCA – Bachelor of Computer Applications</div>
              <div style={{ fontSize: 13, color: '#6e6e73', marginTop: 2 }}>Patliputra University · J.N.L. College</div>
              <div style={{ fontSize: 13, color: '#0071e3', marginTop: 4, fontWeight: 500 }}>65%</div>
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600, color: '#1d1d1f' }}>Higher Secondary (12th – Science)</div>
              <div style={{ fontSize: 13, color: '#6e6e73', marginTop: 2 }}>BSEB (Bihar Board)</div>
              <div style={{ fontSize: 13, color: '#0071e3', marginTop: 4, fontWeight: 500 }}>71%</div>
            </div>
          </div>

          {/* Personal Card */}
          <div style={{
            background: 'white',
            borderRadius: 20,
            padding: 32,
            boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
          }}>
            <div style={{ fontSize: 28, marginBottom: 12 }}>✨</div>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16, color: '#1d1d1f' }}>Personal Traits</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { icon: '💪', text: 'Self-dependent personality' },
                { icon: '🏃', text: 'Health & fitness conscious' },
                { icon: '📚', text: 'Quick learner' },
                { icon: '🌱', text: 'Working since Class 10' },
                { icon: '😊', text: 'Positive attitude' },
              ].map(t => (
                <div key={t.text} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 16 }}>{t.icon}</span>
                  <span style={{ fontSize: 14, color: '#1d1d1f' }}>{t.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Languages Card */}
          <div style={{
            background: 'linear-gradient(135deg, #0071e3, #0a84ff)',
            borderRadius: 20,
            padding: 32,
            boxShadow: '0 8px 32px rgba(0,113,227,0.25)',
          }}>
            <div style={{ fontSize: 28, marginBottom: 12 }}>🌐</div>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16, color: 'white' }}>Languages</h3>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {['Hindi', 'English'].map(lang => (
                <span key={lang} style={{
                  fontSize: 15,
                  fontWeight: 500,
                  color: 'rgba(255,255,255,0.9)',
                  background: 'rgba(255,255,255,0.15)',
                  padding: '8px 20px',
                  borderRadius: 980,
                  border: '1px solid rgba(255,255,255,0.2)',
                }}>{lang}</span>
              ))}
            </div>
            <div style={{ marginTop: 24 }}>
              <a href="https://www.linkedin.com/in/rajukumar7320/" target="_blank" rel="noopener noreferrer" style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 14,
                fontWeight: 600,
                color: 'white',
                background: 'rgba(255,255,255,0.2)',
                padding: '10px 20px',
                borderRadius: 980,
                border: '1px solid rgba(255,255,255,0.3)',
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.3)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                View LinkedIn Profile
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-main { grid-column: span 1 !important; }
        }
      `}</style>
    </section>
  )
}
