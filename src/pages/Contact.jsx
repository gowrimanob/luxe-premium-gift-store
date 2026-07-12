import { useState } from 'react'
import { motion } from 'framer-motion'
import './Contact.css'

const INQUIRIES = ['General', 'Bespoke Commission', 'Private Events', 'Press & Media', 'Partnership', 'Other']

const INFO_ITEMS = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    label: 'Maison LUXE',
    value: '12 Rue de la Paix, 75002 Paris, France',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    label: 'Private Concierge',
    value: '+33 1 42 61 00 00',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="1.5"/>
        <polyline points="22,6 12,13 2,6" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    label: 'Private Email',
    value: 'concierge@maison-luxe.com',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
        <polyline points="12,6 12,12 16,14" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    label: 'Atelier Hours',
    value: 'Mon – Sat: 10:00 – 19:00\nAppointments preferred',
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', inquiry: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1800)
  }

  const pageVariants = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 } }

  return (
    <motion.div className="contact-page page-wrapper" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.5 }}>
      {/* Hero */}
      <div className="contact-hero">
        <div className="contact-hero-bg">
          <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80" alt="" />
          <div className="contact-hero-overlay" />
        </div>
        <div className="contact-hero-content">
          <div className="section-eyebrow">Private Concierge</div>
          <h1 className="contact-hero-title">Begin the<br /><span className="gradient-text">Conversation</span></h1>
          <p className="contact-hero-subtitle">Our dedicated team is at your service, 24 hours a day.</p>
        </div>
      </div>

      <div className="contact-main">
        <div className="section-container">
          <div className="contact-grid">
            {/* Info */}
            <div className="contact-info-col">
              <h2 className="contact-info-title">Our Maison</h2>
              <p className="contact-info-desc">
                Whether you seek a bespoke commission, wish to attend a private preview, or simply desire to speak with one of our artisans — we are here.
              </p>
              <div className="contact-info-items">
                {INFO_ITEMS.map((item, i) => (
                  <motion.div
                    key={item.label}
                    className="info-item"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                  >
                    <div className="info-icon">{item.icon}</div>
                    <div>
                      <div className="info-label">{item.label}</div>
                      <div className="info-value" style={{ whiteSpace: 'pre-line' }}>{item.value}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="contact-feature-img">
                <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80" alt="Atelier" />
                <div className="contact-feature-overlay">
                  <span>The Atelier</span>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="contact-form-col">
              {submitted ? (
                <motion.div
                  className="contact-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <div className="contact-success-icon">
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
                      <path d="M20 6L9 17l-5-5" stroke="#c9a84c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="contact-success-title">Message Received</h3>
                  <p className="contact-success-desc">Thank you, {form.name}. Our concierge team will respond to your enquiry within 24 hours.</p>
                  <button className="btn-glass" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', inquiry: '', message: '' }) }}>
                    <span>Send Another</span>
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  className="contact-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <h2 className="contact-form-title">Send an Enquiry</h2>
                  <div className="form-row">
                    <div className="form-field">
                      <label className="form-label">Full Name *</label>
                      <input
                        type="text"
                        className={`form-input ${errors.name ? 'error' : ''}`}
                        placeholder="Your full name"
                        value={form.name}
                        onChange={e => { setForm(f => ({ ...f, name: e.target.value })); setErrors(er => ({ ...er, name: '' })) }}
                      />
                      {errors.name && <span className="form-error">{errors.name}</span>}
                    </div>
                    <div className="form-field">
                      <label className="form-label">Email Address *</label>
                      <input
                        type="email"
                        className={`form-input ${errors.email ? 'error' : ''}`}
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={e => { setForm(f => ({ ...f, email: e.target.value })); setErrors(er => ({ ...er, email: '' })) }}
                      />
                      {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-field">
                      <label className="form-label">Phone (Optional)</label>
                      <input
                        type="tel"
                        className="form-input"
                        placeholder="+1 (000) 000-0000"
                        value={form.phone}
                        onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label">Enquiry Type</label>
                      <select
                        className="form-select"
                        value={form.inquiry}
                        onChange={e => setForm(f => ({ ...f, inquiry: e.target.value }))}
                      >
                        <option value="">Select type</option>
                        {INQUIRIES.map(i => <option key={i} value={i}>{i}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="form-field">
                    <label className="form-label">Your Message *</label>
                    <textarea
                      className={`form-textarea ${errors.message ? 'error' : ''}`}
                      placeholder="Tell us how we can assist you…"
                      rows={6}
                      value={form.message}
                      onChange={e => { setForm(f => ({ ...f, message: e.target.value })); setErrors(er => ({ ...er, message: '' })) }}
                    />
                    {errors.message && <span className="form-error">{errors.message}</span>}
                  </div>
                  <button type="submit" className={`btn-gold contact-submit ${loading ? 'loading' : ''}`} disabled={loading}>
                    {loading ? (
                      <span className="contact-spinner" />
                    ) : (
                      <>
                        <span>Send Enquiry</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
