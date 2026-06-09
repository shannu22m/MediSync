import React, { useContext, useState } from 'react'
import { AppContext } from '../context/AppContext';
import axios from 'axios'
import { toast } from 'react-toastify';

const MyProfile = () => {
  const { userInfo, setUserInfo, utoken, fetchUserInfo, backendUrl } = useContext(AppContext)
  const [isEdit, setIsEdit] = useState(false);
  const [image, setImage] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const saveInfo = async () => {
    setIsSaving(true);
    try {
      const fd = new FormData();
      fd.append('name', userInfo.name);
      fd.append('email', userInfo.email);
      fd.append('phone', userInfo.phone);
      fd.append('address', JSON.stringify(userInfo.address));
      fd.append('gender', userInfo.gender);
      fd.append('dob', userInfo.dob);
      image && fd.append('image', image);
      const { data } = await axios.post(`${backendUrl}/api/user/edit-info`, fd, { headers: { utoken } });
      if (data.success) {
        toast.success(data.message);
        await fetchUserInfo();
        setImage(false);
        setIsEdit(false);
      } else {
        throw new Error("Failed to update user profile");
      }
    } catch (err) {
      console.log(err.message || "Something went wrong");
      toast.error(err.message || "Something went wrong");
    } finally {
      setIsSaving(false);
    }
  }

  if (!userInfo) return null;

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto' }}>
      {/* Page header */}
      <div style={{ marginBottom: '28px' }}>
        <p style={{ color: '#5f6FFF', fontWeight: '600', fontSize: '14px', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '6px' }}>
          Account
        </p>
        <h1 style={{ fontWeight: '800', fontSize: '2rem', color: 'var(--text-primary)', marginBottom: '8px' }}>
          My Profile
        </h1>
      </div>

      {/* Profile card */}
      <div style={{
        background: 'var(--bg-card)', borderRadius: '24px',
        boxShadow: '0 8px 40px rgba(95,111,255,0.1)',
        border: '1px solid var(--border-card)', overflow: 'hidden'
      }}>
        {/* Header banner */}
        <div style={{
          background: 'linear-gradient(135deg, #5f6FFF 0%, #7c3aed 100%)',
          height: '120px', position: 'relative'
        }}>
          <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '160px', height: '160px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
          <div style={{ position: 'absolute', bottom: '-30px', left: '20%', width: '100px', height: '100px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
        </div>

        {/* Avatar area */}
        <div style={{ padding: '0 32px', marginTop: '-50px', position: 'relative', zIndex: 10 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '20px', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative' }}>
              <div style={{
                width: '100px', height: '100px', borderRadius: '24px', overflow: 'hidden',
                border: '4px solid var(--bg-card)', boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
                background: 'linear-gradient(135deg, #eef0ff, #ddd6fe)'
              }}>
                <img
                  src={image ? URL.createObjectURL(image) : userInfo.image}
                  alt="profile"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              {isEdit && (
                <label htmlFor="profileImage" style={{
                  position: 'absolute', bottom: '-4px', right: '-4px',
                  width: '32px', height: '32px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, #5f6FFF, #7c3aed)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', fontSize: '14px', border: '3px solid var(--bg-card)',
                  boxShadow: '0 2px 8px rgba(95,111,255,0.3)'
                }}>
                  📷
                  <input id="profileImage" type="file" accept="image/*" hidden
                    onChange={(e) => setImage(e.target.files[0])} />
                </label>
              )}
            </div>

            <div style={{ flex: 1, paddingBottom: '8px' }}>
              {isEdit ? (
                <input
                  type="text"
                  value={userInfo.name}
                  onChange={(e) => setUserInfo(prev => ({ ...prev, name: e.target.value }))}
                  className="contact-input"
                  style={{ fontSize: '20px', fontWeight: '700', padding: '6px 12px', maxWidth: '300px' }}
                />
              ) : (
                <h2 style={{ fontWeight: '800', fontSize: '1.5rem', color: 'var(--text-primary)', margin: '0 0 2px 0' }}>
                  {userInfo.name}
                </h2>
              )}
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', margin: 0 }}>{userInfo.email}</p>
            </div>

            {/* Action buttons */}
            <div style={{ display: 'flex', gap: '10px', paddingBottom: '8px' }}>
              {isEdit ? (
                <>
                  <button
                    onClick={() => { setIsEdit(false); setImage(false); }}
                    className="btn-outline"
                    style={{ fontSize: '13px', padding: '8px 20px', borderRadius: '10px' }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={saveInfo}
                    className="btn-primary"
                    disabled={isSaving}
                    style={{
                      fontSize: '13px', padding: '8px 20px', borderRadius: '10px',
                      display: 'flex', alignItems: 'center', gap: '6px',
                      opacity: isSaving ? 0.7 : 1
                    }}
                  >
                    {isSaving ? '⟳ Saving...' : '💾 Save Changes'}
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setIsEdit(true)}
                  className="btn-primary"
                  style={{ fontSize: '13px', padding: '8px 20px', borderRadius: '10px' }}
                >
                  ✏️ Edit Profile
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Profile sections */}
        <div style={{ padding: '28px 32px' }}>
          {/* Contact Information */}
          <div style={{
            background: 'var(--bg-subtle)', borderRadius: '16px', padding: '24px',
            marginBottom: '20px', border: '1px solid var(--border)'
          }}>
            <h3 style={{
              fontWeight: '700', fontSize: '14px', color: 'var(--text-primary)',
              marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px',
              textTransform: 'uppercase', letterSpacing: '0.5px'
            }}>
              <span style={{ fontSize: '16px' }}>📋</span> Contact Information
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: '16px 20px', alignItems: 'center' }}>
              {/* Email */}
              <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)' }}>Email</span>
              <span style={{ fontSize: '14px', color: 'var(--text-primary)' }}>{userInfo.email}</span>

              {/* Phone */}
              <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)' }}>Phone</span>
              {isEdit ? (
                <input
                  type="text"
                  value={userInfo.phone}
                  className="contact-input"
                  style={{ padding: '8px 12px', fontSize: '14px' }}
                  onChange={(e) => setUserInfo(prev => ({ ...prev, phone: e.target.value }))}
                />
              ) : (
                <span style={{ fontSize: '14px', color: 'var(--text-primary)' }}>
                  {userInfo.phone || '—'}
                </span>
              )}

              {/* Address */}
              <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)', alignSelf: 'start', paddingTop: '8px' }}>Address</span>
              {isEdit ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <input
                    type="text"
                    value={userInfo.address?.line1 || ''}
                    className="contact-input"
                    placeholder="Address Line 1"
                    style={{ padding: '8px 12px', fontSize: '14px' }}
                    onChange={(e) => setUserInfo(prev => ({ ...prev, address: { ...prev.address, line1: e.target.value } }))}
                  />
                  <input
                    type="text"
                    value={userInfo.address?.line2 || ''}
                    className="contact-input"
                    placeholder="Address Line 2"
                    style={{ padding: '8px 12px', fontSize: '14px' }}
                    onChange={(e) => setUserInfo(prev => ({ ...prev, address: { ...prev.address, line2: e.target.value } }))}
                  />
                </div>
              ) : (
                <div style={{ fontSize: '14px', color: 'var(--text-primary)', lineHeight: '1.5' }}>
                  <div>{userInfo.address?.line1 || '—'}</div>
                  {userInfo.address?.line2 && <div>{userInfo.address.line2}</div>}
                </div>
              )}
            </div>
          </div>

          {/* Basic Information */}
          <div style={{
            background: 'var(--bg-subtle)', borderRadius: '16px', padding: '24px',
            border: '1px solid var(--border)'
          }}>
            <h3 style={{
              fontWeight: '700', fontSize: '14px', color: 'var(--text-primary)',
              marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px',
              textTransform: 'uppercase', letterSpacing: '0.5px'
            }}>
              <span style={{ fontSize: '16px' }}>👤</span> Basic Information
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: '16px 20px', alignItems: 'center' }}>
              {/* Gender */}
              <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)' }}>Gender</span>
              {isEdit ? (
                <select
                  value={userInfo.gender || ''}
                  className="contact-input"
                  style={{ padding: '8px 12px', fontSize: '14px', cursor: 'pointer' }}
                  onChange={(e) => setUserInfo(prev => ({ ...prev, gender: e.target.value }))}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              ) : (
                <span style={{ fontSize: '14px', color: 'var(--text-primary)' }}>
                  {userInfo.gender || '—'}
                </span>
              )}

              {/* Birthday */}
              <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)' }}>Birthday</span>
              {isEdit ? (
                <input
                  type="date"
                  value={userInfo.dob || ''}
                  className="contact-input"
                  style={{ padding: '8px 12px', fontSize: '14px' }}
                  onChange={(e) => setUserInfo(prev => ({ ...prev, dob: e.target.value }))}
                />
              ) : (
                <span style={{ fontSize: '14px', color: 'var(--text-primary)' }}>
                  {userInfo.dob ? new Date(userInfo.dob).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : '—'}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MyProfile