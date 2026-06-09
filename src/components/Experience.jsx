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

const EXPERIENCES = [
  {
    company: 'RailRestro',
    role: 'Sales Executive',
    period: 'April 2025 – Present',
    type: 'Full-time',
    location: 'Remote/Field',
    color: '#0071e3',
    emoji: '🚂',
    description: 'Working in the Sales Department, building customer relationships and driving revenue growth for India\'s leading food delivery platform for train passengers.',
    bullets: [
      'Assisted customers with product and service inquiries',
      'Generated sales leads and maintained customer relationships',
      'Coordinated with internal teams for customer satisfaction',
      'Handled customer feedback and resolved issues promptly',
      'Contributed to achieving monthly sales targets',
      'Prepared sales reports and maintained records',
    ],
  },
  {
    company: 'Sharda Street Cafe',
    role: 'Owner & Entrepreneur',
    period: '2024 – Present',
    type: 'Self-employed',
    location: 'Patna, Bihar',
    color: '#c8a96e',
    emoji: '☕',
    description: 'Founded and managing a street cafe, handling all aspects of operations from customer service to financial management and marketing.',
    bullets: [
      'Managing daily business operations end-to-end',
      'Handling customer service and vendor relationships',
      'Managing inventory and financial records',
      'Planning marketing and promotional activities',
      'Ensuring quality standards and customer satisfaction',
    ],
  },
]

export default function Experience() {
  const [ref, inView] = useInView()

  return (
    <section id="experience" ref={ref} style={{
      padding: '96px 24px',
      background: 'white',
    }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <div style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.25,0.46,0.45,0.94)',
          marginBottom: 56,
        }}>
          <p style={{
            fontSize: 13,
            fontWeight: 600,
            color: '#0071e3',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: 12,
          }}>Experience</p>
          <h2 style={{
            fontFamily: 'Instrument Serif, serif',
            fontSize: 'clamp(28px, 4vw, 40px)',
            fontWeight: 400,
            color: '#1d1d1f',
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
          }}>
            Where I've worked &<br />
            <em style={{ fontStyle: 'italic', color: '#6e6e73' }}>what I've built.</em>
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {EXPERIENCES.map((exp, i) => (
            <div key={i} style={{
              background: '#f5f5f7',
              borderRadius: 24,
              padding: 0,
              overflow: 'hidden',
              boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0)' : 'translateY(30px)',
              transition: `all 0.8s cubic-bezier(0.25,0.46,0.45,0.94) ${0.2 + i * 0.15}s`,
            }}>
              {/* Card Header */}
              <div style={{
                background: 'white',
                padding: '28px 32px',
                borderBottom: '1px solid rgba(0,0,0,0.06)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 20,
                flexWrap: 'wrap',
              }}>
                <div style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: exp.color + '15',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 26,
                  flexShrink: 0,
                }}>{exp.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 6 }}>
                    <h3 style={{ fontSize: 20, fontWeight: 700, color: '#1d1d1f' }}>{exp.role}</h3>
                    <span style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: exp.color,
                      background: exp.color + '15',
                      padding: '3px 10px',
                      borderRadius: 980,
                    }}>{exp.type}</span>
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 600, color: exp.color, marginBottom: 4 }}>{exp.company}</div>
                  <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 13, color: '#6e6e73' }}>📅 {exp.period}</span>
                    <span style={{ fontSize: 13, color: '#6e6e73' }}>📍 {exp.location}</span>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div style={{ padding: '24px 32px' }}>
                <p style={{ fontSize: 15, color: '#6e6e73', lineHeight: 1.7, marginBottom: 20 }}>
                  {exp.description}
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 10 }}>
                  {exp.bullets.map((b, j) => (
                    <div key={j} style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 10,
                      fontSize: 14,
                      color: '#1d1d1f',
                    }}>
                      <span style={{ color: exp.color, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>→</span>
                      {b}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
