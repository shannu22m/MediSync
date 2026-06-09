import React, { useContext } from 'react'
import Doctor from './Doctor'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const TopDoctors = () => {
  const navigate = useNavigate()
  const { allDoctors } = useContext(AppContext)

  const createDoctor = (props) => (
    <Doctor
      key={props._id}
      id={props._id}
      name={props.name}
      image={props.image}
      speciality={props.speciality}
      available={props.available}
      address={props.address}
      phone={props.phone}
      fees={props.fees}
      averageRating={props.averageRating}
      totalReviews={props.totalReviews}
    />
  )

  return (
    <div style={{ marginBottom: '60px' }}>
      {/* Section header */}
      <div style={{ textAlign: 'center', marginBottom: '36px' }}>
        <p style={{ color: '#5f6FFF', fontWeight: '600', fontSize: '13px', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>
          Start Booking
        </p>
        <h2 className='section-title' style={{ fontSize: '1.9rem', marginBottom: '10px' }}>
          Top Doctors to Book
        </h2>
        <p style={{ color: '#64748b', fontSize: '15px', maxWidth: '400px', margin: '0 auto' }}>
          Simply browse through our extensive list of trusted doctors.
        </p>
      </div>

      {/* Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '20px'
      }}>
        {allDoctors.slice(0, 10).map(createDoctor)}
      </div>

      {/* CTA */}
      <div style={{ textAlign: 'center', marginTop: '36px' }}>
        <button
          id="view-all-doctors-btn"
          className='btn-outline'
          onClick={() => { navigate('/doctors'); scrollTo(0, 0) }}
          style={{ fontSize: '15px', padding: '11px 36px' }}
        >
          View All Doctors →
        </button>
      </div>
    </div>
  )
}

export default TopDoctors
