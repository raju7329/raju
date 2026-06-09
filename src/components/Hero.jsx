import React, { useEffect, useState } from 'react'

export default function Hero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 200)
    return () => clearTimeout(t)
  }, [])

  return (
    <section id="home" style={{ position: 'relative', overflow: 'hidden', background: '#f5f5f7' }}>
      {/* Cover Image */}
      <div style={{
        width: '100%',
        height: 340,
        overflow: 'hidden',
        position: 'relative',
      }}>
        <img
          src="/cover.png"
          alt="Raju Kumar – IT Solution"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            transform: visible ? 'scale(1)' : 'scale(1.04)',
            transition: 'transform 1.2s cubic-bezier(0.25,0.46,0.45,0.94)',
          }}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.15) 100%)',
        }} />
      </div>

      {/* Profile Section */}
      <div style={{
        maxWidth: 960,
        margin: '0 auto',
        padding: '0 24px',
        position: 'relative',
      }}>
        {/* Profile Picture */}
        <div style={{
          position: 'relative',
          display: 'inline-block',
          marginTop: -72,
          marginBottom: 0,
        }}>
          <div style={{
            width: 144,
            height: 144,
            borderRadius: '50%',
            overflow: 'hidden',
            border: '4px solid white',
            boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
            transform: visible ? 'scale(1)' : 'scale(0.9)',
            opacity: visible ? 1 : 0,
            transition: 'all 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 0.2s',
          }}>
            <img
              src="/profile.png"
              alt="Raju Kumar"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          {/* Online indicator */}
          <span style={{
            position: 'absolute',
            bottom: 6,
            right: 6,
            width: 18,
            height: 18,
            background: '#34c759',
            borderRadius: '50%',
            border: '3px solid white',
            display: 'block',
          }} />
        </div>

        {/* Name and Info */}
        <div style={{
          paddingTop: 20,
          paddingBottom: 48,
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 0.4s',
        }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <h1 style={{
                fontFamily: 'Instrument Serif, serif',
                fontSize: 'clamp(32px, 5vw, 48px)',
                fontWeight: 400,
                color: '#1d1d1f',
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
                marginBottom: 8,
              }}>
                Raju Kumar
              </h1>
              <p style={{
                fontSize: 17,
                color: '#6e6e73',
                fontWeight: 400,
                marginBottom: 16,
              }}>
                Sales Professional · Entrepreneur · IT Solution
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['Patna, Bihar', '1 Year Experience', 'BCA Graduate'].map(tag => (
                  <span key={tag} style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: '#0071e3',
                    background: '#e8f0fe',
                    padding: '4px 12px',
                    borderRadius: 980,
                  }}>{tag}</span>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', paddingTop: 4 }}>
              <a href="#contact" style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 15,
                fontWeight: 600,
                background: '#0071e3',
                color: 'white',
                padding: '12px 28px',
                borderRadius: 980,
                boxShadow: '0 4px 16px rgba(0,113,227,0.3)',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#0077ed'; e.currentTarget.style.transform = 'translateY(-1px)' }}
              onMouseLeave={e => { e.currentTarget.style.background = '#0071e3'; e.currentTarget.style.transform = 'translateY(0)' }}
              >
                Get in Touch
              </a>
              <a
                href="https://www.linkedin.com/in/rajukumar7320/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: 15,
                  fontWeight: 600,
                  background: 'white',
                  color: '#0a66c2',
                  padding: '11px 24px',
                  borderRadius: 980,
                  border: '1.5px solid #0a66c2',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#0a66c2'; e.currentTarget.style.color = 'white' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.color = '#0a66c2' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Strip */}
      <div style={{
        background: 'white',
        borderTop: '1px solid rgba(0,0,0,0.06)',
        padding: '28px 24px',
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.8s ease 0.6s',
      }}>
        <div style={{
          maxWidth: 960,
          margin: '0 auto',
          display: 'flex',
          gap: 0,
          justifyContent: 'space-around',
          flexWrap: 'wrap',
        }}>
          {[
            { num: '1+', label: 'Years Experience' },
            { num: '2', label: 'Ventures' },
            { num: 'BCA', label: 'Degree' },
            { num: '65%', label: 'Academic Score' },
          ].map((s, i) => (
            <div key={i} style={{
              textAlign: 'center',
              padding: '8px 24px',
              borderRight: i < 3 ? '1px solid rgba(0,0,0,0.08)' : 'none',
              flex: '1 1 120px',
            }}>
              <div style={{
                fontFamily: 'Instrument Serif, serif',
                fontSize: 32,
                fontWeight: 400,
                color: '#0071e3',
                lineHeight: 1,
                marginBottom: 4,
              }}>{s.num}</div>
              <div style={{ fontSize: 13, color: '#6e6e73', fontWeight: 400 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
