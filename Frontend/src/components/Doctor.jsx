import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Doctor = (props) => {
  const navigate = useNavigate();
  const { favourites, toggleFavourite } = useContext(AppContext);
  const isFav = favourites.includes(props.id);

  const handleFav = (e) => {
    e.stopPropagation();
    toggleFavourite(props.id);
  };

  return (
    <div
      id={`doctor-${props.id}`}
      onClick={() => { navigate(`/appointments/${props.id}`); scrollTo(0, 0); }}
      className="doctor-card"
      style={{
        borderRadius: '16px', cursor: 'pointer', overflow: 'hidden',
        background: 'var(--bg-card)', border: '1px solid var(--border-card)',
        position: 'relative'
      }}
    >
      {/* Favourite button */}
      <button
        id={`fav-btn-${props.id}`}
        onClick={handleFav}
        title={isFav ? 'Remove from favourites' : 'Add to favourites'}
        style={{
          position: 'absolute', top: '10px', right: '10px', zIndex: 10,
          width: '32px', height: '32px', borderRadius: '50%',
          background: isFav ? '#fee2e2' : 'rgba(255,255,255,0.85)',
          border: 'none', cursor: 'pointer', display: 'flex',
          alignItems: 'center', justifyContent: 'center', fontSize: '16px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
          transition: 'transform 0.2s, background 0.2s',
          backdropFilter: 'blur(4px)'
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.15)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
      >
        {isFav ? '❤️' : '🤍'}
      </button>

      {/* Image */}
      <div style={{
        background: 'linear-gradient(135deg, #eef0ff 0%, #ddd6fe 100%)',
        display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
        overflow: 'hidden', height: '200px'
      }}>
        <img
          src={props.image}
          alt={props.name}
          style={{ height: '180px', objectFit: 'contain', objectPosition: 'bottom' }}
        />
      </div>

      {/* Info */}
      <div style={{ padding: '14px 16px' }}>
        {/* Available badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
          <div className={props.available ? 'available-dot' : ''} style={{
            width: '8px', height: '8px', borderRadius: '50%',
            background: props.available ? '#22c55e' : '#94a3b8', flexShrink: 0
          }} />
          <span style={{
            fontSize: '12px', fontWeight: '600',
            color: props.available ? '#16a34a' : '#94a3b8'
          }}>
            {props.available ? 'Available' : 'Unavailable'}
          </span>
        </div>

        <h2 style={{ fontWeight: '700', fontSize: '15px', color: 'var(--text-primary)', marginBottom: '3px' }}>
          {props.name}
        </h2>
        <p style={{ fontSize: '12px', color: '#5f6FFF', fontWeight: '600', marginBottom: '6px' }}>
          {props.speciality}
        </p>

        {/* Rating */}
        {props.totalReviews > 0 && (
          <p style={{ fontSize: '12px', color: '#ca8a04', marginBottom: '5px' }}>
            ★ {props.averageRating}
            <span style={{ color: '#94a3b8', marginLeft: '4px' }}>({props.totalReviews} reviews)</span>
          </p>
        )}

        {/* Address */}
        {props.address && (
          <p style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: '1.4', marginBottom: '4px' }}>
            📍 {props.address.line1}{props.address.line2 ? `, ${props.address.line2}` : ''}
          </p>
        )}

        {/* Phone */}
        {props.phone && (
          <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
            📞 {props.phone}
          </p>
        )}

        {/* Distance (for nearby feature) */}
        {props.distance != null && (
          <p style={{ fontSize: '11px', color: '#0891b2', fontWeight: '600', marginBottom: '4px' }}>
            📍 {props.distance} km away
          </p>
        )}

        {/* Fee chip */}
        {props.fees && (
          <div style={{
            display: 'inline-block', marginTop: '8px',
            background: 'linear-gradient(135deg, #eef0ff, #ddd6fe)',
            borderRadius: '999px', padding: '3px 12px'
          }}>
            <span style={{ fontSize: '12px', fontWeight: '700', color: '#5f6FFF' }}>
              ₹{props.fees} / visit
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Doctor;
