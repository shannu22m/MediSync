import React from 'react'
import { assets } from '../assets/assets'
import { NavLink } from 'react-router-dom'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  return (
    <div style={{ marginTop: '80px' }}>
      {/* Main footer */}
      <div className='footer-bg' style={{ borderRadius: '24px 24px 0 0', padding: '48px 40px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.5fr', gap: '40px', flexWrap: 'wrap' }}
          className='flex flex-col sm:grid'>
          {/* Brand */}
          <div>
            <img src={assets.logo} alt="Prescripto Logo" style={{ width: '140px', marginBottom: '16px', filter: 'brightness(0) invert(1)' }} />
            <p style={{ color: '#a5b4fc', fontSize: '14px', lineHeight: '1.7', maxWidth: '280px' }}>
              Prescripto connects patients with trusted, verified healthcare professionals. 
              Book appointments effortlessly and take control of your health journey.
            </p>
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              {['🐦', '📘', '📸', '💼'].map((icon, i) => (
                <div key={i} style={{
                  width: '36px', height: '36px', background: 'rgba(255,255,255,0.1)',
                  borderRadius: '50%', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: '15px', cursor: 'pointer',
                  transition: 'background 0.2s', border: '1px solid rgba(255,255,255,0.15)'
                }}>{icon}</div>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 style={{ color: 'white', fontWeight: '700', fontSize: '15px', marginBottom: '20px', letterSpacing: '0.5px' }}>
              COMPANY
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'All Doctors', to: '/doctors' },
                { label: 'Contact Us', to: '/contact' },
                { label: 'Privacy Policy', to: '#' },
              ].map(link => (
                <NavLink key={link.label} to={link.to} style={{
                  color: '#a5b4fc', fontSize: '14px', textDecoration: 'none',
                  transition: 'color 0.2s'
                }}
                  onMouseEnter={e => e.target.style.color = 'white'}
                  onMouseLeave={e => e.target.style.color = '#a5b4fc'}
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>

          {/* Specialties */}
          <div>
            <h3 style={{ color: 'white', fontWeight: '700', fontSize: '15px', marginBottom: '20px', letterSpacing: '0.5px' }}>
              SPECIALTIES
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['General Physician', 'Gynecologist', 'Dermatologist', 'Pediatricians', 'Neurologist', 'Gastroenterologist'].map(s => (
                <NavLink key={s} to={`/doctors/${s}`} style={{
                  color: '#a5b4fc', fontSize: '14px', textDecoration: 'none', transition: 'color 0.2s'
                }}
                  onMouseEnter={e => e.target.style.color = 'white'}
                  onMouseLeave={e => e.target.style.color = '#a5b4fc'}
                >
                  {s}
                </NavLink>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 style={{ color: 'white', fontWeight: '700', fontSize: '15px', marginBottom: '20px', letterSpacing: '0.5px' }}>
              GET IN TOUCH
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[
                { icon: '📍', label: 'Address', value: '54908 Willms Station, Suite 350\nWashington, DC 20001, USA' },
                { icon: '📞', label: 'Phone', value: '(415) 555-0132' },
                { icon: '✉️', label: 'Email', value: 'prescripto@help.com' },
                { icon: '🕐', label: 'Hours', value: 'Mon–Fri: 8am – 8pm\nSat–Sun: 9am – 5pm' },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '16px', marginTop: '2px' }}>{item.icon}</span>
                  <div>
                    <p style={{ color: '#818cf8', fontSize: '11px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{item.label}</p>
                    <p style={{ color: '#e0e7ff', fontSize: '13px', lineHeight: '1.5', whiteSpace: 'pre-line' }}>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ margin: '36px 0 20px', borderTop: '1px solid rgba(255,255,255,0.1)' }} />

        {/* Bottom bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <p style={{ color: '#818cf8', fontSize: '13px' }}>
            © {currentYear} Prescripto — All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '20px' }}>
            {['Terms of Service', 'Privacy Policy', 'Cookie Policy'].map(link => (
              <a key={link} href="#" style={{ color: '#818cf8', fontSize: '12px', textDecoration: 'none' }}
                onMouseEnter={e => e.target.style.color = 'white'}
                onMouseLeave={e => e.target.style.color = '#818cf8'}
              >{link}</a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer