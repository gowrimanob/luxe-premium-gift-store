import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './Footer.css'

const footerLinks = {
  Explore: [
    { label: 'Home', path: '/' },
    { label: 'Explore', path: '/explore' },
    { label: 'Customize', path: '/customize' },
    { label: 'About Us', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ],
  Legal: [
    { label: 'Privacy Policy', path: '#' },
    { label: 'Terms of Service', path: '#' },
    { label: 'Cookie Policy', path: '#' },
  ],
}

const socials = [
  { label: 'Instagram', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
    </svg>
  )},
  { label: 'Twitter', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0016 2a4.48 4.48 0 00-4.48 4.48c0 .35.04.7.11 1.03A12.7 12.7 0 013 4.55S.76 9.4 3.64 11.6a4.47 4.47 0 01-2-.55v.06A4.48 4.48 0 005.24 15.4a4.5 4.5 0 01-2 .07 4.48 4.48 0 004.18 3.1A9 9 0 012 20.29a12.7 12.7 0 006.88 2.02c8.26 0 12.77-6.84 12.77-12.77 0-.19 0-.38-.01-.57A9.1 9.1 0 0023 6.72a8.9 8.9 0 01-2.55.7A4.5 4.5 0 0023 3z" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  )},
  { label: 'LinkedIn', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  )},
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-glow" />
      <div className="footer-inner section-container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <svg width="32" height="32" viewBox="0 0 54 54" fill="none">
                <polygon points="27,3 51,15 51,39 27,51 3,39 3,15" stroke="url(#fg)" strokeWidth="1.5" fill="none"/>
                <circle cx="27" cy="27" r="4" fill="url(#fg)"/>
                <defs>
                  <linearGradient id="fg" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f0d07a"/>
                    <stop offset="100%" stopColor="#8a6b2a"/>
                  </linearGradient>
                </defs>
              </svg>
              <span>LUXE</span>
            </Link>
            <p className="footer-brand-desc">
              Redefining luxury through meticulous craftsmanship,<br />
              timeless design, and uncompromising quality.
            </p>
            <div className="footer-socials">
              {socials.map(({ label, icon }) => (
                <motion.a
                  key={label}
                  href="#"
                  className="footer-social-icon"
                  aria-label={label}
                  whileHover={{ y: -3, color: '#c9a84c' }}
                  transition={{ duration: 0.2 }}
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </div>

          <div className="footer-links-grid">
            {Object.entries(footerLinks).map(([section, links]) => (
              <div key={section} className="footer-link-col">
                <h4 className="footer-col-title">{section}</h4>
                <ul>
                  {links.map(({ label, path }) => (
                    <li key={label}>
                      <Link to={path} className="footer-link">{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="footer-link-col">
              <h4 className="footer-col-title">Newsletter</h4>
              <p className="footer-newsletter-desc">Receive exclusive collections and private event invitations.</p>
              <form className="footer-form" onSubmit={e => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Your email address"
                  className="footer-input"
                />
                <button type="submit" className="footer-submit">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-divider" />
          <div className="footer-bottom-inner">
            <p className="footer-copy">© {new Date().getFullYear()} LUXE. All rights reserved.</p>
            <div className="footer-bottom-tagline">
              <span className="footer-dot" />
              <span>Crafted with precision</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
