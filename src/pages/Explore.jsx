import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import './Explore.css'

const CATEGORIES = ['All', 'Timepieces', 'Leather', 'Accessories', 'Footwear', 'Jewellery']

const PRODUCTS = [
  { id: 1, name: 'Chronograph Elite', category: 'Timepieces', price: '$12,400', badge: 'New', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80', desc: 'Swiss-made movement, sapphire crystal glass, 18K gold bezel.' },
  { id: 2, name: 'Ambassador Briefcase', category: 'Leather', price: '$3,800', badge: 'Bestseller', img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80', desc: 'Full-grain calfskin leather, hand-stitched, solid brass hardware.' },
  { id: 3, name: 'Meridian Sunglasses', category: 'Accessories', price: '$890', badge: null, img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80', desc: 'Hand-polished titanium frames, polarized gradient lenses.' },
  { id: 4, name: 'Obsidian Derby', category: 'Footwear', price: '$1,950', badge: 'Limited', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80', desc: 'Goodyear-welted, hand-lasted on English lasts, mirror-polished.' },
  { id: 5, name: 'Solstice Ring', category: 'Jewellery', price: '$6,200', badge: 'New', img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80', desc: 'Platinum band, ethically sourced 1.2ct brilliant cut diamond.' },
  { id: 6, name: 'Heritage Cardholder', category: 'Leather', price: '$420', badge: null, img: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&q=80', desc: 'Saffiano leather, 6-card capacity, signature gold monogram.' },
  { id: 7, name: 'Constellation Watch', category: 'Timepieces', price: '$18,700', badge: 'Limited', img: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=80', desc: 'Perpetual calendar movement, alligator strap, white gold case.' },
  { id: 8, name: 'Nomad Loafer', category: 'Footwear', price: '$1,200', badge: null, img: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600&q=80', desc: 'Vegetable-tanned suede, leather sole, hand-sewn moccasin welt.' },
  { id: 9, name: 'Aurora Bracelet', category: 'Jewellery', price: '$3,400', badge: 'Bestseller', img: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80', desc: '18K yellow gold, graduated diamond pavé, lobster claw clasp.' },
]

function useScrollReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return [ref, visible]
}

function ProductCard({ product, index }) {
  const [ref, visible] = useScrollReveal()
  const [wishlist, setWishlist] = useState(false)
  return (
    <motion.div
      ref={ref}
      className="product-card"
      initial={{ opacity: 0, y: 40 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: (index % 3) * 0.1 }}
      whileHover={{ y: -6 }}
    >
      <div className="product-img-wrap">
        <img src={product.img} alt={product.name} className="product-img" />
        <div className="product-img-overlay" />
        {product.badge && <div className="product-badge">{product.badge}</div>}
        <motion.button
          className={`product-wishlist ${wishlist ? 'active' : ''}`}
          onClick={() => setWishlist(!wishlist)}
          whileTap={{ scale: 0.85 }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={wishlist ? 'currentColor' : 'none'}>
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" stroke="currentColor" strokeWidth="1.5"/>
          </svg>
        </motion.button>
        <div className="product-hover-actions">
          <Link to="/customize" className="product-action-btn">Customize</Link>
          <button className="product-action-btn primary">Quick View</button>
        </div>
      </div>
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.desc}</p>
        <div className="product-footer">
          <span className="product-price">{product.price}</span>
          <button className="product-inquiry-btn">Inquire</button>
        </div>
      </div>
    </motion.div>
  )
}

export default function Explore() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [sortBy, setSortBy] = useState('featured')
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = PRODUCTS.filter(p => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
    return matchCat && matchSearch
  })

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  }

  return (
    <motion.div
      className="explore-page page-wrapper"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.5 }}
    >
      {/* Hero */}
      <div className="explore-hero">
        <div className="explore-hero-bg">
          <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&q=80" alt="" />
          <div className="explore-hero-overlay" />
        </div>
        <div className="explore-hero-content">
          <motion.div
            className="section-eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Discover Excellence
          </motion.div>
          <motion.h1
            className="explore-hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            The Collection
          </motion.h1>
          <motion.p
            className="explore-hero-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Each piece, a testament to mastery
          </motion.p>
        </div>
      </div>

      {/* Filters */}
      <div className="explore-controls">
        <div className="section-container">
          <div className="controls-inner">
            <div className="category-filters">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  className={`cat-filter-btn ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                  {activeCategory === cat && (
                    <motion.span className="cat-filter-underline" layoutId="catUnderline" />
                  )}
                </button>
              ))}
            </div>
            <div className="controls-right">
              <div className="search-wrap">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="search-input"
                />
              </div>
              <select
                className="sort-select"
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low–High</option>
                <option value="price-desc">Price: High–Low</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>
          <div className="results-count">{filtered.length} pieces found</div>
        </div>
      </div>

      {/* Grid */}
      <div className="explore-grid-section">
        <div className="section-container">
          <AnimatePresence mode="wait">
            {filtered.length > 0 ? (
              <motion.div
                key={activeCategory + searchQuery}
                className="products-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {filtered.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                className="no-results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="no-results-icon">◆</div>
                <h3>No pieces found</h3>
                <p>Try adjusting your search or filter</p>
                <button className="btn-glass" onClick={() => { setSearchQuery(''); setActiveCategory('All') }}>
                  <span>Clear Filters</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* CTA */}
      <div className="explore-cta">
        <div className="section-container">
          <div className="explore-cta-inner">
            <h3 className="explore-cta-title">Looking for something specific?</h3>
            <p className="explore-cta-desc">Our concierge team can source and create bespoke pieces tailored exclusively to your vision.</p>
            <Link to="/customize" className="btn-gold"><span>Begin Bespoke Journey</span></Link>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
