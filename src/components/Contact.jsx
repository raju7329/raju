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

export default function Contact() {
  const [ref, inView] = useInView()
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY,
          name: form.name,
          email: form.email,
          subject: form.subject || 'Portfolio Contact from ' + form.name,
          message: form.message,
          from_name: 'Raju Kumar Portfolio',
        }),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        setForm({ name: '', email: '', subject: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '14px 16px',
    fontSize: 15,
    border: '1.5px solid rgba(0,0,0,0.1)',
    borderRadius: 12,
    outline: 'none',
    background: 'white',
    color: '#1d1d1f',
    fontFamily: 'Inter, sans-serif',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    boxSizing: 'border-box',
  }

  return (
    <section id="contact" ref={ref} style={{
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
          <p style={{ fontSize: 13, fontWeight: 600, color: '#0071e3', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Contact</p>
          <h2 style={{
            fontFamily: 'Instrument Serif, serif',
            fontSize: 'clamp(28px, 4vw, 40px)',
            fontWeight: 400,
            color: '#1d1d1f',
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
          }}>
            Let's work together.<br />
            <em style={{ fontStyle: 'italic', color: '#6e6e73' }}>Get in touch.</em>
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 40,
          alignItems: 'start',
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 0.2s',
        }}>
          {/* Contact Info */}
          <div>
            <p style={{ fontSize: 16, color: '#6e6e73', lineHeight: 1.8, marginBottom: 40 }}>
              Whether you have a business proposal, want to collaborate, or just want to say hello — 
              I'd love to hear from you. I typically respond within 24 hours.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {[
                { icon: '📧', label: 'Email', value: 'rajusinghd0001@gmail.com', href: 'mailto:rajusinghd0001@gmail.com' },
                { icon: '📞', label: 'Phone', value: '+91 7320833655', href: 'tel:+917320833655' },
                { icon: '📍', label: 'Location', value: 'Rajiv Nagar, Road No. 24, Patna, Bihar' },
                { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/rajukumar7320', href: 'https://www.linkedin.com/in/rajukumar7320/' },
              ].map(c => (
                <div key={c.label} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <div style={{
                    width: 44,
                    height: 44,
                    background: '#f5f5f7',
                    borderRadius: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 20,
                    flexShrink: 0,
                  }}>{c.icon}</div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: '#6e6e73', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 2 }}>{c.label}</div>
                    {c.href ? (
                      <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" style={{ fontSize: 15, color: '#0071e3', fontWeight: 500 }}>{c.value}</a>
                    ) : (
                      <div style={{ fontSize: 15, color: '#1d1d1f' }}>{c.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div style={{
            background: '#f5f5f7',
            borderRadius: 24,
            padding: 32,
          }}>
            {status === 'success' ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
                <h3 style={{ fontSize: 22, fontWeight: 700, color: '#1d1d1f', marginBottom: 8 }}>Message Sent!</h3>
                <p style={{ fontSize: 15, color: '#6e6e73' }}>Thanks for reaching out. I'll get back to you soon.</p>
                <button onClick={() => setStatus('idle')} style={{
                  marginTop: 24,
                  fontSize: 14,
                  fontWeight: 600,
                  color: '#0071e3',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                }}>Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
                  <div>
                    <label style={{ fontSize: 13, fontWeight: 500, color: '#6e6e73', display: 'block', marginBottom: 6 }}>Name *</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Raju Kumar"
                      style={inputStyle}
                      onFocus={e => { e.target.style.borderColor = '#0071e3'; e.target.style.boxShadow = '0 0 0 3px rgba(0,113,227,0.12)' }}
                      onBlur={e => { e.target.style.borderColor = 'rgba(0,0,0,0.1)'; e.target.style.boxShadow = 'none' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: 13, fontWeight: 500, color: '#6e6e73', display: 'block', marginBottom: 6 }}>Email *</label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="you@example.com"
                      style={inputStyle}
                      onFocus={e => { e.target.style.borderColor = '#0071e3'; e.target.style.boxShadow = '0 0 0 3px rgba(0,113,227,0.12)' }}
                      onBlur={e => { e.target.style.borderColor = 'rgba(0,0,0,0.1)'; e.target.style.boxShadow = 'none' }}
                    />
                  </div>
                </div>
                <div style={{ marginBottom: 12 }}>
                  <label style={{ fontSize: 13, fontWeight: 500, color: '#6e6e73', display: 'block', marginBottom: 6 }}>Subject</label>
                  <input
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Business inquiry / Collaboration"
                    style={inputStyle}
                    onFocus={e => { e.target.style.borderColor = '#0071e3'; e.target.style.boxShadow = '0 0 0 3px rgba(0,113,227,0.12)' }}
                    onBlur={e => { e.target.style.borderColor = 'rgba(0,0,0,0.1)'; e.target.style.boxShadow = 'none' }}
                  />
                </div>
                <div style={{ marginBottom: 20 }}>
                  <label style={{ fontSize: 13, fontWeight: 500, color: '#6e6e73', display: 'block', marginBottom: 6 }}>Message *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Hi Raju, I'd love to discuss..."
                    style={{ ...inputStyle, resize: 'vertical', minHeight: 120 }}
                    onFocus={e => { e.target.style.borderColor = '#0071e3'; e.target.style.boxShadow = '0 0 0 3px rgba(0,113,227,0.12)' }}
                    onBlur={e => { e.target.style.borderColor = 'rgba(0,0,0,0.1)'; e.target.style.boxShadow = 'none' }}
                  />
                </div>
                {status === 'error' && (
                  <p style={{ fontSize: 13, color: '#ff3b30', marginBottom: 12 }}>Something went wrong. Please try again or email directly.</p>
                )}
                <button type="submit" disabled={status === 'sending'} style={{
                  width: '100%',
                  padding: '14px',
                  fontSize: 15,
                  fontWeight: 600,
                  background: status === 'sending' ? '#86b5f5' : '#0071e3',
                  color: 'white',
                  border: 'none',
                  borderRadius: 12,
                  cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                  transition: 'background 0.2s, transform 0.15s',
                  fontFamily: 'Inter, sans-serif',
                }}
                onMouseEnter={e => { if (status !== 'sending') e.target.style.background = '#0077ed' }}
                onMouseLeave={e => { if (status !== 'sending') e.target.style.background = '#0071e3' }}
                >
                  {status === 'sending' ? 'Sending...' : 'Send Message →'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
