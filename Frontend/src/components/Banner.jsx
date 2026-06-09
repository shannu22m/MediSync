import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Banner = () => {
  const navigate = useNavigate()
  return (
    <div className='header' style={{
      borderRadius: '24px', overflow: 'hidden', margin: '60px 0',
      position: 'relative', minHeight: '240px'
    }}>
      {/* Decorative blobs */}
      <div style={{
        position: 'absolute', top: '-40px', left: '-40px', width: '220px', height: '220px',
        borderRadius: '50%', background: 'rgba(255,255,255,0.06)', pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', bottom: '-60px', left: '40%', width: '280px', height: '280px',
        borderRadius: '50%', background: 'rgba(255,255,255,0.04)', pointerEvents: 'none'
      }} />

      <div style={{
        paddingTop: '48px', paddingBottom: '48px', paddingLeft: '5vw',
        width: '60%', position: 'relative', zIndex: 10
      }}>
        <div style={{
          display: 'inline-block', background: 'rgba(255,255,255,0.18)',
          borderRadius: '999px', padding: '3px 14px', marginBottom: '14px',
          backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.3)'
        }}>
          <span style={{ color: 'white', fontSize: '12px', fontWeight: '600' }}>
            🌟 Join 50,000+ Happy Patients
          </span>
        </div>
        <h2 style={{
          color: 'white', fontWeight: '800', fontSize: 'clamp(1.4rem, 4vw, 2.2rem)',
          lineHeight: '1.25', marginBottom: '16px'
        }}>
          Book Appointment<br />
          With <span style={{ opacity: 0.9 }}>100+ Trusted Doctors</span>
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px', marginBottom: '24px', maxWidth: '340px', lineHeight: '1.6' }}>
          Create a free account and connect with top-rated specialists across 6 medical fields.
        </p>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button
            id="banner-create-account-btn"
            onClick={() => { navigate('/login'); scrollTo(0, 0) }}
            style={{
              background: 'white', color: '#5f6FFF', fontWeight: '700',
              padding: '10px 24px', borderRadius: '999px', border: 'none',
              cursor: 'pointer', fontSize: '14px', transition: 'transform 0.2s, box-shadow 0.2s',
              boxShadow: '0 4px 16px rgba(0,0,0,0.15)'
            }}
            onMouseEnter={e => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 6px 20px rgba(0,0,0,0.2)' }}
            onMouseLeave={e => { e.target.style.transform = ''; e.target.style.boxShadow = '0 4px 16px rgba(0,0,0,0.15)' }}
          >
            Create Free Account →
          </button>
          <button
            onClick={() => { navigate('/doctors'); scrollTo(0, 0) }}
            style={{
              background: 'rgba(255,255,255,0.18)', color: 'white',
              border: '1.5px solid rgba(255,255,255,0.4)',
              padding: '10px 24px', borderRadius: '999px', cursor: 'pointer',
              fontSize: '14px', fontWeight: '600', backdropFilter: 'blur(6px)',
              transition: 'background 0.2s'
            }}
          >
            Browse Doctors
          </button>
        </div>
      </div>
      <img
        src={assets.appointment_img}
        alt="Book appointment"
        className='hidden sm:block'
        style={{ position: 'absolute', bottom: 0, right: '28px', height: '110%' }}
      />
    </div>
  )
}

export default Banner