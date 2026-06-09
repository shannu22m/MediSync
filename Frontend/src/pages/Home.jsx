import React, { useState, useEffect } from 'react'
import Header from '../components/Header'
import SpecialityMenu from '../components/SpecialityMenu'
import TopDoctors from '../components/TopDoctors'
import Banner from '../components/Banner'

const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    role: 'Patient',
    text: 'MediSync made booking my cardiologist appointment so easy! The nearby doctors feature helped me find the perfect specialist within 5 km of my home.',
    rating: 5,
    avatar: '👩'
  },
  {
    name: 'Rahul Verma',
    role: 'Patient',
    text: 'I love the real-time availability feature. No more waiting on phone calls — I booked my appointment in under 60 seconds!',
    rating: 5,
    avatar: '👨'
  },
  {
    name: 'Anita Patel',
    role: 'Patient',
    text: 'The dark mode is a lifesaver for late-night appointment management. The UI is so clean and professional.',
    rating: 4,
    avatar: '👩‍⚕️'
  },
]

const HOW_IT_WORKS = [
  { step: '01', icon: '🔍', title: 'Find Your Doctor', desc: 'Search by speciality, name, or location to find the perfect doctor for your needs.' },
  { step: '02', icon: '📅', title: 'Book a Slot', desc: 'Choose a convenient date and time slot from the doctor\'s real-time availability calendar.' },
  { step: '03', icon: '💳', title: 'Confirm & Pay', desc: 'Secure your appointment with instant confirmation and easy online payment options.' },
  { step: '04', icon: '🏥', title: 'Visit & Review', desc: 'Visit the doctor, get treated, and leave a review to help other patients.' },
]

const Home = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <Header />
      <SpecialityMenu />
      <TopDoctors />

      {/* ── How It Works ─────────────────────────────────────────────── */}
      <div style={{ margin: '80px 0 60px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <p style={{ color: '#5f6FFF', fontWeight: '600', fontSize: '13px', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>
            Simple Process
          </p>
          <h2 className='section-title' style={{ fontSize: '1.9rem', marginBottom: '10px' }}>
            How It Works
          </h2>
          <p style={{ color: '#64748b', fontSize: '15px', maxWidth: '420px', margin: '0 auto', lineHeight: '1.6' }}>
            Get started in four simple steps — from finding to visiting your doctor
          </p>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '24px', position: 'relative'
        }}>
          {HOW_IT_WORKS.map((item, i) => (
            <div key={i} className="fade-in-up" style={{
              animationDelay: `${i * 0.12}s`,
              background: 'var(--bg-card)', borderRadius: '20px',
              padding: '32px 24px', textAlign: 'center',
              border: '1px solid var(--border-card)',
              boxShadow: 'var(--card-shadow)',
              position: 'relative', overflow: 'hidden',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease'
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = 'var(--card-hover-shadow)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = 'var(--card-shadow)'; }}
            >
              {/* Step number watermark */}
              <div style={{
                position: 'absolute', top: '-10px', right: '-5px',
                fontSize: '80px', fontWeight: '900', color: 'var(--primary)',
                opacity: 0.04, lineHeight: 1, pointerEvents: 'none'
              }}>{item.step}</div>

              <div style={{
                width: '64px', height: '64px', borderRadius: '20px',
                background: 'linear-gradient(135deg, #eef0ff 0%, #ddd6fe 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '28px', margin: '0 auto 18px',
                boxShadow: '0 4px 12px rgba(95,111,255,0.12)'
              }}>{item.icon}</div>

              <div style={{
                display: 'inline-block', background: 'var(--primary)',
                color: 'white', fontSize: '10px', fontWeight: '800',
                padding: '3px 10px', borderRadius: '999px', marginBottom: '12px',
                letterSpacing: '0.5px'
              }}>STEP {item.step}</div>

              <h3 style={{ fontWeight: '700', fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '10px' }}>
                {item.title}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.6' }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Testimonials ─────────────────────────────────────────────── */}
      <div style={{ margin: '60px 0 40px' }}>
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <p style={{ color: '#5f6FFF', fontWeight: '600', fontSize: '13px', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>
            What Patients Say
          </p>
          <h2 className='section-title' style={{ fontSize: '1.9rem', marginBottom: '10px' }}>
            Trusted by Thousands
          </h2>
        </div>

        <div style={{
          maxWidth: '600px', margin: '0 auto',
          background: 'var(--bg-card)', borderRadius: '24px',
          padding: '36px', boxShadow: 'var(--card-shadow)',
          border: '1px solid var(--border-card)',
          position: 'relative', overflow: 'hidden',
          transition: 'all 0.5s ease'
        }}>
          {/* Decorative quote */}
          <div style={{
            position: 'absolute', top: '16px', left: '24px',
            fontSize: '60px', color: 'var(--primary)', opacity: 0.08,
            fontWeight: '900', lineHeight: 1
          }}>"</div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
              <div style={{
                width: '50px', height: '50px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #eef0ff, #ddd6fe)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '24px', border: '2px solid var(--border-card)'
              }}>
                {TESTIMONIALS[activeTestimonial].avatar}
              </div>
              <div>
                <p style={{ fontWeight: '700', fontSize: '15px', color: 'var(--text-primary)', margin: 0 }}>
                  {TESTIMONIALS[activeTestimonial].name}
                </p>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0 }}>
                  {TESTIMONIALS[activeTestimonial].role}
                </p>
              </div>
              <div style={{ marginLeft: 'auto', color: '#f59e0b', fontSize: '14px', letterSpacing: '2px' }}>
                {"★".repeat(TESTIMONIALS[activeTestimonial].rating)}
              </div>
            </div>
            <p style={{
              color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.7',
              fontStyle: 'italic', margin: '0 0 20px 0'
            }}>
              "{TESTIMONIALS[activeTestimonial].text}"
            </p>

            {/* Dots */}
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  style={{
                    width: activeTestimonial === i ? '24px' : '8px',
                    height: '8px', borderRadius: '999px', border: 'none',
                    background: activeTestimonial === i ? 'var(--primary)' : 'var(--border)',
                    cursor: 'pointer', transition: 'all 0.3s ease',
                    padding: 0
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <Banner />
    </div>
  )
}

export default Home