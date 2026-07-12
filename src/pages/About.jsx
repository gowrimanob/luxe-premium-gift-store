import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import './About.css'

function useScrollReveal(threshold = 0.15) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, visible]
}

const TEAM = [
  {
    name: 'Étienne Beaumont',
    role: 'Founder & Maître Artisan',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    bio: '40 years at the pinnacle of European haute horlogerie. Trained under the great Swiss masters.'
  },
  {
    name: 'Isabelle Morel',
    role: 'Creative Director',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    bio: 'Former lead designer at Maison Cartier. Champion of modern luxury with timeless soul.'
  },
  {
    name: 'Kazuki Nishimura',
    role: 'Head of Craftsmanship',
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    bio: 'Master leatherworker with 25 years in Tokyo and Milan. Every stitch is a signature.'
  },
  {
    name: 'Sofia Andreou',
    role: 'Client Relations Director',
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    bio: "Former VP at Sotheby's. Devoted to creating transcendent client experiences."
  }
]
const MILESTONES = [
  {
    year: '1996',
    event: 'Founded in Paris',
    desc: 'Étienne Beaumont opens the first Maison LUXE atelier on Rue de la Paix.'
  },
  {
    year: '2003',
    event: 'First Royal Commission',
    desc: 'A bespoke timepiece commissioned by a European royal household.'
  },
  {
    year: '2009',
    event: 'International Expansion',
    desc: 'Ateliers open in Tokyo, New York, and Dubai.'
  },
  {
    year: '2015',
    event: "Prix de l'Excellence Award",
    desc: "Recognized among the world's finest luxury maisons."
  },
  {
    year: '2020',
    event: 'Digital Atelier Launch',
    desc: 'The first fully digital bespoke consultation platform.'
  },
  {
    year: '2024',
    event: '10,000th Commission',
    desc: 'Celebrating 10,000 bespoke creations worldwide.'
  }
]

const VALUES = [
  {
    icon: '◆',
    title: 'Mastery',
    desc: 'Every artisan dedicates a lifetime to perfecting a single craft.'
  },
  {
    icon: '◈',
    title: 'Rarity',
    desc: 'We produce fewer than 400 pieces per year.'
  },
  {
    icon: '◉',
    title: 'Legacy',
    desc: 'We create heirlooms, not accessories.'
  }
]

export default function About() {
  const [heroRef] = useScrollReveal(0)
  const [valuesRef, valuesVisible] = useScrollReveal()
  const [timelineRef, timelineVisible] = useScrollReveal()
  const [teamRef, teamVisible] = useScrollReveal()

  const pageVariants = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 } }

  return (
    <motion.div className="about-page page-wrapper" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.5 }}>
      {/* Hero */}
      <div className="about-hero" ref={heroRef}>
        <div className="about-hero-bg">
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80" alt="" />
          <div className="about-hero-overlay" />
        </div>
        <div className="about-hero-content">
          <motion.div className="section-eyebrow" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            Est. 1996 · Paris
          </motion.div>
          <motion.h1 className="about-hero-title" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
            A Maison Built<br /><span className="gradient-text">on Obsession</span>
          </motion.h1>
          <motion.p className="about-hero-subtitle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}>
            Nearly three decades of uncompromising dedication to the art of luxury creation.
          </motion.p>
        </div>
        <div className="about-hero-scroll">
          <div className="scroll-indicator">
            <div className="scroll-indicator-dot" />
          </div>
        </div>
      </div>

      {/* Mission */}
      <section className="about-mission">
        <div className="section-container">
          <div className="mission-grid">
            <div className="mission-text">
              <div className="section-eyebrow">Our Story</div>
              <h2 className="mission-title">Excellence Is Not a Standard — It Is a Way of Life</h2>
              <div className="gold-divider" />
              <p className="mission-desc">
                In 1996, Étienne Beaumont left his position as chief horologist at a celebrated Swiss manufacture with a singular vision: to create a maison where no compromise was ever permissible.
              </p>
              <p className="mission-desc">
                He gathered the finest artisans from Geneva, Florence, and Tokyo — each a master in their discipline — and established his atelier in the heart of Paris. From that first workshop, the principles that define LUXE today were forged.
              </p>
              <p className="mission-desc">
                Today, LUXE remains privately held, family-guided, and resolutely independent. Every piece still passes through the hands of Étienne himself before it reaches its owner.
              </p>
            </div>
            <div className="mission-images">
              <div className="mission-img-large">
                <img src="https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?w=600&q=80" alt="Atelier" />
              </div>
              <div className="mission-img-small">
                <img src="https://images.unsplash.com/photo-1617625802912-cde586faf331?w=400&q=80" alt="Craft" />
                <div className="mission-img-badge">
                  <div className="badge-num">28</div>
                  <div className="badge-text">Years of<br/>Excellence</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="about-values" ref={valuesRef}>
        <div className="values-bg" />
        <div className="section-container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            animate={valuesVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="section-eyebrow">Our Principles</div>
            <h2 className="section-title">What We Stand For</h2>
            <div className="gold-divider" style={{ margin: '20px auto' }} />
          </motion.div>
          <div className="values-grid">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                className="value-card"
                initial={{ opacity: 0, y: 40 }}
                animate={valuesVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15 }}
              >
                <div className="value-icon">{v.icon}</div>
                <h3 className="value-title">{v.title}</h3>
                <p className="value-desc">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="about-timeline" ref={timelineRef}>
        <div className="section-container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            animate={timelineVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="section-eyebrow">Our Journey</div>
            <h2 className="section-title">Milestones of Excellence</h2>
            <div className="gold-divider" style={{ margin: '20px auto' }} />
          </motion.div>
          <div className="timeline">
            {MILESTONES.map((m, i) => (
              <motion.div
                key={m.year}
                className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={timelineVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.12 }}
              >
                <div className="timeline-content">
                  <div className="timeline-year">{m.year}</div>
                  <h4 className="timeline-event">{m.event}</h4>
                  <p className="timeline-desc">{m.desc}</p>
                </div>
                <div className="timeline-dot" />
              </motion.div>
            ))}
            <div className="timeline-line" />
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="about-team" ref={teamRef}>
        <div className="section-container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            animate={teamVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="section-eyebrow">The Maison</div>
            <h2 className="section-title">The Guardians of Craft</h2>
            <div className="gold-divider" style={{ margin: '20px auto' }} />
          </motion.div>
          <div className="team-grid">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                className="team-card"
                initial={{ opacity: 0, y: 40 }}
                animate={teamVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.12 }}
                whileHover={{ y: -6 }}
              >
                <div className="team-img-wrap">
                  <img src={member.img} alt={member.name} className="team-img" />
                  <div className="team-img-overlay" />
                </div>
                <div className="team-info">
                  <h3 className="team-name">{member.name}</h3>
                  <div className="team-role">{member.role}</div>
                  <p className="team-bio">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="about-cta-bg" />
        <div className="section-container">
          <div className="about-cta-inner">
            <div className="section-eyebrow">Begin Your Story</div>
            <h2 className="about-cta-title">Become Part of the Maison</h2>
            <p className="about-cta-desc">Join a community of collectors, connoisseurs, and patrons who share a devotion to the finest things in life.</p>
            <div className="about-cta-btns">
              <Link to="/register" className="btn-gold"><span>Join LUXE</span></Link>
              <Link to="/contact" className="btn-glass"><span>Contact Us</span></Link>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  )
}
