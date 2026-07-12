import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import './Home.css'

const HERO_IMAGE = 'https://images.unsplash.com/photo-1537944434965-cf4679d1a598?w=1920&q=80'
const FEATURE_IMAGES = [
  'https://images.unsplash.com/photo-1549490349-8643362247b5?w=800&q=80',
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
]
const COLLECTION_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800&q=80",
    label: "Luxury Watches",
  },
  {
    src: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=80",
    label: "Designer Fashion",
  },
  {
    src: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
    label: "Premium Leather",
  },
    {
    src: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800&q=80",
    label: "Luxury Sunglasses",
  },

]
const TESTIMONIALS = [
  { name: 'Alexandra M.', role: 'Creative Director', text: 'LUXE has redefined what luxury means to me. Every product is a masterpiece of craftsmanship.' },
  { name: 'James R.', role: 'CEO, Meridian Group', text: 'The attention to detail is extraordinary. Nothing compares to the quality and elegance LUXE delivers.' },
  { name: 'Sophia L.', role: 'Fashion Editor', text: 'Owning a LUXE piece is like holding a piece of art. The exclusivity is unmatched in every sense.' },
]

function useScrollReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.15 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return [ref, visible]
}

function RevealSection({ children, className = '', delay = 0 }) {
  const [ref, visible] = useScrollReveal()
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 50 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  )
}

export default function Home() {
  const { user } = useAuth()
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const [statCounts, setStatCounts] = useState([0, 0, 0, 0])
  const statsRef = useRef(null)
  const [statsVisible, setStatsVisible] = useState(false)

  const STATS = [
    { value: 97, suffix: '%', label: 'Client Satisfaction' },
    { value: 15, suffix: 'K+', label: 'Exclusive Members' },
    { value: 28, suffix: '', label: 'Years of Excellence' },
    { value: 140, suffix: '+', label: 'Artisan Partners' },
  ]

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStatsVisible(true) }, { threshold: 0.3 })
    if (statsRef.current) obs.observe(statsRef.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!statsVisible) return
    const timers = STATS.map((stat, i) => {
      let start = 0
      const step = stat.value / 60
      return setInterval(() => {
        start = Math.min(start + step, stat.value)
        setStatCounts(prev => { const n = [...prev]; n[i] = Math.round(start); return n })
        if (start >= stat.value) clearInterval(timers[i])
      }, 25)
    })
    return () => timers.forEach(t => clearInterval(t))
  }, [statsVisible])

  useEffect(() => {
    const interval = setInterval(() => setActiveTestimonial(p => (p + 1) % TESTIMONIALS.length), 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="home-page">
      {/* HERO */}
      <section className="hero-section" ref={heroRef}>
        <motion.div className="hero-bg" style={{ y: heroY, scale: heroScale }}>
          <img src={HERO_IMAGE} alt="Luxury hero" className="hero-bg-img" />
          <div className="hero-bg-overlay" />
        </motion.div>

        <div className="hero-grid-lines" />

        <motion.div className="hero-content" style={{ opacity: heroOpacity }}>
          <motion.div
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="hero-eyebrow-line" />
            <span>The Pinnacle of Luxury</span>
            <span className="hero-eyebrow-line" />
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            {user ? (
              <>
                Welcome back,<br />
                <span className="hero-title-gold">{user.username}</span>
              </>
            ) : (
              <>
                Where Luxury<br />
                <span className="hero-title-gold">Meets Artistry</span>
              </>
            )}
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
          >
            Discover an unparalleled collection of handcrafted masterpieces,<br />
            each telling a story of heritage, precision, and timeless beauty.
          </motion.p>

          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8 }}
          >
            <Link to="/explore" className="btn-gold">
              <span>Discover Collection</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            <Link to="/customize" className="btn-glass">
              <span>Customize Yours</span>
            </Link>
          </motion.div>

          <motion.div
            className="hero-scroll-hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 1 }}
          >
            <div className="scroll-line">
              <div className="scroll-dot" />
            </div>
            <span>Scroll to explore</span>
          </motion.div>
        </motion.div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-section">
        <div className="marquee-track">
          {Array(3).fill(['EXCLUSIVE', 'ARTISAN', 'PREMIUM', 'LUXURY', 'BESPOKE', 'CURATED']).flat().map((w, i) => (
            <span key={i} className="marquee-item">
              {w} <span className="marquee-dot">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <section className="features-section">
        <div className="section-container">
          <RevealSection className="section-header">
            <div className="section-eyebrow">Our Philosophy</div>
            <h2 className="section-title">Crafted for the Discerning Few</h2>
            <div className="gold-divider" />
            <p className="section-desc">
              Each LUXE creation embodies decades of artisanal expertise, premium materials sourced from around the world, and an unwavering commitment to perfection.
            </p>
          </RevealSection>

          <div className="features-grid">
            {[
              { img: FEATURE_IMAGES[0], title: 'Rare Materials', desc: 'Hand-selected from the finest sources across 40 countries, every material undergoes rigorous quality testing.' },
              { img: FEATURE_IMAGES[1], title: 'Master Artisans', desc: 'Each piece is crafted by artisans with decades of heritage skills, ensuring unparalleled craftsmanship.' },
              { img: FEATURE_IMAGES[2], title: 'Bespoke Service', desc: 'Your vision brought to life. Our concierge team delivers personalized experiences with zero compromise.' },
            ].map((f, i) => (
              <RevealSection key={f.title} delay={i * 0.15}>
                <div className="feature-card">
                  <div className="feature-img-wrap">
                    <img src={f.img} alt={f.title} className="feature-img" />
                    <div className="feature-img-overlay" />
                  </div>
                  <div className="feature-card-body">
                    <div className="feature-num">0{i + 1}</div>
                    <h3 className="feature-title">{f.title}</h3>
                    <p className="feature-desc">{f.desc}</p>
                    <div className="feature-line" />
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* COLLECTION */}
      <section className="collection-section">
        <div className="section-container">
          <RevealSection className="section-header">
            <div className="section-eyebrow">Current Collection</div>
            <h2 className="section-title">Signature Selections</h2>
            <div className="gold-divider" />
          </RevealSection>  

          <div className="collection-grid">
            {COLLECTION_IMAGES.map((item, i) => (
              <RevealSection key={item.label} delay={i * 0.1}>
                <motion.div
                  className={`collection-card ${i === 0 ? 'large' : ''}`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                >
                  <img src={item.src} alt={item.label} className="collection-img" />
                  <div className="collection-overlay">
                    <div className="collection-label">{item.label}</div>
                    <Link to="/explore" className="collection-explore-btn">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </Link>
                  </div>
                </motion.div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section" ref={statsRef}>
        <div className="stats-bg" />
        <div className="section-container">
          <div className="stats-grid">
            {STATS.map((s, i) => (
              <div key={s.label} className="stat-item">
                <div className="stat-value">
                  {statCounts[i]}{s.suffix}
                </div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials-section">
        <div className="section-container">
          <RevealSection className="section-header" style={{ textAlign: 'center', alignItems: 'center' }}>
            <div className="section-eyebrow">Client Stories</div>
            <h2 className="section-title">Voices of Excellence</h2>
            <div className="gold-divider" style={{ margin: '20px auto' }} />
          </RevealSection>

          <div className="testimonials-wrap">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                className="testimonial-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5 }}
              >
                <div className="testimonial-quote">"</div>
                <p className="testimonial-text">{TESTIMONIALS[activeTestimonial].text}</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    {TESTIMONIALS[activeTestimonial].name.charAt(0)}
                  </div>
                  <div>
                    <div className="testimonial-name">{TESTIMONIALS[activeTestimonial].name}</div>
                    <div className="testimonial-role">{TESTIMONIALS[activeTestimonial].role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="testimonial-dots">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  className={`t-dot ${i === activeTestimonial ? 'active' : ''}`}
                  onClick={() => setActiveTestimonial(i)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <RevealSection>
        <section className="cta-section">
          <div className="cta-glow" />
          <div className="section-container">
            <div className="cta-inner">
              <div className="section-eyebrow">Begin Your Journey</div>
              <h2 className="cta-title">Reserved for the Extraordinary</h2>
              <p className="cta-desc">Join our exclusive membership and gain access to private collections, bespoke services, and invitations to our private events worldwide.</p>
              <div className="cta-btns">
                {user ? (
                  <Link to="/explore" className="btn-gold"><span>Explore Collection</span></Link>
                ) : (
                  <>
                    <Link to="/register" className="btn-gold"><span>Become a Member</span></Link>
                    <Link to="/explore" className="btn-glass"><span>View Collection</span></Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      </RevealSection>
    </div>
  )
}
