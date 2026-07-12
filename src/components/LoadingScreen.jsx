import { useEffect, useState } from 'react'
import './LoadingScreen.css'

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); return 100 }
        return p + Math.random() * 4 + 1
      })
    }, 60)
    const t1 = setTimeout(() => setPhase(1), 600)
    const t2 = setTimeout(() => setPhase(2), 1400)
    const t3 = setTimeout(() => setPhase(3), 2200)
    return () => { clearInterval(interval); clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [])

  return (
    <div className="loading-screen">
      <div className="loading-bg-grid" />
      <div className="loading-orb loading-orb-1" />
      <div className="loading-orb loading-orb-2" />

      <div className="loading-content">
        <div className={`loading-logo ${phase >= 1 ? 'visible' : ''}`}>
          <div className="loading-logo-mark">
            <svg width="54" height="54" viewBox="0 0 54 54" fill="none">
              <polygon points="27,3 51,15 51,39 27,51 3,39 3,15" stroke="url(#goldGrad)" strokeWidth="1.5" fill="none"/>
              <polygon points="27,12 42,20.5 42,33.5 27,42 12,33.5 12,20.5" stroke="url(#goldGrad)" strokeWidth="1" fill="none" opacity="0.5"/>
              <circle cx="27" cy="27" r="4" fill="url(#goldGrad)"/>
              <defs>
                <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f0d07a"/>
                  <stop offset="100%" stopColor="#8a6b2a"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span className="loading-logo-text">LUXE</span>
        </div>

        <div className={`loading-tagline ${phase >= 2 ? 'visible' : ''}`}>
          Excellence redefined
        </div>

        <div className={`loading-bar-wrap ${phase >= 2 ? 'visible' : ''}`}>
          <div className="loading-bar-track">
            <div className="loading-bar-fill" style={{ width: `${Math.min(progress, 100)}%` }} />
          </div>
          <div className="loading-bar-num">{Math.min(Math.round(progress), 100)}%</div>
        </div>

        <div className={`loading-dots ${phase >= 3 ? 'visible' : ''}`}>
          {['Calibrating experience', 'Loading assets', 'Initializing'].map((t, i) => (
            <span key={t} className="loading-dot-item" style={{ animationDelay: `${i * 0.2}s` }}>
              <span className="dot" />
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
