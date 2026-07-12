import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import './Register.css'

const BENEFITS = [
  'Access to private collections before public release',
  'Bespoke commission privileges with master artisans',
  'Invitations to exclusive private preview events',
  'Dedicated personal concierge service',
  'Members-only pricing on select pieces',
]

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', email: '', password: '', confirm: '', agreed: false })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [step, setStep] = useState(1)

  const validate = () => {
    const e = {}
    if (!form.username.trim() || form.username.length < 2) e.username = 'Username must be at least 2 characters'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.password || form.password.length < 6) e.password = 'Password must be at least 6 characters'
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match'
    if (!form.agreed) e.agreed = 'You must accept the terms to continue'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    setTimeout(() => {
      try {
        register(form.username, form.email, form.password)
        navigate('/')
      } catch (err) {
        setErrors({ submit: err.message })
        setLoading(false)
      }
    }, 1200)
  }

  const pageVariants = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 } }

  const strength = (() => {
    const p = form.password
    if (!p) return 0
    let s = 0
    if (p.length >= 6) s++
    if (p.length >= 10) s++
    if (/[A-Z]/.test(p)) s++
    if (/[0-9]/.test(p)) s++
    if (/[^A-Za-z0-9]/.test(p)) s++
    return s
  })()
  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong', 'Excellent'][strength]
  const strengthColor = ['', '#f87171', '#fbbf24', '#a3e635', '#34d399', '#c9a84c'][strength]

  return (
    <motion.div
      className="auth-page page-wrapper"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.5 }}
    >
      <div className="auth-bg">
        <img src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=1920&q=80" alt="" />
        <div className="auth-bg-overlay" style={{ background: 'linear-gradient(135deg, rgba(8,8,16,0.9) 0%, rgba(8,8,16,0.8) 50%, rgba(8,8,16,0.7) 100%)' }} />
      </div>

      <div className="auth-grid">
        {/* Left */}
        <div className="auth-left">
          <div className="auth-left-content">
            <Link to="/" className="auth-logo">
              <svg width="36" height="36" viewBox="0 0 54 54" fill="none">
                <polygon points="27,3 51,15 51,39 27,51 3,39 3,15" stroke="url(#rlg)" strokeWidth="1.5" fill="none"/>
                <polygon points="27,12 42,20.5 42,33.5 27,42 12,33.5 12,20.5" stroke="url(#rlg)" strokeWidth="1" fill="none" opacity="0.5"/>
                <circle cx="27" cy="27" r="4" fill="url(#rlg)"/>
                <defs>
                  <linearGradient id="rlg" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f0d07a"/>
                    <stop offset="100%" stopColor="#8a6b2a"/>
                  </linearGradient>
                </defs>
              </svg>
              <span className="auth-logo-text">LUXE</span>
            </Link>

            <div className="auth-left-text">
              <div className="section-eyebrow">Exclusive Membership</div>
              <h1 className="auth-left-title">
                Join the Inner<br />Circle of Luxury
              </h1>
              <div className="gold-divider" />
              <p className="auth-left-desc">
                Membership is by application. A dedicated concierge will personally curate your LUXE experience.
              </p>
            </div>

            <div className="register-benefits">
              <div className="register-benefits-title">Member Privileges</div>
              {BENEFITS.map((b, i) => (
                <motion.div
                  key={b}
                  className="benefit-item"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                >
                  <div className="benefit-icon">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                      <path d="M20 6L9 17l-5-5" stroke="#080810" strokeWidth="3" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <span>{b}</span>
                </motion.div>
              ))}
            </div>

            <div className="register-testimonial">
              <div className="register-testimonial-stars">★★★★★</div>
              <p>"Joining LUXE was a decision I made once and have never questioned. The experience is simply unmatched."</p>
              <cite>— Alexandra M., Member since 2018</cite>
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <div className="auth-right">
          <div className="auth-form-wrap">
            <div className="auth-form-header">
              <h2 className="auth-form-title">Create Account</h2>
              <p className="auth-form-subtitle">
                Already a member?{' '}
                <Link to="/login" className="auth-switch-link">Sign in</Link>
              </p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit} noValidate>
              {errors.submit && (
                <motion.div
                  className="auth-error"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
                    <line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    <line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  {errors.submit}
                </motion.div>
              )}

              <div className="register-form-row">
                <div className="auth-field">
                  <label className="auth-label">Username</label>
                  <div className="auth-input-wrap">
                    <svg className="auth-input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="1.5"/>
                      <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                    <input
                      type="text"
                      className={`auth-input ${errors.username ? 'error' : ''}`}
                      placeholder="Your name"
                      value={form.username}
                      onChange={e => { setForm(f => ({ ...f, username: e.target.value })); setErrors(er => ({ ...er, username: '' })) }}
                    />
                  </div>
                  {errors.username && <span className="field-error">{errors.username}</span>}
                </div>

                <div className="auth-field">
                  <label className="auth-label">Email Address</label>
                  <div className="auth-input-wrap">
                    <svg className="auth-input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="1.5"/>
                      <polyline points="22,6 12,13 2,6" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                    <input
                      type="email"
                      className={`auth-input ${errors.email ? 'error' : ''}`}
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={e => { setForm(f => ({ ...f, email: e.target.value })); setErrors(er => ({ ...er, email: '' })) }}
                    />
                  </div>
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>
              </div>

              <div className="auth-field">
                <label className="auth-label">Password</label>
                <div className="auth-input-wrap">
                  <svg className="auth-input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M7 11V7a5 5 0 0110 0v4" stroke="currentColor" strokeWidth="1.5"/>
                  </svg>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className={`auth-input ${errors.password ? 'error' : ''}`}
                    placeholder="Min. 6 characters"
                    value={form.password}
                    onChange={e => { setForm(f => ({ ...f, password: e.target.value })); setErrors(er => ({ ...er, password: '' })) }}
                  />
                  <button type="button" className="auth-eye-btn" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                        <line x1="1" y1="1" x2="23" y2="23" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" strokeWidth="1.5"/>
                        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5"/>
                      </svg>
                    )}
                  </button>
                </div>
                {form.password && (
                  <div className="password-strength">
                    <div className="strength-bars">
                      {[1,2,3,4,5].map(n => (
                        <div key={n} className="strength-bar" style={{ background: n <= strength ? strengthColor : 'rgba(255,255,255,0.1)' }} />
                      ))}
                    </div>
                    <span className="strength-label" style={{ color: strengthColor }}>{strengthLabel}</span>
                  </div>
                )}
                {errors.password && <span className="field-error">{errors.password}</span>}
              </div>

              <div className="auth-field">
                <label className="auth-label">Confirm Password</label>
                <div className="auth-input-wrap">
                  <svg className="auth-input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="1.5"/>
                  </svg>
                  <input
                    type="password"
                    className={`auth-input ${errors.confirm ? 'error' : ''}`}
                    placeholder="Repeat your password"
                    value={form.confirm}
                    onChange={e => { setForm(f => ({ ...f, confirm: e.target.value })); setErrors(er => ({ ...er, confirm: '' })) }}
                  />
                </div>
                {errors.confirm && <span className="field-error">{errors.confirm}</span>}
              </div>

              <div className="auth-field">
                <label className={`terms-check ${errors.agreed ? 'error' : ''}`}>
                  <input
                    type="checkbox"
                    checked={form.agreed}
                    onChange={e => { setForm(f => ({ ...f, agreed: e.target.checked })); setErrors(er => ({ ...er, agreed: '' })) }}
                  />
                  <div className="check-box">
                    {form.agreed && (
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                        <path d="M20 6L9 17l-5-5" stroke="#080810" strokeWidth="3" strokeLinecap="round"/>
                      </svg>
                    )}
                  </div>
                  <span>I accept the <a href="#" className="terms-link">Terms of Membership</a> and <a href="#" className="terms-link">Privacy Policy</a></span>
                </label>
                {errors.agreed && <span className="field-error">{errors.agreed}</span>}
              </div>

              <button type="submit" className={`auth-submit btn-gold ${loading ? 'loading' : ''}`} disabled={loading}>
                {loading ? (
                  <span className="auth-spinner" />
                ) : (
                  <span>Create LUXE Account</span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
