import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { NavLink, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import Notifications from "./Notifications";

const NavBar = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const { utoken, setutoken, userInfo, darkMode, toggleDarkMode } = useContext(AppContext);

  const logout = () => {
    setutoken(false);
    localStorage.removeItem("utoken");
  };

  return (
    <div className="navbar-wrapper" style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      marginBottom: '28px', padding: '10px 0', position: 'sticky', top: 0,
      zIndex: 100, background: 'var(--nav-bg)', backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border-card)'
    }}>
      {/* Logo */}
      <div style={{ flex: '1', minWidth: 0 }}>
        <img
          onClick={() => navigate("/")}
          src={assets.logo}
          alt="logo"
          style={{ width: '160px', cursor: 'pointer' }}
        />
      </div>

      {/* Desktop nav */}
      <ul style={{ display: 'flex', alignItems: 'center', gap: '4px', listStyle: 'none', margin: 0, padding: 0 }}
        className="hidden md:flex">
        {[
          { label: 'HOME', to: '/' },
          { label: 'ALL DOCTORS', to: '/doctors' },
          { label: 'NEARBY', to: '/nearby-doctors' },
          { label: 'CONTACT', to: '/contact' },
          { label: 'ABOUT', to: '/about' },
        ].map(link => (
          <NavLink key={link.to} to={link.to} className="cursor-pointer">
            <li style={{ padding: '6px 12px', fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>
              {link.label}
            </li>
            <hr className="hidden border-none outline-none h-0.5 w-3/5 bg-[#5f6FFF] m-auto" />
          </NavLink>
        ))}
      </ul>

      {/* Right section */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: '1', justifyContent: 'flex-end' }}>

        {/* Dark Mode Toggle */}
        <button
          id="dark-mode-toggle"
          onClick={toggleDarkMode}
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          style={{
            width: '42px', height: '24px', borderRadius: '999px', border: 'none', cursor: 'pointer',
            background: darkMode ? 'var(--primary)' : '#cbd5e1', position: 'relative',
            transition: 'background 0.3s', flexShrink: 0, display: 'flex', alignItems: 'center',
            padding: '2px'
          }}
        >
          <div style={{
            width: '20px', height: '20px', borderRadius: '50%', background: 'white',
            transition: 'transform 0.3s',
            transform: darkMode ? 'translateX(18px)' : 'translateX(0)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px'
          }}>
            {darkMode ? '🌙' : '☀️'}
          </div>
        </button>

        {utoken && userInfo ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Notifications />
            <div style={{ position: 'relative' }} className="group">
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                <img
                  src={userInfo.image}
                  alt="profile"
                  style={{ width: '34px', height: '34px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--primary)' }}
                />
                <img src={assets.dropdown_icon} alt="drop down" style={{ width: '12px' }} />
              </div>
              <div style={{
                position: 'absolute', top: '100%', right: 0, marginTop: '8px',
                background: 'var(--bg-card)', borderRadius: '12px', minWidth: '180px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.15)', border: '1px solid var(--border-card)',
                overflow: 'hidden', zIndex: 200
              }} className="hidden group-hover:block">
                {[
                  { label: '👤 My Profile', to: '/my-profile' },
                  { label: '📅 My Appointments', to: '/my-appointments' },
                  { label: '❤️ My Favourites', to: '/favourites' },
                ].map(item => (
                  <NavLink key={item.to} to={item.to}>
                    <p style={{
                      padding: '12px 16px', fontSize: '14px', color: 'var(--text-primary)',
                      cursor: 'pointer', transition: 'background 0.15s', fontWeight: '500'
                    }}
                      onMouseEnter={e => e.target.style.background = 'var(--primary-light)'}
                      onMouseLeave={e => e.target.style.background = 'transparent'}
                    >{item.label}</p>
                  </NavLink>
                ))}
                <div style={{ borderTop: '1px solid var(--border)' }}>
                  <p style={{
                    padding: '12px 16px', fontSize: '14px', color: '#ef4444',
                    cursor: 'pointer', fontWeight: '600'
                  }}
                    onClick={logout}
                  >🚪 Logout</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <NavLink to="/login" className="hidden md:block">
            <button className="btn-primary" style={{ fontSize: '14px', padding: '9px 22px' }}>
              Login / Sign Up
            </button>
          </NavLink>
        )}
      </div>

      {/* Mobile hamburger */}
      <img
        src={assets.menu_icon}
        alt="menu"
        className="w-7 mx-1 md:hidden"
        onClick={() => setShowMenu(true)}
        style={{ cursor: 'pointer' }}
      />

      {/* Mobile drawer */}
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0,
        width: showMenu ? '100%' : '0',
        background: 'var(--bg-card)', zIndex: 300, overflow: 'hidden',
        transition: 'width 0.3s ease'
      }} className="md:hidden">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px' }}>
          <img src={assets.logo} alt="logo" style={{ width: '140px' }} />
          <img
            onClick={() => setShowMenu(false)}
            src={assets.cross_icon}
            alt="close"
            style={{ height: '36px', cursor: 'pointer' }}
          />
        </div>
        <ul style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '40px', gap: '12px', listStyle: 'none', padding: 0 }}
          className="mobile-menu">
          {[
            { label: 'HOME', to: '/' },
            { label: 'ALL DOCTORS', to: '/doctors' },
            { label: 'NEARBY DOCTORS', to: '/nearby-doctors' },
            { label: 'CONTACT', to: '/contact' },
            { label: 'ABOUT', to: '/about' },
          ].map(link => (
            <NavLink key={link.to} onClick={() => setShowMenu(false)} to={link.to}>
              <p style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-primary)', padding: '8px 20px', borderRadius: '8px' }}>
                {link.label}
              </p>
            </NavLink>
          ))}
          {!utoken && (
            <NavLink to="/login" onClick={() => setShowMenu(false)}>
              <button className="btn-primary" style={{ marginTop: '12px' }}>Login / Sign Up</button>
            </NavLink>
          )}
        </ul>
      </div>
    </div>
  );
};

export default NavBar;
