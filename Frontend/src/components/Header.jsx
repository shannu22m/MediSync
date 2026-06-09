import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Header = () => {
  const navigate = useNavigate()
  return (
    <div className='header h-fit pt-[10vw] md:pt-[8vw] pl-[5vw] pb-[6vw] relative rounded-2xl overflow-hidden'>
      {/* Decorative blobs */}
      <div style={{
        position: 'absolute', top: '-60px', right: '-60px', width: '320px', height: '320px',
        borderRadius: '50%', background: 'rgba(255,255,255,0.07)', pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', bottom: '-80px', left: '30%', width: '200px', height: '200px',
        borderRadius: '50%', background: 'rgba(255,255,255,0.05)', pointerEvents: 'none'
      }} />

      <div className='relative z-10'>
        <div style={{
          display: 'inline-block', background: 'rgba(255,255,255,0.18)',
          borderRadius: '999px', padding: '4px 16px', marginBottom: '16px',
          backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.3)'
        }}>
          <span style={{ color: 'white', fontSize: '13px', fontWeight: '600', letterSpacing: '0.5px' }}>
            🩺 Trusted Healthcare Platform
          </span>
        </div>
        <h1 className='text-white font-bold text-3xl sm:text-[6vh] leading-tight'>
          Book Appointment<br />
          <span style={{ opacity: 0.9 }}>With Trusted Doctors</span>
        </h1>
        <div className='flex flex-col-reverse lg:flex-row gap-3 lg:items-center py-5 sm:py-6'>
          <img src={assets.group_profiles} alt="people profiles" className='w-[80px]' />
          <div>
            <p className='font-light text-white leading-6 text-sm sm:text-base'>
              Simply browse through our extensive list of trusted doctors,<br />
              schedule your appointment hassle-free.
            </p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '8px', flexWrap: 'wrap' }}>
              {['100+ Doctors', '50k+ Patients', '6 Specialities'].map((stat, i) => (
                <span key={i} style={{
                  background: 'rgba(255,255,255,0.18)', color: 'white', fontSize: '11px',
                  fontWeight: '600', padding: '3px 10px', borderRadius: '999px',
                  border: '1px solid rgba(255,255,255,0.25)'
                }}>{stat}</span>
              ))}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
          <a href="#speciality" className='btn-primary' style={{ textDecoration: 'none', fontSize: '14px' }}>
            Book Appointment →
          </a>
          <button
            onClick={() => { navigate('/doctors'); scrollTo(0, 0) }}
            style={{
              background: 'rgba(255,255,255,0.18)', color: 'white', border: '1.5px solid rgba(255,255,255,0.4)',
              padding: '9px 22px', borderRadius: '999px', cursor: 'pointer', fontWeight: '600',
              fontSize: '14px', backdropFilter: 'blur(6px)', transition: 'background 0.2s'
            }}
          >
            Browse Doctors
          </button>
        </div>
      </div>
      <img src={assets.header_img} alt="header image" className='hidden lg:block absolute bottom-0 right-16 h-0 md:h-[85%]' />
    </div>
  )
}

export default Header