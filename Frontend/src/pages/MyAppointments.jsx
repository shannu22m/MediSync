import React, { useContext, useEffect, useState } from "react";
import FeedbackModal from "../components/FeedbackModal";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const STATUS_CONFIG = {
  waiting: { bg: 'rgba(234,179,8,0.08)', border: '#fbbf24', color: '#a16207', icon: '⏳', label: 'Awaiting Confirmation' },
  accepted: { bg: 'rgba(34,197,94,0.08)', border: '#86efac', color: '#15803d', icon: '✅', label: 'Accepted' },
  paid: { bg: 'rgba(95,111,255,0.08)', border: '#818cf8', color: '#5f6FFF', icon: '💳', label: 'Paid' },
  cancelled: { bg: 'rgba(239,68,68,0.08)', border: '#fca5a5', color: '#dc2626', icon: '✕', label: 'Cancelled' },
  completed: { bg: 'rgba(34,197,94,0.08)', border: '#86efac', color: '#15803d', icon: '🎉', label: 'Completed' },
};

const UserStatCard = ({ icon, label, value, color }) => (
  <div style={{
    background: 'var(--bg-card, #fff)',
    borderRadius: '18px',
    padding: '20px',
    flex: '1 1 140px',
    minWidth: '130px',
    border: '1px solid var(--border-card, rgba(0,0,0,0.06))',
    boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
    transition: 'transform 0.25s, box-shadow 0.25s',
    cursor: 'default'
  }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(95,111,255,0.12)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.04)'; }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
      <div style={{
        width: '44px', height: '44px', borderRadius: '14px',
        background: `${color}15`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '20px'
      }}>
        {icon}
      </div>
      <div>
        <p style={{ fontSize: '24px', fontWeight: '800', color: 'var(--text-primary, #1e293b)', margin: 0, lineHeight: '1.2' }}>
          {value}
        </p>
        <p style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary, #94a3b8)', margin: 0, marginTop: '2px' }}>
          {label}
        </p>
      </div>
    </div>
  </div>
);

const MyAppointments = () => {
  const { backendUrl, utoken, fetchDoctorsData, setIsLoading } = useContext(AppContext);
  const [appointments, setAppointments] = useState([]);
  const [feedbackFor, setFeedbackFor] = useState(null);
  const [filter, setFilter] = useState('all');

  const verifyPayment = async (razorpay_order_id) => {
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/user/verify-payment`,
        { razorpay_order_id },
        { headers: { utoken } }
      );
      if (data.success) fetchAppointments();
      else throw new Error(data.message);
    } catch (err) {
      console.log(err);
      toast.error(err.message || "Something went wrong");
    }
  };

  const initPay = (order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: "Appointment payment",
      description: "Appointment payment",
      order_id: order.id,
      receipt: order.receipt,
      handler: async (response) => verifyPayment(response.razorpay_order_id),
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const appointmentRazorpay = async (appointmentId) => {
    try {
      setIsLoading(true);
      const { data } = await axios.post(
        `${backendUrl}/api/user/payment-razorpay`,
        { appointmentId },
        { headers: { utoken } }
      );
      if (data.success) initPay(data.order);
      setIsLoading(false);
    } catch (err) {
      console.log(err);
      setIsLoading(false);
    }
  };

  const cancelAppointment = async (id) => {
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/user/cancel-appointment`,
        { appointmentId: id },
        { headers: { utoken } }
      );
      if (data.success) {
        toast.success(data.message);
        fetchAppointments();
        fetchDoctorsData();
      } else {
        throw new Error("Failed to cancel appointment");
      }
    } catch (err) {
      console.log(err);
      toast.error(err.message || "Something went wrong");
    }
  };

  const fetchAppointments = async () => {
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/user/list-appointments`,
        {},
        { headers: { utoken } }
      );
      if (data.success) setAppointments(data.message);
      else throw new Error(data.message);
    } catch (err) {
      console.log(err);
      toast.error(err.message);
    }
  };

  useEffect(() => { fetchAppointments(); }, []);

  const getStatus = (item) => {
    if (item.cancelled) return 'cancelled';
    if (item.isCompleted) return 'completed';
    if (item.isAccepted && item.payment) return 'paid';
    if (item.isAccepted) return 'accepted';
    return 'waiting';
  };

  // Calculate dashboard stats
  const totalAppointments = appointments.length;
  const completedCount = appointments.filter(a => a.isCompleted).length;
  const cancelledCount = appointments.filter(a => a.cancelled).length;
  const pendingCount = appointments.filter(a => !a.cancelled && !a.isCompleted && !a.isAccepted).length;
  const upcomingCount = appointments.filter(a => a.isAccepted && !a.isCompleted && !a.cancelled).length;
  const totalSpent = appointments.filter(a => a.payment && a.isCompleted).reduce((sum, a) => sum + a.amount, 0);

  // Find next upcoming appointment
  const now = new Date();
  const upcomingAppointments = appointments.filter(a =>
    !a.cancelled && !a.isCompleted
  ).sort((a, b) => {
    // Simple sort by date string
    return a.slotDate.localeCompare(b.slotDate);
  });
  const nextAppointment = upcomingAppointments[0];

  const filteredAppointments = filter === 'all'
    ? appointments
    : appointments.filter(a => getStatus(a) === filter);

  return (
    <div>
      {/* Page header */}
      <div style={{ marginBottom: '28px' }}>
        <p style={{ color: '#5f6FFF', fontWeight: '600', fontSize: '14px', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '6px' }}>
          Dashboard
        </p>
        <h1 style={{ fontWeight: '800', fontSize: '2rem', color: 'var(--text-primary)', marginBottom: '8px' }}>
          My Appointments
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
          Manage and track all your medical appointments in one place
        </p>
      </div>

      {/* ── Dashboard Stats ──────────────────────────────────────────── */}
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '24px' }}>
        <UserStatCard icon="📋" label="Total" value={totalAppointments} color="#5f6FFF" />
        <UserStatCard icon="✅" label="Completed" value={completedCount} color="#16a34a" />
        <UserStatCard icon="⏳" label="Pending" value={pendingCount} color="#d97706" />
        <UserStatCard icon="📅" label="Upcoming" value={upcomingCount} color="#06b6d4" />
        <UserStatCard icon="❌" label="Cancelled" value={cancelledCount} color="#dc2626" />
        <UserStatCard icon="💰" label="Spent" value={`₹${totalSpent.toLocaleString()}`} color="#7c3aed" />
      </div>

      {/* ── Next Appointment Card ────────────────────────────────────── */}
      {nextAppointment && (
        <div style={{
          background: 'linear-gradient(135deg, #5f6FFF 0%, #7c3aed 100%)',
          borderRadius: '20px',
          padding: '24px 28px',
          marginBottom: '24px',
          color: 'white',
          boxShadow: '0 8px 32px rgba(95,111,255,0.3)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Decorative circles */}
          <div style={{ position: 'absolute', top: '-30px', right: '-30px', width: '120px', height: '120px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
          <div style={{ position: 'absolute', bottom: '-20px', left: '40%', width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <span style={{ fontSize: '18px' }}>🔔</span>
              <span style={{ fontSize: '13px', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase', opacity: 0.9 }}>
                Next Appointment
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <img
                src={nextAppointment.docData.image}
                alt={nextAppointment.docData.name}
                style={{
                  width: '56px', height: '56px', borderRadius: '16px',
                  objectFit: 'cover', border: '3px solid rgba(255,255,255,0.3)'
                }}
              />
              <div>
                <p style={{ fontSize: '18px', fontWeight: '800', margin: '0 0 4px 0' }}>
                  {nextAppointment.docData.name}
                </p>
                <p style={{ fontSize: '13px', opacity: 0.85, margin: 0 }}>
                  {nextAppointment.docData.speciality}
                </p>
              </div>
              <div style={{
                marginLeft: 'auto',
                display: 'flex', gap: '16px', flexWrap: 'wrap'
              }}>
                <div style={{
                  background: 'rgba(255,255,255,0.15)',
                  borderRadius: '12px', padding: '10px 18px',
                  backdropFilter: 'blur(10px)'
                }}>
                  <p style={{ fontSize: '11px', opacity: 0.8, margin: '0 0 2px 0', fontWeight: '600' }}>📅 Date</p>
                  <p style={{ fontSize: '15px', fontWeight: '800', margin: 0 }}>{nextAppointment.slotDate}</p>
                </div>
                <div style={{
                  background: 'rgba(255,255,255,0.15)',
                  borderRadius: '12px', padding: '10px 18px',
                  backdropFilter: 'blur(10px)'
                }}>
                  <p style={{ fontSize: '11px', opacity: 0.8, margin: '0 0 2px 0', fontWeight: '600' }}>🕐 Time</p>
                  <p style={{ fontSize: '15px', fontWeight: '800', margin: 0 }}>{nextAppointment.slotTime}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filter tabs */}
      <div style={{
        display: 'flex', gap: '6px', marginBottom: '24px', overflowX: 'auto',
        paddingBottom: '4px', flexWrap: 'wrap'
      }}>
        {[
          { key: 'all', label: 'All', count: appointments.length },
          { key: 'waiting', label: 'Pending', count: appointments.filter(a => getStatus(a) === 'waiting').length },
          { key: 'accepted', label: 'Accepted', count: appointments.filter(a => getStatus(a) === 'accepted').length },
          { key: 'completed', label: 'Completed', count: appointments.filter(a => getStatus(a) === 'completed').length },
          { key: 'cancelled', label: 'Cancelled', count: appointments.filter(a => getStatus(a) === 'cancelled').length },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            style={{
              padding: '8px 18px', borderRadius: '10px', fontSize: '13px',
              fontWeight: '700', cursor: 'pointer', transition: 'all 0.2s',
              border: '2px solid',
              borderColor: filter === tab.key ? '#5f6FFF' : 'var(--border)',
              background: filter === tab.key ? 'linear-gradient(135deg, #5f6FFF, #7c3aed)' : 'transparent',
              color: filter === tab.key ? 'white' : 'var(--text-primary)',
              display: 'flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap',
              fontFamily: 'Outfit, sans-serif'
            }}
          >
            {tab.label}
            {tab.count > 0 && (
              <span style={{
                background: filter === tab.key ? 'rgba(255,255,255,0.25)' : 'var(--bg-subtle)',
                borderRadius: '6px', padding: '1px 8px', fontSize: '11px',
                fontWeight: '700'
              }}>{tab.count}</span>
            )}
          </button>
        ))}
      </div>

      {/* Appointments list */}
      {filteredAppointments.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: '60px 20px', background: 'var(--bg-card)',
          borderRadius: '24px', border: '1px solid var(--border-card)'
        }}>
          <span style={{ fontSize: '48px', display: 'block', marginBottom: '12px' }}>📋</span>
          <p style={{ fontWeight: '700', fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '8px' }}>
            No appointments found
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
            {filter === 'all' ? "You haven't booked any appointments yet" : `No ${filter} appointments`}
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {filteredAppointments.map((item) => {
            const status = getStatus(item);
            const config = STATUS_CONFIG[status];

            return (
              <div key={item._id} style={{
                background: 'var(--bg-card)', borderRadius: '20px',
                border: '1px solid var(--border-card)',
                boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                overflow: 'hidden', transition: 'transform 0.2s, box-shadow 0.2s'
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(95,111,255,0.12)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.04)'; }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                  {/* Doctor image */}
                  <div style={{
                    flex: '0 0 140px', minHeight: '140px',
                    background: 'linear-gradient(135deg, #eef0ff, #ddd6fe)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    <img
                      src={item.docData.image}
                      alt={item.docData.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>

                  {/* Content */}
                  <div style={{ flex: 1, padding: '20px 24px', minWidth: '240px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', flexWrap: 'wrap' }}>
                      <div>
                        <h3 style={{ fontWeight: '700', fontSize: '16px', color: 'var(--text-primary)', margin: '0 0 4px 0' }}>
                          {item.docData.name}
                        </h3>
                        <p style={{ fontSize: '13px', color: '#5f6FFF', fontWeight: '600', margin: '0 0 8px 0' }}>
                          {item.docData.speciality}
                        </p>
                      </div>

                      {/* Status badge */}
                      <div style={{
                        display: 'flex', alignItems: 'center', gap: '6px',
                        background: config.bg, borderRadius: '10px', padding: '6px 14px',
                        border: `1px solid ${config.border}`
                      }}>
                        <span style={{ fontSize: '13px' }}>{config.icon}</span>
                        <span style={{ fontSize: '12px', fontWeight: '700', color: config.color }}>
                          {config.label}
                        </span>
                      </div>
                    </div>

                    {/* Info row */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                        <span>🏥</span>
                        <span>{item.docData.address?.line1}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                        <span>📅</span>
                        <span>{item.slotDate}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                        <span>🕐</span>
                        <span>{item.slotTime}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                        <span>💰</span>
                        <span>₹{item.amount}</span>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                      {status === 'accepted' && !item.payment && (
                        <button
                          onClick={() => appointmentRazorpay(item._id)}
                          className="btn-primary"
                          style={{ fontSize: '13px', padding: '8px 20px', borderRadius: '10px' }}
                        >
                          💳 Pay Now
                        </button>
                      )}

                      {!item.cancelled && !item.isCompleted && (
                        <button
                          onClick={() => cancelAppointment(item._id)}
                          style={{
                            padding: '8px 20px', borderRadius: '10px', fontSize: '13px',
                            fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s',
                            background: 'transparent',
                            border: '2px solid var(--border)',
                            color: 'var(--text-secondary)', fontFamily: 'Outfit, sans-serif'
                          }}
                          onMouseEnter={e => { e.target.style.borderColor = '#ef4444'; e.target.style.color = '#ef4444'; }}
                          onMouseLeave={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.color = 'var(--text-secondary)'; }}
                        >
                          Cancel
                        </button>
                      )}

                      {item.isCompleted && (
                        <button
                          onClick={() => setFeedbackFor(item._id)}
                          className="btn-primary"
                          style={{ fontSize: '13px', padding: '8px 20px', borderRadius: '10px' }}
                        >
                          ⭐ Leave Feedback
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {feedbackFor && (
        <FeedbackModal
          appointmentId={feedbackFor}
          backendUrl={backendUrl}
          utoken={utoken}
          onClose={() => setFeedbackFor(null)}
          onSuccess={() => { fetchAppointments(); fetchDoctorsData(); }}
        />
      )}
    </div>
  );
};

export default MyAppointments;
