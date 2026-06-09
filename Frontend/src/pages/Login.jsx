import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const [currState, setCurrState] = useState("Login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { backendUrl, setutoken, utoken } = useContext(AppContext);

  const submitHandler = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (currState === "Login") {
        const url = backendUrl + "/api/user/login";
        const { data } = await axios.post(url, { email, password });
        if (data.success) {
          setutoken(data.token);
          localStorage.setItem("utoken", data.token);
        } else {
          throw new Error(data.message);
        }
      } else {
        const url = backendUrl + "/api/user/register";
        const { data } = await axios.post(url, { name, email, password });
        if (data.success) {
          setutoken(data.token);
          localStorage.setItem("utoken", data.token);
        } else {
          throw new Error(data.message);
        }
      }
    } catch (err) {
      console.log(err);
      toast.error(err.message || "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (utoken) {
      navigate("/");
    }
  }, [utoken]);

  return (
    <div style={{
      minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '40px 16px'
    }}>
      <div style={{
        display: 'flex', width: '100%', maxWidth: '960px',
        borderRadius: '28px', overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(95,111,255,0.15), 0 4px 20px rgba(0,0,0,0.06)',
        border: '1px solid var(--border-card)'
      }}>

        {/* Left decorative panel */}
        <div className="hidden md:flex" style={{
          flex: '0 0 380px',
          background: 'linear-gradient(160deg, #5f6FFF 0%, #7c3aed 50%, #4f46e5 100%)',
          flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
          padding: '48px 40px', position: 'relative', overflow: 'hidden'
        }}>
          {/* Decorative elements */}
          <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '240px', height: '240px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
          <div style={{ position: 'absolute', bottom: '-60px', left: '-40px', width: '180px', height: '180px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
          <div style={{ position: 'absolute', top: '50%', left: '-20px', width: '100px', height: '100px', borderRadius: '50%', background: 'rgba(255,255,255,0.03)' }} />

          <div style={{ position: 'relative', zIndex: 10, textAlign: 'center' }}>
            <div style={{
              width: '80px', height: '80px', borderRadius: '24px', margin: '0 auto 24px',
              background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(12px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '36px', border: '1px solid rgba(255,255,255,0.2)'
            }}>🩺</div>
            <h2 style={{
              color: 'white', fontWeight: '800', fontSize: '1.8rem',
              lineHeight: '1.2', marginBottom: '16px'
            }}>
              {currState === "Login" ? "Welcome Back!" : "Join MediSync"}
            </h2>
            <p style={{
              color: 'rgba(255,255,255,0.8)', fontSize: '15px',
              lineHeight: '1.7', maxWidth: '280px', margin: '0 auto 32px'
            }}>
              {currState === "Login"
                ? "Sign in to manage your appointments, track your health, and connect with doctors."
                : "Create a free account to book appointments with 100+ trusted doctors."}
            </p>

            {/* Feature pills */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { icon: '⚡', text: 'Instant Booking' },
                { icon: '🔒', text: 'Secure & Private' },
                { icon: '📱', text: 'Access Anywhere' },
              ].map((f, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: '10px',
                  background: 'rgba(255,255,255,0.1)', borderRadius: '12px',
                  padding: '10px 16px', border: '1px solid rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(8px)'
                }}>
                  <span style={{ fontSize: '16px' }}>{f.icon}</span>
                  <span style={{ color: 'white', fontSize: '13px', fontWeight: '600' }}>{f.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right form panel */}
        <div style={{
          flex: 1, background: 'var(--bg-card)', padding: '48px 40px',
          display: 'flex', flexDirection: 'column', justifyContent: 'center'
        }}>
          {/* Tab switcher */}
          <div style={{
            display: 'flex', gap: '4px', marginBottom: '32px',
            background: 'var(--bg-subtle)', borderRadius: '14px', padding: '4px'
          }}>
            {['Login', 'Sign up'].map(tab => (
              <button
                key={tab}
                onClick={() => setCurrState(tab)}
                style={{
                  flex: 1, padding: '10px 0', borderRadius: '11px',
                  border: 'none', cursor: 'pointer', fontWeight: '700',
                  fontSize: '14px', transition: 'all 0.3s ease',
                  fontFamily: 'Outfit, sans-serif',
                  background: currState === tab ? 'var(--gradient)' : 'transparent',
                  color: currState === tab ? 'white' : 'var(--text-secondary)',
                  boxShadow: currState === tab ? '0 4px 12px rgba(95,111,255,0.3)' : 'none'
                }}
              >{tab === 'Sign up' ? 'Create Account' : 'Sign In'}</button>
            ))}
          </div>

          <h1 style={{
            fontWeight: '800', fontSize: '1.6rem', color: 'var(--text-primary)',
            marginBottom: '4px'
          }}>
            {currState === "Login" ? "Sign in to your account" : "Create your account"}
          </h1>
          <p style={{
            color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '28px'
          }}>
            {currState === "Login"
              ? "Enter your credentials to access your dashboard"
              : "Fill in your details to get started for free"}
          </p>

          <form onSubmit={submitHandler} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {currState !== "Login" && (
              <div>
                <label style={{
                  display: 'block', fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)',
                  marginBottom: '8px', letterSpacing: '0.3px'
                }}>Full Name</label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px', opacity: 0.5 }}>👤</span>
                  <input
                    type="text"
                    className="contact-input"
                    placeholder="Enter your full name"
                    style={{ paddingLeft: '40px' }}
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                    required
                  />
                </div>
              </div>
            )}

            <div>
              <label style={{
                display: 'block', fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)',
                marginBottom: '8px', letterSpacing: '0.3px'
              }}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px', opacity: 0.5 }}>✉️</span>
                <input
                  type="email"
                  className="contact-input"
                  placeholder="you@example.com"
                  style={{ paddingLeft: '40px' }}
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  required
                />
              </div>
            </div>

            <div>
              <label style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)',
                marginBottom: '8px', letterSpacing: '0.3px'
              }}>
                Password
                {currState === "Login" && (
                  <a href="#" style={{ color: '#5f6FFF', fontSize: '12px', fontWeight: '600', textDecoration: 'none' }}>
                    Forgot password?
                  </a>
                )}
              </label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px', opacity: 0.5 }}>🔒</span>
                <input
                  type={showPassword ? "text" : "password"}
                  className="contact-input"
                  placeholder="Enter your password"
                  style={{ paddingLeft: '40px', paddingRight: '48px' }}
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(p => !p)}
                  style={{
                    position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px',
                    opacity: 0.5, padding: '4px'
                  }}
                >{showPassword ? '🙈' : '👁️'}</button>
              </div>
              {currState !== "Login" && (
                <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '6px' }}>
                  Must be at least 8 characters long
                </p>
              )}
            </div>

            <button
              type="submit"
              className="btn-primary"
              disabled={isSubmitting}
              style={{
                width: '100%', padding: '14px', fontSize: '15px', marginTop: '4px',
                borderRadius: '14px', opacity: isSubmitting ? 0.7 : 1,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
              }}
            >
              {isSubmitting ? (
                <>
                  <div style={{
                    width: '18px', height: '18px', borderRadius: '50%',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderTop: '2px solid white',
                    animation: 'spin 0.6s linear infinite'
                  }} />
                  {currState === "Login" ? "Signing in..." : "Creating account..."}
                </>
              ) : (
                currState === "Login" ? "Sign In →" : "Create Account →"
              )}
            </button>
          </form>

          {/* Divider */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '16px', margin: '24px 0'
          }}>
            <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '500' }}>
              {currState === "Login" ? "New to MediSync?" : "Already have an account?"}
            </span>
            <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
          </div>

          <button
            onClick={() => setCurrState(currState === "Login" ? "Sign up" : "Login")}
            className="btn-outline"
            style={{
              width: '100%', padding: '12px', borderRadius: '14px', fontSize: '14px'
            }}
          >
            {currState === "Login" ? "Create a Free Account" : "Sign In Instead"}
          </button>

          {/* Trust badges */}
          <div style={{
            display: 'flex', justifyContent: 'center', gap: '24px', marginTop: '28px',
            flexWrap: 'wrap'
          }}>
            {[
              { icon: '🔒', text: 'SSL Encrypted' },
              { icon: '🛡️', text: 'HIPAA Compliant' },
              { icon: '✅', text: 'Verified Doctors' },
            ].map((b, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ fontSize: '12px' }}>{b.icon}</span>
                <span style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: '500' }}>{b.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default Login;
