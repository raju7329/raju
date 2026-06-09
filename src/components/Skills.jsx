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

const SKILLS = [
  { name: 'Sales & Marketing', level: 90, icon: '📈' },
  { name: 'Customer Relationship Management', level: 88, icon: '🤝' },
  { name: 'Communication Skills', level: 92, icon: '💬' },
  { name: 'Business Management', level: 80, icon: '💼' },
  { name: 'Teamwork', level: 85, icon: '👥' },
  { name: 'Problem Solving', level: 82, icon: '🧩' },
  { name: 'MS Office', level: 78, icon: '💻' },
  { name: 'Basic Computer Applications', level: 75, icon: '🖥️' },
]

function SkillBar({ skill, inView, delay }) {
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    if (inView) {
      const t = setTimeout(() => setAnimated(true), delay)
      return () => clearTimeout(t)
    }
  }, [inView, delay])

  return (
    <div style={{
      background: 'white',
      borderRadius: 16,
      padding: '20px 24px',
      boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateY(0)' : 'translateY(20px)',
      transition: `all 0.6s cubic-bezier(0.25,0.46,0.45,0.94) ${delay}ms`,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 20 }}>{skill.icon}</span>
          <span style={{ fontSize: 14, fontWeight: 500, color: '#1d1d1f' }}>{skill.name}</span>
        </div>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#0071e3' }}>{skill.level}%</span>
      </div>
      <div style={{
        height: 6,
        background: '#f0f0f5',
        borderRadius: 3,
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: animated ? `${skill.level}%` : '0%',
          background: 'linear-gradient(90deg, #0071e3, #0a84ff)',
          borderRadius: 3,
          transition: 'width 1s cubic-bezier(0.25,0.46,0.45,0.94)',
        }} />
      </div>
    </div>
  )
}

export default function Skills() {
  const [ref, inView] = useInView()

  return (
    <section id="skills" ref={ref} style={{
      padding: '96px 24px',
      background: '#f5f5f7',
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
          }}>Skills</p>
          <h2 style={{
            fontFamily: 'Instrument Serif, serif',
            fontSize: 'clamp(28px, 4vw, 40px)',
            fontWeight: 400,
            color: '#1d1d1f',
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
          }}>
            What I bring<br />
            <em style={{ fontStyle: 'italic', color: '#6e6e73' }}>to the table.</em>
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: 16,
        }}>
          {SKILLS.map((skill, i) => (
            <SkillBar key={skill.name} skill={skill} inView={inView} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  )
}
