import React from 'react'
import { specialityData } from '../assets/assets'
import { Link } from 'react-router-dom'

const SpecialityMenu = () => {
  return (
    <div id="speciality" style={{ margin: '60px 0' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '36px' }}>
        <p style={{ color: '#5f6FFF', fontWeight: '600', fontSize: '13px', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>
          Browse by Category
        </p>
        <h2 className='section-title' style={{ fontSize: '1.9rem', marginBottom: '10px' }}>
          Find by Speciality
        </h2>
        <p style={{ color: '#64748b', fontSize: '15px', maxWidth: '420px', margin: '0 auto', lineHeight: '1.6' }}>
          We cover the full spectrum of healthcare — simply choose your speciality and find the right doctor.
        </p>
      </div>

      {/* Speciality pills */}
      <div style={{
        display: 'flex', gap: '16px', overflowX: 'auto', justifyContent: 'center',
        flexWrap: 'wrap', paddingBottom: '8px'
      }}>
        {specialityData.map((item, index) => (
          <Link
            onClick={() => scrollTo(0, 0)}
            key={index}
            to={`/doctors/${item.speciality}`}
            className='speciality-item'
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              gap: '12px', cursor: 'pointer', flexShrink: 0, textDecoration: 'none'
            }}
          >
            <div style={{
              width: '90px', height: '90px', borderRadius: '50%',
              background: 'linear-gradient(135deg, #eef0ff 0%, #ddd6fe 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 16px rgba(95,111,255,0.15)',
              border: '2px solid rgba(95,111,255,0.1)',
              transition: 'box-shadow 0.3s'
            }}>
              <img src={item.image} alt={item.speciality} style={{ width: '54px', height: '54px', objectFit: 'contain' }} />
            </div>
            <p style={{
              fontSize: '13px', fontWeight: '600', color: '#374151', textAlign: 'center',
              maxWidth: '90px', lineHeight: '1.3'
            }}>
              {item.speciality}
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default SpecialityMenu