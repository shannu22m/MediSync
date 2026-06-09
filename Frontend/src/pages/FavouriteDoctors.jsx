import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import Doctor from "../components/Doctor";
import { useNavigate } from "react-router-dom";

const FavouriteDoctors = () => {
  const { allDoctors, favourites } = useContext(AppContext);
  const navigate = useNavigate();

  const favDoctors = allDoctors.filter(doc => favourites.includes(doc._id));

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '36px' }}>
        <p style={{ color: '#5f6FFF', fontWeight: '600', fontSize: '14px', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '6px' }}>
          Saved Doctors
        </p>
        <h1 style={{ fontWeight: '800', fontSize: '2rem', color: 'var(--text-primary)', marginBottom: '8px' }}>
          ❤️ My Favourites
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
          {favDoctors.length > 0
            ? `You have ${favDoctors.length} saved doctor${favDoctors.length > 1 ? 's' : ''}.`
            : 'You have no saved doctors yet.'}
        </p>
      </div>

      {favDoctors.length === 0 ? (
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          padding: '80px 20px', background: 'var(--bg-card)', borderRadius: '20px',
          border: '1px solid var(--border-card)', textAlign: 'center'
        }}>
          <div style={{ fontSize: '64px', marginBottom: '16px' }}>🤍</div>
          <h2 style={{ fontWeight: '700', color: 'var(--text-primary)', marginBottom: '10px', fontSize: '1.3rem' }}>
            No favourites yet
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', maxWidth: '320px', lineHeight: '1.6' }}>
            Tap the heart icon on any doctor card to save them here for quick access.
          </p>
          <button
            className="btn-primary"
            onClick={() => { navigate('/doctors'); scrollTo(0, 0); }}
          >
            Browse Doctors →
          </button>
        </div>
      ) : (
        <>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: '20px'
          }}>
            {favDoctors.map(doc => (
              <Doctor
                key={doc._id}
                id={doc._id}
                name={doc.name}
                image={doc.image}
                speciality={doc.speciality}
                available={doc.available}
                address={doc.address}
                phone={doc.phone}
                fees={doc.fees}
                averageRating={doc.averageRating}
                totalReviews={doc.totalReviews}
              />
            ))}
          </div>

          <div style={{ marginTop: '40px', textAlign: 'center' }}>
            <button
              className="btn-outline"
              onClick={() => { navigate('/doctors'); scrollTo(0, 0); }}
            >
              Discover More Doctors
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default FavouriteDoctors;
