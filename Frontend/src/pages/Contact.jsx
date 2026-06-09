import React, { useState } from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setForm({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <div style={{ paddingBottom: '80px' }}>
      {/* Page title */}
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <p style={{ color: '#5f6FFF', fontWeight: '600', fontSize: '14px', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>
          We're here for you
        </p>
        <h1 className='section-title' style={{ fontSize: '2rem', marginBottom: '12px' }}>Contact Us</h1>
        <p style={{ color: '#64748b', maxWidth: '480px', margin: '0 auto', lineHeight: '1.6' }}>
          Have questions or need to reach our team? We'd love to hear from you.
        </p>
      </div>

      {/* Main content */}
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', alignItems: 'flex-start' }}>

        {/* Office info */}
        <div style={{ flex: '1 1 340px' }}>
          <img src={assets.contact_image} alt="Our Office" style={{
            width: '100%', maxWidth: '380px', borderRadius: '20px',
            boxShadow: '0 8px 32px rgba(95,111,255,0.15)', marginBottom: '28px',
            objectFit: 'cover'
          }} />

          {/* Info cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              {
                icon: '📍',
                title: 'Our Office',
                lines: ['54908 Willms Station, Suite 350', 'Washington, DC 20001, USA']
              },
              {
                icon: '📞',
                title: 'Phone & Email',
                lines: ['(415) 555-0132', 'prescripto@help.com']
              },
              {
                icon: '🕐',
                title: 'Working Hours',
                lines: ['Mon – Fri: 8:00 AM – 8:00 PM', 'Sat – Sun: 9:00 AM – 5:00 PM']
              },
              {
                icon: '💼',
                title: 'Careers at Prescripto',
                lines: ['We\'re hiring! Learn about open roles', 'and join our growing healthcare team.'],
                action: { label: 'Explore Jobs →', href: '#' }
              },
            ].map((card, i) => (
              <div key={i} style={{
                background: 'white', borderRadius: '16px', padding: '20px',
                boxShadow: '0 2px 16px rgba(95,111,255,0.09)',
                border: '1px solid #eef0ff', display: 'flex', gap: '14px'
              }}>
                <div style={{
                  width: '44px', height: '44px', borderRadius: '12px', flexShrink: 0,
                  background: 'linear-gradient(135deg, #eef0ff, #ddd6fe)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px'
                }}>{card.icon}</div>
                <div>
                  <p style={{ fontWeight: '700', color: '#1e1b4b', fontSize: '14px', marginBottom: '4px' }}>{card.title}</p>
                  {card.lines.map((l, j) => (
                    <p key={j} style={{ color: '#64748b', fontSize: '13px', lineHeight: '1.5' }}>{l}</p>
                  ))}
                  {card.action && (
                    <a href={card.action.href} style={{
                      display: 'inline-block', marginTop: '8px', color: '#5f6FFF',
                      fontWeight: '600', fontSize: '13px', textDecoration: 'none'
                    }}>{card.action.label}</a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact form */}
        <div style={{
          flex: '1 1 360px', background: 'white', borderRadius: '24px',
          padding: '36px', boxShadow: '0 4px 32px rgba(95,111,255,0.12)',
          border: '1px solid #eef0ff'
        }}>
          <h2 style={{ fontWeight: '700', fontSize: '1.4rem', color: '#1e1b4b', marginBottom: '8px' }}>
            Send us a Message
          </h2>
          <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '28px' }}>
            Fill out the form below and we'll get back to you within 24 hours.
          </p>

          {submitted && (
            <div style={{
              background: 'linear-gradient(135deg, #dcfce7, #bbf7d0)', borderRadius: '12px',
              padding: '14px 18px', marginBottom: '24px', border: '1px solid #86efac',
              color: '#166534', fontWeight: '600', fontSize: '14px'
            }}>
              ✅ Thank you! We'll reach out to you shortly.
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '6px' }}>
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  className='contact-input'
                  type="text"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '6px' }}>
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  className='contact-input'
                  type="email"
                  placeholder="john@email.com"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '6px' }}>
                Phone Number
              </label>
              <input
                id="contact-phone"
                className='contact-input'
                type="tel"
                placeholder="(555) 000-0000"
                value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '6px' }}>
                Message *
              </label>
              <textarea
                id="contact-message"
                className='contact-input'
                rows={5}
                placeholder="Tell us how we can help..."
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                required
                style={{ resize: 'vertical' }}
              />
            </div>
            <button type="submit" id="contact-submit" className='btn-primary' style={{ width: '100%', padding: '13px', fontSize: '15px' }}>
              Send Message 🚀
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact