import React from 'react'
import { assets } from '../assets/assets'

const stats = [
  { icon: '🩺', value: '100+', label: 'Verified Doctors' },
  { icon: '👥', value: '50K+', label: 'Happy Patients' },
  { icon: '🏥', value: '6', label: 'Specialties' },
  { icon: '⭐', value: '4.9', label: 'Average Rating' },
]

const whyCards = [
  {
    num: '01',
    title: 'EFFICIENCY',
    desc: 'Streamlined appointment scheduling that fits into your busy lifestyle. Book in under 60 seconds.',
    color: '#5f6FFF',
    bg: '#eef0ff'
  },
  {
    num: '02',
    title: 'CONVENIENCE',
    desc: 'Access to a network of trusted healthcare professionals in your area, available on any device.',
    color: '#7c3aed',
    bg: '#f3f0ff'
  },
  {
    num: '03',
    title: 'PERSONALIZATION',
    desc: 'Tailored recommendations and reminders to help you stay on top of your health effortlessly.',
    color: '#0891b2',
    bg: '#e0f7fa'
  },
]

const About = () => {
  return (
    <div>
      {/* Hero section */}
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <p style={{ color: '#5f6FFF', fontWeight: '600', fontSize: '14px', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>
          Our Story
        </p>
        <h1 className='section-title' style={{ fontSize: '2rem', marginBottom: '12px' }}>About Prescripto</h1>
        <p style={{ color: '#64748b', maxWidth: '520px', margin: '0 auto', lineHeight: '1.6' }}>
          Redefining how patients connect with healthcare professionals — simply, safely, and seamlessly.
        </p>
      </div>

      {/* Main about block */}
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '60px' }}>
        <div style={{ flex: '1 1 320px', position: 'relative' }}>
          <img
            src={assets.about_image}
            alt="About Prescripto"
            style={{
              width: '100%', maxWidth: '420px', borderRadius: '24px',
              boxShadow: '0 12px 40px rgba(95,111,255,0.18)', display: 'block'
            }}
          />
          {/* Floating badge */}
          <div style={{
            position: 'absolute', bottom: '-16px', right: '20px',
            background: 'linear-gradient(135deg, #5f6FFF, #7c3aed)',
            borderRadius: '16px', padding: '14px 20px',
            boxShadow: '0 8px 24px rgba(95, 111, 255, 0.35)', color: 'white', textAlign: 'center'
          }}>
            <p style={{ fontWeight: '800', fontSize: '1.5rem', lineHeight: '1' }}>4+</p>
            <p style={{ fontSize: '11px', opacity: 0.9, fontWeight: '500' }}>Years of Service</p>
          </div>
        </div>

        <div style={{ flex: '1 1 320px', paddingTop: '24px' }}>
          <h2 style={{ fontWeight: '700', fontSize: '1.5rem', color: '#1e1b4b', marginBottom: '16px' }}>
            Passionate About Making a Difference
          </h2>
          <p style={{ color: '#64748b', lineHeight: '1.8', marginBottom: '16px', fontSize: '15px' }}>
            Welcome to Prescripto, where we are passionate about making a difference.
            Our journey began with a simple yet powerful vision — to provide innovative, reliable,
            and high-quality healthcare solutions that cater to the evolving needs of our patients.
          </p>
          <p style={{ color: '#64748b', lineHeight: '1.8', marginBottom: '24px', fontSize: '15px' }}>
            At Prescripto, we believe in the power of innovation, patient satisfaction, and integrity.
            Our dedicated team works tirelessly to bring you services that add real value to your health journey —
            from cutting-edge appointment booking to smart health reminders and specialist connections.
          </p>

          <div style={{
            background: 'linear-gradient(135deg, #eef0ff, #f3f0ff)', borderRadius: '16px',
            padding: '20px 24px', border: '1px solid #ddd6fe'
          }}>
            <p style={{ fontWeight: '700', color: '#1e1b4b', marginBottom: '8px', fontSize: '15px' }}>🎯 Our Vision</p>
            <p style={{ color: '#64748b', lineHeight: '1.7', fontSize: '14px' }}>
              We are committed to excellence, transparency, and patient satisfaction — ensuring our services
              not only meet but exceed expectations by embracing cutting-edge technology and compassionate care.
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        gap: '20px', marginBottom: '60px'
      }}>
        {stats.map((s, i) => (
          <div key={i} className='stat-card fade-in-up' style={{ animationDelay: `${i * 0.1}s` }}>
            <div style={{ fontSize: '28px', marginBottom: '8px' }}>{s.icon}</div>
            <p style={{ fontWeight: '800', fontSize: '1.8rem', color: '#1e1b4b', lineHeight: '1' }}>{s.value}</p>
            <p style={{ color: '#64748b', fontSize: '13px', marginTop: '4px' }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Why Choose Us */}
      <div>
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <p style={{ color: '#5f6FFF', fontWeight: '600', fontSize: '13px', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>
            Why Patients Love Us
          </p>
          <h2 style={{ fontWeight: '800', fontSize: '1.8rem', color: '#1e1b4b' }}>Why Choose Prescripto?</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
          {whyCards.map((card, i) => (
            <div key={i} className='why-card'>
              <div style={{
                width: '48px', height: '48px', borderRadius: '14px', background: card.bg,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: '800', fontSize: '16px', color: card.color, marginBottom: '20px'
              }}>{card.num}</div>
              <h3 style={{ fontWeight: '700', fontSize: '1rem', color: '#1e1b4b', marginBottom: '10px', letterSpacing: '0.5px' }}>
                {card.title}
              </h3>
              <p style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.7' }}>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default About