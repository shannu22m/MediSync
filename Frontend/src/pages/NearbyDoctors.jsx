import React, { useContext, useEffect, useState, useRef, useMemo } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// ── Haversine formula — returns distance in km ──────────────────────────────
function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// ── Fallback city coords (real Indian cities) ──────────────────────────────
const CITY_COORDS = {
  "Hyderabad, Telangana 500033":    [17.4260, 78.4075],
  "Hyderabad, Telangana 500082":    [17.4375, 78.4680],
  "Hyderabad, Telangana 500036":    [17.3786, 78.4977],
  "Hyderabad, Telangana 500034":    [17.4165, 78.4400],
  "Hyderabad, Telangana 500004":    [17.4020, 78.4670],
  "Secunderabad, Telangana 500003": [17.4400, 78.4983],
  "New Delhi, Delhi 110029":        [28.5672, 77.2100],
  "New Delhi, Delhi 110017":        [28.5271, 77.2153],
  "New Delhi, Delhi 110060":        [28.6381, 77.1890],
  "Bengaluru, Karnataka 560076":    [12.8890, 77.5977],
  "Bengaluru, Karnataka 560099":    [12.8165, 77.6868],
  "Bengaluru, Karnataka 560017":    [12.9591, 77.6480],
  "Chennai, Tamil Nadu 600006":     [13.0611, 80.2500],
  "Gurugram, Haryana 122001":       [28.4395, 77.0425],
  "Gurugram, Haryana 122002":       [28.4421, 77.0727],
  "Mumbai, Maharashtra 400053":     [19.1310, 72.8265],
  "Mumbai, Maharashtra 400050":     [19.0507, 72.8288],
  "Mumbai, Maharashtra 400012":     [18.9989, 72.8417],
  "Vellore, Tamil Nadu 632004":     [12.9249, 79.1322],
  "Pune, Maharashtra 411001":       [18.5269, 73.8769],
};

// ── Custom Leaflet icons ────────────────────────────────────────────────────
const userIcon = new L.DivIcon({
  className: "",
  html: `<div style="
    width:36px;height:36px;border-radius:50%;
    background:linear-gradient(135deg,#5f6FFF,#818cf8);
    border:3px solid white;box-shadow:0 2px 12px rgba(95,111,255,0.5);
    display:flex;align-items:center;justify-content:center;
    font-size:18px;color:white;
  ">👤</div>`,
  iconSize: [36, 36],
  iconAnchor: [18, 18],
  popupAnchor: [0, -20],
});

const doctorAvailableIcon = new L.DivIcon({
  className: "",
  html: `<div style="
    width:32px;height:32px;border-radius:50%;
    background:linear-gradient(135deg,#22c55e,#16a34a);
    border:3px solid white;box-shadow:0 2px 10px rgba(34,197,94,0.45);
    display:flex;align-items:center;justify-content:center;
    font-size:16px;
  ">🏥</div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 16],
  popupAnchor: [0, -18],
});

const doctorUnavailableIcon = new L.DivIcon({
  className: "",
  html: `<div style="
    width:32px;height:32px;border-radius:50%;
    background:linear-gradient(135deg,#94a3b8,#64748b);
    border:3px solid white;box-shadow:0 2px 10px rgba(148,163,184,0.45);
    display:flex;align-items:center;justify-content:center;
    font-size:16px;
  ">🏥</div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 16],
  popupAnchor: [0, -18],
});

// ── Helper: Recenter map when user location changes ─────────────────────────
function RecenterMap({ lat, lng }) {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lng], map.getZoom());
  }, [lat, lng, map]);
  return null;
}

// ── Fit map bounds to show all doctors ──────────────────────────────────────
function FitBounds({ userCoords, doctors }) {
  const map = useMap();
  useEffect(() => {
    if (!userCoords) return;
    const points = [[userCoords.lat, userCoords.lon]];
    doctors.forEach((doc) => {
      if (doc._lat != null && doc._lng != null) {
        points.push([doc._lat, doc._lng]);
      }
    });
    if (points.length > 1) {
      const bounds = L.latLngBounds(points);
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 14 });
    }
  }, [userCoords, doctors, map]);
  return null;
}

const STATUS = {
  IDLE:     "idle",
  LOCATING: "locating",
  SUCCESS:  "success",
  ERROR:    "error",
  DENIED:   "denied",
};

const RADIUS_OPTIONS = [10, 25, 50, 100, 500];

const NearbyDoctors = () => {
  const { allDoctors } = useContext(AppContext);
  const navigate = useNavigate();
  const [status, setStatus] = useState(STATUS.IDLE);
  const [userCoords, setUserCoords] = useState(null);
  const [radius, setRadius] = useState(50);
  const [sortBy, setSortBy] = useState("distance");
  const [errorMsg, setErrorMsg] = useState("");
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const watchIdRef = useRef(null);

  const requestLocation = () => {
    if (!navigator.geolocation) {
      setStatus(STATUS.ERROR);
      setErrorMsg("Geolocation is not supported by your browser.");
      return;
    }
    setStatus(STATUS.LOCATING);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude });
        setStatus(STATUS.SUCCESS);
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setStatus(STATUS.DENIED);
          setErrorMsg("Location permission was denied. Please allow location access in your browser settings.");
        } else {
          setStatus(STATUS.ERROR);
          setErrorMsg("Unable to retrieve your location. Please try again.");
        }
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  useEffect(() => {
    return () => {
      if (watchIdRef.current) navigator.geolocation.clearWatch(watchIdRef.current);
    };
  }, []);

  // ── Attach distance + resolved coords to each doctor ───────────────────────
  const doctorsWithDistance = useMemo(() => {
    return allDoctors
      .map((doc) => {
        let coords = null;
        if (doc.lat != null && doc.lng != null) {
          coords = [doc.lat, doc.lng];
        } else {
          const cityKey = doc.address?.line2 || "";
          coords = CITY_COORDS[cityKey];
        }
        if (!coords || !userCoords) return { ...doc, distance: null, _lat: null, _lng: null };
        const dist = haversine(userCoords.lat, userCoords.lon, coords[0], coords[1]);
        return { ...doc, distance: parseFloat(dist.toFixed(1)), _lat: coords[0], _lng: coords[1] };
      })
      .filter((doc) => {
        if (!userCoords || doc.distance === null) return false;
        if (doc.distance > radius) return false;
        if (showOnlyAvailable && !doc.available) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "distance") return a.distance - b.distance;
        if (sortBy === "fee-asc") return (a.fees || 0) - (b.fees || 0);
        if (sortBy === "rating") return (b.averageRating || 0) - (a.averageRating || 0);
        return 0;
      });
  }, [allDoctors, userCoords, radius, sortBy, showOnlyAvailable]);

  return (
    <div>
      {/* Page header */}
      <div style={{ marginBottom: '32px' }}>
        <p style={{ color: '#5f6FFF', fontWeight: '600', fontSize: '14px', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '6px' }}>
          Location-Based
        </p>
        <h1 style={{ fontWeight: '800', fontSize: '2rem', color: 'var(--text-primary)', marginBottom: '8px' }}>
          📍 Nearby Doctors
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px', maxWidth: '500px', lineHeight: '1.6' }}>
          Allow location access to discover top-rated doctors near you, sorted by distance.
        </p>
      </div>

      {/* Location permission card */}
      {status === STATUS.IDLE && (
        <div style={{
          background: 'linear-gradient(135deg, #eef0ff, #f3f0ff)', borderRadius: '20px',
          padding: '48px 36px', textAlign: 'center', border: '1px solid #ddd6fe',
          marginBottom: '32px'
        }}>
          <div style={{ fontSize: '56px', marginBottom: '16px' }}>🗺️</div>
          <h2 style={{ fontWeight: '700', fontSize: '1.4rem', color: '#1e1b4b', marginBottom: '10px' }}>
            Find Doctors Near You
          </h2>
          <p style={{ color: '#64748b', marginBottom: '28px', maxWidth: '400px', margin: '0 auto 28px', lineHeight: '1.6' }}>
            We'll use your location to show you doctors in your area. Your location is never stored or shared.
          </p>
          <button
            id="enable-location-btn"
            className="btn-primary"
            onClick={requestLocation}
            style={{ fontSize: '15px', padding: '12px 32px' }}
          >
            📍 Enable Location Access
          </button>
        </div>
      )}

      {status === STATUS.LOCATING && (
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          padding: '60px 20px', gap: '16px'
        }}>
          <div style={{
            width: '54px', height: '54px', borderRadius: '50%', border: '4px solid #eef0ff',
            borderTop: '4px solid var(--primary)', animation: 'spin 1s linear infinite'
          }} />
          <p style={{ color: 'var(--text-secondary)', fontWeight: '600' }}>Detecting your location…</p>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      )}

      {(status === STATUS.ERROR || status === STATUS.DENIED) && (
        <div style={{
          background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '16px',
          padding: '28px', marginBottom: '28px', textAlign: 'center'
        }}>
          <p style={{ fontSize: '36px', marginBottom: '10px' }}>⚠️</p>
          <p style={{ fontWeight: '700', color: '#991b1b', marginBottom: '8px' }}>Location Unavailable</p>
          <p style={{ color: '#b91c1c', fontSize: '14px', marginBottom: '20px' }}>{errorMsg}</p>
          <button className="btn-primary" onClick={requestLocation}>Try Again</button>
        </div>
      )}

      {status === STATUS.SUCCESS && userCoords && (
        <>
          {/* User location banner */}
          <div style={{
            background: 'linear-gradient(135deg, #dcfce7, #bbf7d0)', borderRadius: '14px',
            padding: '14px 20px', marginBottom: '20px', border: '1px solid #86efac',
            display: 'flex', alignItems: 'center', gap: '10px'
          }}>
            <span style={{ fontSize: '20px' }}>✅</span>
            <div>
              <p style={{ fontWeight: '700', color: '#166534', fontSize: '14px' }}>Location detected!</p>
              <p style={{ color: '#15803d', fontSize: '13px' }}>
                {userCoords.lat.toFixed(4)}°N, {userCoords.lon.toFixed(4)}°E
              </p>
            </div>
            <button
              onClick={requestLocation}
              style={{
                marginLeft: 'auto', fontSize: '12px', color: '#166534',
                background: 'rgba(255,255,255,0.6)', border: '1px solid #86efac',
                borderRadius: '8px', padding: '5px 12px', cursor: 'pointer', fontWeight: '600'
              }}
            >↻ Refresh</button>
          </div>

          {/* ── Interactive Leaflet Map with Doctor Markers ───────────────── */}
          <div style={{
            borderRadius: '20px', overflow: 'hidden', marginBottom: '24px',
            border: '2px solid var(--border-card)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.10)'
          }}>
            {/* Map legend */}
            <div style={{
              background: 'var(--bg-card)', padding: '10px 16px',
              display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap',
              borderBottom: '1px solid var(--border-card)'
            }}>
              <span style={{ fontWeight: '700', fontSize: '14px', color: 'var(--text-primary)' }}>
                🗺️ Doctor Map
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'linear-gradient(135deg,#5f6FFF,#818cf8)', border: '2px solid white', boxShadow: '0 0 4px rgba(95,111,255,0.4)' }} />
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>You</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'linear-gradient(135deg,#22c55e,#16a34a)', border: '2px solid white', boxShadow: '0 0 4px rgba(34,197,94,0.4)' }} />
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Available</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'linear-gradient(135deg,#94a3b8,#64748b)', border: '2px solid white', boxShadow: '0 0 4px rgba(148,163,184,0.4)' }} />
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Unavailable</span>
              </div>
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)', marginLeft: 'auto' }}>
                {doctorsWithDistance.length} doctor{doctorsWithDistance.length !== 1 ? 's' : ''} on map
              </span>
            </div>

            <MapContainer
              center={[userCoords.lat, userCoords.lon]}
              zoom={11}
              style={{ height: '420px', width: '100%' }}
              scrollWheelZoom={true}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {/* Radius circle */}
              <Circle
                center={[userCoords.lat, userCoords.lon]}
                radius={radius * 1000}
                pathOptions={{
                  color: '#5f6FFF',
                  fillColor: '#5f6FFF',
                  fillOpacity: 0.06,
                  weight: 2,
                  dashArray: '8 4'
                }}
              />

              {/* User marker */}
              <Marker position={[userCoords.lat, userCoords.lon]} icon={userIcon}>
                <Popup>
                  <div style={{ fontFamily: 'Outfit, sans-serif', textAlign: 'center' }}>
                    <strong style={{ fontSize: '14px' }}>📍 Your Location</strong>
                    <br />
                    <span style={{ fontSize: '12px', color: '#666' }}>
                      {userCoords.lat.toFixed(4)}°N, {userCoords.lon.toFixed(4)}°E
                    </span>
                  </div>
                </Popup>
              </Marker>

              {/* Doctor markers */}
              {doctorsWithDistance.map((doc) => {
                if (doc._lat == null || doc._lng == null) return null;
                return (
                  <Marker
                    key={doc._id}
                    position={[doc._lat, doc._lng]}
                    icon={doc.available ? doctorAvailableIcon : doctorUnavailableIcon}
                    eventHandlers={{
                      click: () => setSelectedDoctor(doc._id),
                    }}
                  >
                    <Popup>
                      <div style={{ fontFamily: 'Outfit, sans-serif', minWidth: '200px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                          <img
                            src={doc.image}
                            alt={doc.name}
                            style={{
                              width: '44px', height: '44px', borderRadius: '50%',
                              objectFit: 'cover', border: '2px solid #eef0ff'
                            }}
                          />
                          <div>
                            <strong style={{ fontSize: '14px', color: '#1e293b' }}>{doc.name}</strong>
                            <div style={{ fontSize: '11px', color: '#5f6FFF', fontWeight: '600' }}>
                              {doc.speciality}
                            </div>
                          </div>
                        </div>
                        <div style={{ fontSize: '12px', color: '#64748b', lineHeight: '1.5', marginBottom: '6px' }}>
                          🏥 {doc.address?.line1}<br />
                          📍 {doc.address?.line2}
                        </div>
                        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '6px', fontSize: '12px' }}>
                          <span style={{
                            color: doc.available ? '#16a34a' : '#94a3b8',
                            fontWeight: '600'
                          }}>
                            {doc.available ? '● Available' : '● Unavailable'}
                          </span>
                          <span style={{ color: '#0891b2', fontWeight: '600' }}>
                            {doc.distance} km away
                          </span>
                        </div>
                        {doc.fees && (
                          <div style={{ fontSize: '12px', color: '#5f6FFF', fontWeight: '700', marginBottom: '8px' }}>
                            ₹{doc.fees} / visit
                          </div>
                        )}
                        <button
                          onClick={() => { navigate(`/appointments/${doc._id}`); scrollTo(0, 0); }}
                          style={{
                            width: '100%', padding: '6px 0', borderRadius: '8px',
                            background: 'linear-gradient(135deg, #5f6FFF, #818cf8)',
                            color: 'white', border: 'none', fontWeight: '600',
                            fontSize: '12px', cursor: 'pointer', fontFamily: 'Outfit, sans-serif'
                          }}
                        >
                          Book Appointment →
                        </button>
                      </div>
                    </Popup>
                  </Marker>
                );
              })}

              <FitBounds userCoords={userCoords} doctors={doctorsWithDistance} />
            </MapContainer>
          </div>

          {/* Filters */}
          <div style={{
            background: 'var(--bg-card)', borderRadius: '14px', padding: '18px 20px',
            marginBottom: '24px', border: '1px solid var(--border-card)',
            display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center'
          }}>
            {/* Radius selector */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>
                Radius:
              </span>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {RADIUS_OPTIONS.map(r => (
                  <button
                    key={r}
                    onClick={() => setRadius(r)}
                    style={{
                      padding: '5px 14px', borderRadius: '999px', border: '2px solid',
                      borderColor: radius === r ? 'var(--primary)' : 'var(--border)',
                      background: radius === r ? 'var(--primary)' : 'transparent',
                      color: radius === r ? 'white' : 'var(--text-primary)',
                      fontWeight: '600', fontSize: '13px', cursor: 'pointer', transition: 'all 0.2s'
                    }}
                  >
                    {r} km
                  </button>
                ))}
              </div>
            </div>

            {/* Available only toggle */}
            <label style={{
              display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px',
              fontWeight: '600', color: 'var(--text-secondary)', cursor: 'pointer'
            }}>
              <input
                type="checkbox"
                checked={showOnlyAvailable}
                onChange={(e) => setShowOnlyAvailable(e.target.checked)}
                style={{ accentColor: '#5f6FFF', width: '16px', height: '16px' }}
              />
              Available only
            </label>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              style={{
                marginLeft: 'auto', padding: '8px 14px', borderRadius: '10px',
                border: '2px solid var(--border)', fontSize: '13px', cursor: 'pointer',
                background: 'var(--input-bg)', color: 'var(--text-primary)', fontFamily: 'Outfit, sans-serif'
              }}
            >
              <option value="distance">Nearest First</option>
              <option value="fee-asc">Fee: Low to High</option>
              <option value="rating">Highest Rated</option>
            </select>

            {/* Count */}
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              {doctorsWithDistance.length} doctor{doctorsWithDistance.length !== 1 ? 's' : ''} within {radius} km
            </span>
          </div>

          {/* Results */}
          {doctorsWithDistance.length === 0 ? (
            <div style={{
              textAlign: 'center', padding: '60px 20px', background: 'var(--bg-card)',
              borderRadius: '16px', border: '1px solid var(--border-card)'
            }}>
              <p style={{ fontSize: '48px', marginBottom: '12px' }}>🏥</p>
              <p style={{ fontWeight: '700', fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '8px' }}>
                No doctors found within {radius} km
              </p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '20px' }}>
                Try increasing the radius to find more doctors.
              </p>
              <button className="btn-outline" onClick={() => setRadius(500)}>
                Search All Distances
              </button>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '20px'
            }}>
              {doctorsWithDistance.map(doc => (
                <DoctorMapCard
                  key={doc._id}
                  doc={doc}
                  isSelected={selectedDoctor === doc._id}
                  onSelect={() => setSelectedDoctor(doc._id)}
                  onBook={() => { navigate(`/appointments/${doc._id}`); scrollTo(0, 0); }}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

// ── Doctor card designed for the nearby doctors page ─────────────────────────
const DoctorMapCard = ({ doc, isSelected, onSelect, onBook }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    if (isSelected && cardRef.current) {
      cardRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [isSelected]);

  return (
    <div
      ref={cardRef}
      onClick={onSelect}
      id={`nearby-doc-${doc._id}`}
      style={{
        borderRadius: '16px', overflow: 'hidden',
        background: 'var(--bg-card)',
        border: isSelected ? '2px solid #5f6FFF' : '1px solid var(--border-card)',
        cursor: 'pointer',
        transition: 'all 0.25s ease',
        boxShadow: isSelected ? '0 4px 24px rgba(95,111,255,0.18)' : '0 2px 8px rgba(0,0,0,0.04)',
        transform: isSelected ? 'scale(1.02)' : 'scale(1)',
      }}
    >
      {/* Top section with image + info */}
      <div style={{ display: 'flex', gap: '14px', padding: '16px' }}>
        <div style={{
          width: '72px', height: '72px', borderRadius: '14px', overflow: 'hidden', flexShrink: 0,
          background: 'linear-gradient(135deg, #eef0ff, #ddd6fe)',
        }}>
          <img
            src={doc.image}
            alt={doc.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <h3 style={{ fontWeight: '700', fontSize: '15px', color: 'var(--text-primary)', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {doc.name}
            </h3>
            <div style={{
              width: '8px', height: '8px', borderRadius: '50%', flexShrink: 0,
              background: doc.available ? '#22c55e' : '#94a3b8'
            }} />
          </div>
          <p style={{ fontSize: '12px', color: '#5f6FFF', fontWeight: '600', margin: '0 0 4px 0' }}>
            {doc.speciality}
          </p>
          {doc.totalReviews > 0 && (
            <p style={{ fontSize: '11px', color: '#ca8a04', margin: '0 0 2px 0' }}>
              ★ {doc.averageRating}
              <span style={{ color: '#94a3b8', marginLeft: '4px' }}>({doc.totalReviews})</span>
            </p>
          )}
        </div>
      </div>

      {/* Bottom info bar */}
      <div style={{
        padding: '10px 16px',
        background: isSelected ? 'rgba(95,111,255,0.05)' : 'transparent',
        borderTop: '1px solid var(--border-card)'
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 14px', alignItems: 'center', marginBottom: '8px' }}>
          <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
            🏥 {doc.address?.line1}
          </span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 16px', alignItems: 'center' }}>
          <span style={{ fontSize: '12px', color: '#0891b2', fontWeight: '700' }}>
            📍 {doc.distance} km
          </span>
          {doc.fees && (
            <span style={{
              fontSize: '12px', fontWeight: '700', color: '#5f6FFF',
              background: 'linear-gradient(135deg, #eef0ff, #ddd6fe)',
              borderRadius: '999px', padding: '2px 10px'
            }}>
              ₹{doc.fees}
            </span>
          )}
          {doc.phone && (
            <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
              📞 {doc.phone}
            </span>
          )}
          <button
            onClick={(e) => { e.stopPropagation(); onBook(); }}
            style={{
              marginLeft: 'auto', padding: '5px 16px', borderRadius: '8px',
              background: 'linear-gradient(135deg, #5f6FFF, #818cf8)',
              color: 'white', border: 'none', fontWeight: '600',
              fontSize: '12px', cursor: 'pointer', fontFamily: 'Outfit, sans-serif',
              transition: 'transform 0.2s, box-shadow 0.2s'
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(95,111,255,0.35)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            Book →
          </button>
        </div>
      </div>
    </div>
  );
};

export default NearbyDoctors;
