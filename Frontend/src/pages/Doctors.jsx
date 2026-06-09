import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import Doctor from "../components/Doctor";
import { NavLink, useParams } from "react-router-dom";
import { specialityData } from "../assets/assets";

const Doctors = () => {
  const { allDoctors } = useContext(AppContext);
  const { speciality } = useParams();
  const [search, setSearch] = useState("");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sortBy, setSortBy] = useState("default"); // default | fee-asc | fee-desc | rating

  const filtered = allDoctors
    .filter((doc) => {
      const matchSpeciality = !speciality || doc.speciality === speciality;
      const matchSearch =
        !search ||
        doc.name.toLowerCase().includes(search.toLowerCase()) ||
        doc.speciality.toLowerCase().includes(search.toLowerCase()) ||
        (doc.address?.line2 || "").toLowerCase().includes(search.toLowerCase());
      const matchAvailable = !availableOnly || doc.available;
      return matchSpeciality && matchSearch && matchAvailable;
    })
    .sort((a, b) => {
      if (sortBy === "fee-asc") return (a.fees || 0) - (b.fees || 0);
      if (sortBy === "fee-desc") return (b.fees || 0) - (a.fees || 0);
      if (sortBy === "rating") return (b.averageRating || 0) - (a.averageRating || 0);
      return 0;
    });

  return (
    <div>
      {/* Search & filter bar */}
      <div style={{
        background: 'var(--bg-card)', borderRadius: '16px', padding: '20px 24px',
        marginBottom: '28px', boxShadow: '0 2px 16px rgba(95,111,255,0.08)',
        border: '1px solid var(--border-card)'
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
          {/* Search input */}
          <div style={{ flex: '1 1 240px', position: 'relative' }}>
            <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px' }}>🔍</span>
            <input
              id="doctor-search-input"
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by name, speciality or city..."
              className="search-bar"
              style={{
                width: '100%', padding: '10px 14px 10px 40px', borderRadius: '10px',
                border: '2px solid var(--border)', fontSize: '14px', outline: 'none',
                background: 'var(--input-bg)', color: 'var(--text-primary)'
              }}
            />
            {search && (
              <span
                onClick={() => setSearch("")}
                style={{
                  position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
                  cursor: 'pointer', color: '#94a3b8', fontSize: '18px'
                }}
              >×</span>
            )}
          </div>

          {/* Sort */}
          <select
            id="doctor-sort-select"
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            style={{
              padding: '10px 14px', borderRadius: '10px', border: '2px solid var(--border)',
              fontSize: '14px', cursor: 'pointer', background: 'var(--input-bg)',
              color: 'var(--text-primary)', outline: 'none', fontFamily: 'Outfit, sans-serif'
            }}
          >
            <option value="default">Sort: Default</option>
            <option value="fee-asc">Fee: Low → High</option>
            <option value="fee-desc">Fee: High → Low</option>
            <option value="rating">Highest Rated</option>
          </select>

          {/* Available toggle */}
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', whiteSpace: 'nowrap' }}>
            <div
              onClick={() => setAvailableOnly(p => !p)}
              style={{
                width: '44px', height: '24px', borderRadius: '999px',
                background: availableOnly ? 'var(--primary)' : '#cbd5e1',
                position: 'relative', transition: 'background 0.3s', cursor: 'pointer', flexShrink: 0
              }}
            >
              <div style={{
                width: '18px', height: '18px', borderRadius: '50%', background: 'white',
                position: 'absolute', top: '3px', transition: 'left 0.3s',
                left: availableOnly ? '23px' : '3px'
              }} />
            </div>
            <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)' }}>
              Available Only
            </span>
          </label>

          {/* Result count */}
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)', marginLeft: 'auto' }}>
            {filtered.length} doctor{filtered.length !== 1 ? 's' : ''} found
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '28px' }} className="doctors-main">
        {/* Speciality sidebar */}
        <div style={{ flexShrink: 0 }} className="flex flex-col speciality-menu gap-3 w-full sm:w-fit overflow">
          <p style={{ fontWeight: '700', fontSize: '13px', color: 'var(--text-secondary)', letterSpacing: '0.5px', textTransform: 'uppercase', padding: '0 4px', marginBottom: '4px' }}>
            Speciality
          </p>
          {specialityData.map((item) => (
            <NavLink
              key={item.speciality}
              to={speciality === item.speciality ? "/doctors" : `/doctors/${item.speciality}`}
            >
              <p className="speciality-pill" style={{
                padding: '9px 16px', borderRadius: '10px', fontSize: '14px', fontWeight: '600',
                border: '2px solid', cursor: 'pointer',
                borderColor: speciality === item.speciality ? 'var(--primary)' : 'var(--border)',
                background: speciality === item.speciality ? 'var(--primary)' : 'var(--bg-card)',
                color: speciality === item.speciality ? 'white' : 'var(--text-primary)',
                whiteSpace: 'nowrap', transition: 'all 0.2s'
              }}>
                {item.speciality}
              </p>
            </NavLink>
          ))}
        </div>

        {/* Doctor grid */}
        <div>
          {filtered.length === 0 ? (
            <div style={{
              textAlign: 'center', padding: '60px 20px',
              background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--border-card)'
            }}>
              <p style={{ fontSize: '48px', marginBottom: '12px' }}>🔍</p>
              <p style={{ fontWeight: '700', fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '8px' }}>
                No doctors found
              </p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                Try adjusting your search or filters.
              </p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 250px))', gap: '18px' }}
              className="grids">
              {filtered.map((doc) => (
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
          )}
        </div>
      </div>
    </div>
  );
};

export default Doctors;
