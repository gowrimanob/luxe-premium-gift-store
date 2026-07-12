import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import './Customize.css'

const CATEGORIES = [
  { id: 'watch', label: 'Timepiece', icon: '⌚', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80' },
  { id: 'leather', label: 'Leather Good', icon: '👜', img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80' },
  { id: 'jewellery', label: 'Jewellery', icon: '💎', img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80' },
]

const MATERIALS = [
  { id: 'gold18k', label: '18K Gold', color: '#c9a84c', price: '+$2,400' },
  { id: 'platinum', label: 'Platinum', color: '#e8e8e8', price: '+$3,800' },
  { id: 'rose', label: 'Rose Gold', color: '#e8b4a0', price: '+$2,100' },
  { id: 'titanium', label: 'Titanium', color: '#8ca0b0', price: '+$1,200' },
  { id: 'obsidian', label: 'Black DLC', color: '#2a2a3a', price: '+$1,600' },
]

const ENGRAVINGS = [
  { id: 'none', label: 'None', price: '+$0' },
  { id: 'initials', label: 'Initials', price: '+$200' },
  { id: 'date', label: 'Date', price: '+$300' },
  { id: 'phrase', label: 'Custom Phrase', price: '+$500' },
]

const BASE_PRICE = 4800

export default function Customize() {
  const [step, setStep] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedMaterial, setSelectedMaterial] = useState(null)
  const [selectedEngraving, setSelectedEngraving] = useState('none')
  const [engravingText, setEngravingText] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const materialPrice = MATERIALS.find(m => m.id === selectedMaterial)?.price || '+$0'
  const engravingPrice = ENGRAVINGS.find(e => e.id === selectedEngraving)?.price || '+$0'
  const parsePrice = (s) => parseInt(s.replace(/[^0-9]/g, '')) || 0
  const totalPrice = BASE_PRICE + parsePrice(materialPrice) + parsePrice(engravingPrice)

  const steps = ['Choose Item', 'Select Material', 'Personalize', 'Summary']

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  }

  if (submitted) {
    return (
      <motion.div
        className="customize-page page-wrapper"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="customize-success">
          <div className="success-orb" />
          <motion.div
            className="success-icon"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
          >
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
              <path d="M20 6L9 17l-5-5" stroke="#c9a84c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.div>
          <motion.h2
            className="success-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Commission Received
          </motion.h2>
          <motion.p
            className="success-desc"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            Your bespoke {CATEGORIES.find(c => c.id === selectedCategory)?.label.toLowerCase()} commission has been received. Our master artisans will begin crafting your unique piece. A dedicated concierge will contact you within 24 hours.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}
          >
            <button className="btn-gold" onClick={() => { setSubmitted(false); setStep(0); setSelectedCategory(null); setSelectedMaterial(null) }}>
              <span>Create Another</span>
            </button>
            <Link to="/explore" className="btn-glass"><span>View Collection</span></Link>
          </motion.div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      className="customize-page page-wrapper"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.5 }}
    >
      {/* Hero */}
      <div className="customize-hero">
        <div className="customize-hero-bg">
          <img src="https://images.unsplash.com/photo-1461696114087-397271a7aedc?w=1920&q=80" alt="" />
          <div className="customize-hero-overlay" />
        </div>
        <div className="customize-hero-content">
          <div className="section-eyebrow">Bespoke Creation</div>
          <h1 className="customize-hero-title">Design Your<br /><span className="gradient-text">Masterpiece</span></h1>
          <p className="customize-hero-subtitle">Collaborate with our master artisans to create a piece that is exclusively, uniquely yours.</p>
        </div>
      </div>

      <div className="customize-main">
        <div className="section-container">
          {/* Stepper */}
          <div className="stepper">
            {steps.map((s, i) => (
              <div key={s} className={`stepper-item ${i <= step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
                <div className="stepper-circle">
                  {i < step ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ) : i + 1}
                </div>
                <span className="stepper-label">{s}</span>
                {i < steps.length - 1 && <div className="stepper-line" />}
              </div>
            ))}
          </div>

          <div className="customize-content">
            <AnimatePresence mode="wait">
              {/* Step 0: Choose Item */}
              {step === 0 && (
                <motion.div
                  key="step0"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.35 }}
                >
                  <h2 className="step-title">What would you like to create?</h2>
                  <div className="category-cards">
                    {CATEGORIES.map(cat => (
                      <motion.div
                        key={cat.id}
                        className={`category-card ${selectedCategory === cat.id ? 'selected' : ''}`}
                        onClick={() => setSelectedCategory(cat.id)}
                        whileHover={{ y: -6 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="cat-card-img-wrap">
                          <img src={cat.img} alt={cat.label} />
                          <div className="cat-card-overlay" />
                          {selectedCategory === cat.id && (
                            <div className="cat-card-check">
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                <path d="M20 6L9 17l-5-5" stroke="#080810" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                            </div>
                          )}
                        </div>
                        <div className="cat-card-label">
                          <span className="cat-icon">{cat.icon}</span>
                          {cat.label}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <div className="step-nav">
                    <button
                      className="btn-gold"
                      onClick={() => setStep(1)}
                      disabled={!selectedCategory}
                    >
                      <span>Continue</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 1: Material */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.35 }}
                >
                  <h2 className="step-title">Choose your material</h2>
                  <div className="material-grid">
                    {MATERIALS.map(mat => (
                      <motion.div
                        key={mat.id}
                        className={`material-card ${selectedMaterial === mat.id ? 'selected' : ''}`}
                        onClick={() => setSelectedMaterial(mat.id)}
                        whileHover={{ scale: 1.03 }}
                      >
                        <div className="material-swatch" style={{ background: mat.color }} />
                        <div className="material-info">
                          <div className="material-name">{mat.label}</div>
                          <div className="material-price">{mat.price}</div>
                        </div>
                        {selectedMaterial === mat.id && (
                          <div className="material-check">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                              <path d="M20 6L9 17l-5-5" stroke="#080810" strokeWidth="2.5" strokeLinecap="round"/>
                            </svg>
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                  <div className="step-nav">
                    <button className="btn-glass" onClick={() => setStep(0)}><span>Back</span></button>
                    <button className="btn-gold" onClick={() => setStep(2)} disabled={!selectedMaterial}>
                      <span>Continue</span>
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Personalize */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.35 }}
                >
                  <h2 className="step-title">Personalize your piece</h2>
                  <div className="engraving-grid">
                    {ENGRAVINGS.map(eng => (
                      <div
                        key={eng.id}
                        className={`engraving-card ${selectedEngraving === eng.id ? 'selected' : ''}`}
                        onClick={() => setSelectedEngraving(eng.id)}
                      >
                        <div className="engraving-label">{eng.label}</div>
                        <div className="engraving-price">{eng.price}</div>
                      </div>
                    ))}
                  </div>
                  {selectedEngraving !== 'none' && (
                    <motion.div
                      className="engraving-input-wrap"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                    >
                      <label className="input-label">Your Engraving Text</label>
                      <input
                        type="text"
                        className="luxury-input"
                        placeholder={selectedEngraving === 'initials' ? 'e.g. J.R.H.' : selectedEngraving === 'date' ? 'e.g. 14.02.2024' : 'Enter your phrase…'}
                        value={engravingText}
                        onChange={e => setEngravingText(e.target.value)}
                        maxLength={selectedEngraving === 'phrase' ? 40 : 12}
                      />
                    </motion.div>
                  )}
                  <div className="step-nav">
                    <button className="btn-glass" onClick={() => setStep(1)}><span>Back</span></button>
                    <button className="btn-gold" onClick={() => setStep(3)}><span>Review Order</span></button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Summary */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.35 }}
                >
                  <h2 className="step-title">Your Commission Summary</h2>
                  <div className="summary-card">
                    <div className="summary-img">
                      <img src={CATEGORIES.find(c => c.id === selectedCategory)?.img} alt="" />
                    </div>
                    <div className="summary-details">
                      <div className="summary-row">
                        <span className="summary-key">Item</span>
                        <span className="summary-val">{CATEGORIES.find(c => c.id === selectedCategory)?.label}</span>
                      </div>
                      <div className="summary-row">
                        <span className="summary-key">Material</span>
                        <span className="summary-val">{MATERIALS.find(m => m.id === selectedMaterial)?.label}</span>
                      </div>
                      <div className="summary-row">
                        <span className="summary-key">Engraving</span>
                        <span className="summary-val">
                          {ENGRAVINGS.find(e => e.id === selectedEngraving)?.label}
                          {engravingText && ` — "${engravingText}"`}
                        </span>
                      </div>
                      <div className="summary-divider" />
                      <div className="summary-row total">
                        <span className="summary-key">Est. Total</span>
                        <span className="summary-price">${totalPrice.toLocaleString()}</span>
                      </div>
                      <p className="summary-note">Final pricing confirmed by your dedicated concierge. Delivery: 6–10 weeks.</p>
                    </div>
                  </div>
                  <div className="step-nav">
                    <button className="btn-glass" onClick={() => setStep(2)}><span>Adjust</span></button>
                    <button className="btn-gold" onClick={() => setSubmitted(true)}>
                      <span>Submit Commission</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
