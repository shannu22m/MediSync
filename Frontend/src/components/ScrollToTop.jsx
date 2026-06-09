import React, { useState, useEffect } from 'react';

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggle = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', toggle);
    return () => window.removeEventListener('scroll', toggle);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      style={{
        position: 'fixed', bottom: '28px', right: '28px', zIndex: 999,
        width: '48px', height: '48px', borderRadius: '50%',
        background: 'linear-gradient(135deg, #5f6FFF, #7c3aed)',
        border: 'none', cursor: 'pointer', display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 6px 24px rgba(95,111,255,0.4)',
        transition: 'transform 0.3s, opacity 0.3s',
        fontSize: '20px', color: 'white',
        animation: 'fadeInUp 0.3s ease'
      }}
      onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px) scale(1.1)'}
      onMouseLeave={e => e.currentTarget.style.transform = ''}
    >
      ↑
    </button>
  );
};

export default ScrollToTop;
