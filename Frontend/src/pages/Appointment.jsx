import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import Doctor from "../components/Doctor";
import { assets } from "../assets/assets";
import { toast } from "react-toastify";
import axios from "axios";

const Appointment = () => {
  const navigate = useNavigate();
  const { allDoctors, backendUrl, utoken, fetchDoctorsData } = useContext(AppContext);
  const [reviews, setReviews] = useState([]);
  const { docId } = useParams();
  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");
  const [isBooking, setIsBooking] = useState(false);
  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const { data } = await axios.get(
          `${backendUrl}/api/user/doctor-feedback/${docId}`
        );
        if (data.success) setReviews(data.feedback);
      } catch (err) {
        console.log(err);
      }
    };
    if (docId) fetchReviews();
  }, [docId]);

  const createDoctor = (props) => (
    <Doctor
      key={props._id}
      id={props._id}
      name={props.name}
      image={props.image}
      speciality={props.speciality}
      available={props.available}
      address={props.address}
      averageRating={props.averageRating}
      totalReviews={props.totalReviews}
    />
  );

  const fetchDocInfo = async () => {
    const doc = allDoctors.find((item) => item._id === docId);
    setDocInfo(doc);
  };

  const getAvailableSlots = async () => {
    const today = new Date();
    let slots = [];
    for (let i = 0; i < 7; i++) {
      const year = today.getFullYear();
      const month = today.getMonth();
      const date = today.getDate() + i;
      const endTime = new Date(year, month, date, 21, 0, 0, 0);
      let currentDate;
      if (i === 0) {
        let nextHour = today.getHours();
        let nextMinutes = today.getMinutes();
        if (nextMinutes > 30) { nextHour += 1; nextMinutes = 0; }
        else { nextMinutes = 30; }
        if (nextHour < 10) { nextHour = 10; nextMinutes = 0; }
        else if (nextHour >= 21) { slots.push([]); continue; }
        currentDate = new Date(year, month, date, nextHour, nextMinutes, 0, 0);
      } else {
        currentDate = new Date(year, month, date, 10, 0, 0, 0);
      }
      let timeSlots = [];
      while (currentDate.getTime() < endTime.getTime()) {
        const formattedTime = currentDate.toLocaleTimeString([], {
          hour: "2-digit", minute: "2-digit",
        });
        const slotDate = currentDate.getDate() + "-" + (currentDate.getMonth() + 1) + "-" + currentDate.getFullYear();
        const isSlotBooked = docInfo.slots_booked[slotDate] && docInfo.slots_booked[slotDate].includes(formattedTime);
        if (!isSlotBooked) {
          timeSlots.push({ dateTime: new Date(currentDate), time: formattedTime });
        }
        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }
      slots.push(timeSlots);
    }
    setDocSlots(slots);
  };

  const bookAppointment = async () => {
    if (!utoken) {
      toast.warn("Login to book appointment");
      return navigate("/login");
    }
    setIsBooking(true);
    try {
      const date = docSlots[slotIndex][0].dateTime;
      const day = date.getDate();
      const month = date.getMonth() + 1;
      const year = date.getFullYear();
      const slotDate = day + "-" + month + "-" + year;
      const { data } = await axios.post(
        `${backendUrl}/api/user/book-appointment`,
        { docId, slotDate, slotTime },
        { headers: { utoken } }
      );
      if (data.success) {
        toast.success(data.message);
        fetchDoctorsData();
        navigate("/my-appointments");
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      console.log(err);
      toast.error(err.message);
    } finally {
      setIsBooking(false);
    }
  };

  useEffect(() => { fetchDocInfo(); }, [allDoctors, docId]);
  useEffect(() => { if (docInfo) getAvailableSlots(); }, [docInfo]);

  if (!docInfo) return null;

  const relatedDoctors = allDoctors.filter(
    (doc) => doc._id !== docInfo._id && doc.speciality === docInfo.speciality
  );

  return (
    <div>
      {/* ── Doctor Profile Card ────────────────────────────────────────── */}
      <div style={{
        background: 'var(--bg-card)', borderRadius: '24px', overflow: 'hidden',
        boxShadow: '0 8px 40px rgba(95,111,255,0.1)', border: '1px solid var(--border-card)',
        marginBottom: '32px'
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          {/* Doctor image */}
          <div style={{
            flex: '0 0 280px', minHeight: '320px',
            background: 'linear-gradient(160deg, #5f6FFF 0%, #7c3aed 100%)',
            display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
            position: 'relative', overflow: 'hidden'
          }}>
            <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '160px', height: '160px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
            <div style={{ position: 'absolute', bottom: '-30px', left: '-20px', width: '120px', height: '120px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
            <img
              src={docInfo.image}
              alt={docInfo.name}
              style={{ width: '100%', maxWidth: '260px', objectFit: 'contain', position: 'relative', zIndex: 1 }}
            />
          </div>

          {/* Doctor info */}
          <div style={{ flex: 1, padding: '32px 36px', minWidth: '300px' }}>
            {/* Name & verified */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px', flexWrap: 'wrap' }}>
              <h1 style={{ fontWeight: '800', fontSize: '1.7rem', color: 'var(--text-primary)', margin: 0 }}>
                {docInfo.name}
              </h1>
              <img src={assets.verified_icon} alt="verified" style={{ width: '22px' }} />
              <div style={{
                display: 'flex', alignItems: 'center', gap: '5px',
                background: docInfo.available ? 'rgba(34,197,94,0.1)' : 'rgba(148,163,184,0.1)',
                borderRadius: '999px', padding: '4px 12px'
              }}>
                <div style={{
                  width: '8px', height: '8px', borderRadius: '50%',
                  background: docInfo.available ? '#22c55e' : '#94a3b8'
                }} />
                <span style={{
                  fontSize: '12px', fontWeight: '600',
                  color: docInfo.available ? '#16a34a' : '#94a3b8'
                }}>
                  {docInfo.available ? 'Available' : 'Unavailable'}
                </span>
              </div>
            </div>

            {/* Credentials */}
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '16px', alignItems: 'center' }}>
              <span style={{
                fontSize: '14px', color: 'var(--text-secondary)', fontWeight: '500'
              }}>
                {docInfo.degree} — {docInfo.speciality}
              </span>
              <span style={{
                background: 'var(--bg-subtle)', borderRadius: '8px', padding: '4px 12px',
                fontSize: '12px', fontWeight: '700', color: '#5f6FFF',
                border: '1px solid var(--border)'
              }}>
                {docInfo.experience}
              </span>
              {docInfo.totalReviews > 0 && (
                <span style={{
                  background: 'rgba(202,138,4,0.1)', borderRadius: '8px', padding: '4px 12px',
                  fontSize: '12px', fontWeight: '700', color: '#ca8a04'
                }}>
                  ★ {docInfo.averageRating} ({docInfo.totalReviews} reviews)
                </span>
              )}
            </div>

            {/* About */}
            <div style={{
              background: 'var(--bg-subtle)', borderRadius: '16px', padding: '20px',
              marginBottom: '20px', border: '1px solid var(--border)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <span style={{ fontWeight: '700', fontSize: '15px', color: 'var(--text-primary)' }}>About</span>
                <img src={assets.info_icon} alt="info" style={{ width: '16px', opacity: 0.5 }} />
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.7', margin: 0 }}>
                {docInfo.about}
              </p>
            </div>

            {/* Quick info chips */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {docInfo.address && (
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  fontSize: '13px', color: 'var(--text-secondary)'
                }}>
                  <span>📍</span>
                  <span>{docInfo.address.line1}, {docInfo.address.line2}</span>
                </div>
              )}
              {docInfo.phone && (
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  fontSize: '13px', color: 'var(--text-secondary)'
                }}>
                  <span>📞</span>
                  <span>{docInfo.phone}</span>
                </div>
              )}
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                background: 'linear-gradient(135deg, #eef0ff, #ddd6fe)',
                borderRadius: '999px', padding: '6px 16px'
              }}>
                <span style={{ fontWeight: '800', fontSize: '16px', color: '#5f6FFF' }}>
                  ₹{docInfo.fees}
                </span>
                <span style={{ fontSize: '12px', color: '#818cf8', fontWeight: '500' }}>per visit</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Booking Section ────────────────────────────────────────────── */}
      <div style={{
        background: 'var(--bg-card)', borderRadius: '24px', padding: '32px',
        boxShadow: '0 4px 24px rgba(95,111,255,0.08)', border: '1px solid var(--border-card)',
        marginBottom: '32px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
          <div style={{
            width: '40px', height: '40px', borderRadius: '12px',
            background: 'linear-gradient(135deg, #5f6FFF, #7c3aed)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px'
          }}>📅</div>
          <div>
            <h2 style={{ fontWeight: '700', fontSize: '1.2rem', color: 'var(--text-primary)', margin: 0 }}>
              Book Your Appointment
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0 }}>
              Select a convenient date and time slot
            </p>
          </div>
        </div>

        {/* Date pills */}
        <div style={{
          display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '12px',
          marginBottom: '20px'
        }}>
          {docSlots.length > 0 && docSlots.map((item, index) => {
            if (!item[0]) return null;
            const isActive = slotIndex === index;
            const dayDate = item[0].dateTime;
            return (
              <button
                key={index}
                onClick={() => setSlotIndex(index)}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center',
                  gap: '6px', padding: '14px 18px', borderRadius: '16px',
                  border: '2px solid',
                  borderColor: isActive ? '#5f6FFF' : 'var(--border)',
                  background: isActive ? 'linear-gradient(135deg, #5f6FFF, #7c3aed)' : 'var(--bg-subtle)',
                  cursor: 'pointer', transition: 'all 0.25s',
                  minWidth: '72px', flexShrink: 0
                }}
              >
                <span style={{
                  fontSize: '11px', fontWeight: '700', letterSpacing: '0.5px',
                  color: isActive ? 'rgba(255,255,255,0.8)' : 'var(--text-secondary)'
                }}>
                  {daysOfWeek[dayDate.getDay()]}
                </span>
                <span style={{
                  fontSize: '22px', fontWeight: '800',
                  color: isActive ? 'white' : 'var(--text-primary)'
                }}>
                  {dayDate.getDate()}
                </span>
                <span style={{
                  fontSize: '10px', fontWeight: '600',
                  color: isActive ? 'rgba(255,255,255,0.7)' : 'var(--text-secondary)'
                }}>
                  {dayDate.toLocaleString('default', { month: 'short' })}
                </span>
              </button>
            );
          })}
        </div>

        {/* Time slots */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px'
        }}>
          {docSlots.length > 0 && docSlots[slotIndex]?.map((item, index) => {
            const isActive = slotTime === item.time;
            return (
              <button
                key={index}
                onClick={() => setSlotTime(item.time)}
                style={{
                  padding: '8px 18px', borderRadius: '10px',
                  border: '2px solid',
                  borderColor: isActive ? '#5f6FFF' : 'var(--border)',
                  background: isActive ? 'linear-gradient(135deg, #5f6FFF, #7c3aed)' : 'transparent',
                  color: isActive ? 'white' : 'var(--text-primary)',
                  fontSize: '13px', fontWeight: '600', cursor: 'pointer',
                  transition: 'all 0.2s', whiteSpace: 'nowrap'
                }}
              >
                {item.time.toLowerCase()}
              </button>
            );
          })}
          {docSlots.length > 0 && docSlots[slotIndex]?.length === 0 && (
            <div style={{
              width: '100%', textAlign: 'center', padding: '24px',
              color: 'var(--text-secondary)', fontSize: '14px'
            }}>
              No available slots for this date
            </div>
          )}
        </div>

        {/* Book button */}
        <button
          onClick={bookAppointment}
          disabled={!slotTime || isBooking}
          className="btn-primary"
          style={{
            padding: '14px 40px', fontSize: '15px', borderRadius: '14px',
            opacity: (!slotTime || isBooking) ? 0.6 : 1,
            display: 'flex', alignItems: 'center', gap: '8px',
            cursor: (!slotTime || isBooking) ? 'not-allowed' : 'pointer'
          }}
        >
          {isBooking ? (
            <>
              <div style={{
                width: '18px', height: '18px', borderRadius: '50%',
                border: '2px solid rgba(255,255,255,0.3)',
                borderTop: '2px solid white',
                animation: 'spin 0.6s linear infinite'
              }} />
              Booking...
            </>
          ) : (
            <>📅 Confirm Appointment</>
          )}
        </button>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>

      {/* ── Patient Reviews ──────────────────────────────────────────── */}
      <div style={{
        background: 'var(--bg-card)', borderRadius: '24px', padding: '32px',
        boxShadow: '0 4px 24px rgba(95,111,255,0.08)', border: '1px solid var(--border-card)',
        marginBottom: '48px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
          <div style={{
            width: '40px', height: '40px', borderRadius: '12px',
            background: 'linear-gradient(135deg, #f59e0b, #d97706)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px'
          }}>⭐</div>
          <div>
            <h2 style={{ fontWeight: '700', fontSize: '1.2rem', color: 'var(--text-primary)', margin: 0 }}>
              Patient Reviews
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0 }}>
              {reviews.length} review{reviews.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {reviews.length === 0 ? (
          <div style={{
            textAlign: 'center', padding: '40px 20px', color: 'var(--text-secondary)',
            background: 'var(--bg-subtle)', borderRadius: '16px'
          }}>
            <span style={{ fontSize: '36px', display: 'block', marginBottom: '8px' }}>💬</span>
            <p style={{ fontWeight: '600' }}>No reviews yet</p>
            <p style={{ fontSize: '13px' }}>Be the first to leave a review after your appointment</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '16px' }}>
            {reviews.map((r) => (
              <div key={r._id} style={{
                background: 'var(--bg-subtle)', borderRadius: '16px', padding: '20px',
                border: '1px solid var(--border)', transition: 'transform 0.2s',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {r.userData?.image && (
                      <img
                        src={r.userData.image}
                        alt="user"
                        style={{
                          width: '40px', height: '40px', borderRadius: '50%',
                          objectFit: 'cover', border: '2px solid var(--border-card)'
                        }}
                      />
                    )}
                    <div>
                      <p style={{ fontWeight: '700', fontSize: '14px', color: 'var(--text-primary)', margin: 0 }}>
                        {r.userData?.name}
                      </p>
                      <div style={{ color: '#f59e0b', fontSize: '14px', letterSpacing: '1px' }}>
                        {"★".repeat(r.rating)}
                        <span style={{ color: 'var(--border)' }}>{"★".repeat(5 - r.rating)}</span>
                      </div>
                    </div>
                  </div>
                  <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                    {new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
                {r.comment && (
                  <p style={{
                    color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.6',
                    margin: 0, paddingLeft: '52px'
                  }}>
                    "{r.comment}"
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Related Doctors ────────────────────────────────────────────── */}
      {relatedDoctors.length > 0 && (
        <div style={{ marginBottom: '40px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <p style={{ color: '#5f6FFF', fontWeight: '600', fontSize: '13px', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '6px' }}>
              Similar Specialists
            </p>
            <h2 className="section-title" style={{ fontSize: '1.6rem', marginBottom: '8px' }}>
              Related Doctors
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
              Explore other {docInfo.speciality} specialists
            </p>
          </div>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: '20px'
          }}>
            {relatedDoctors.slice(0, 5).map(createDoctor)}
          </div>
        </div>
      )}
    </div>
  );
};

export default Appointment;
