import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { RiMenuLine, RiCloseLine, RiShoppingBagLine } from 'react-icons/ri'

const navLinks = [
  { label: 'Collections', to: '/collections' },
  { label: 'Atelier', to: '/atelier' },
  { label: 'Bespoke', to: '/bespoke' },
  { label: 'Archive', to: '/archive' },
  { label: 'Editorial', to: '/editorial' },
]

export default function Navbar() {
  const [visible, setVisible] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const lastY = useRef(0)
  const location = useLocation()

  useEffect(() => setMenuOpen(false), [location])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 60)
      setVisible(y > 80 || y < lastY.current)
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Main navbar */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-obsidian-glass border-b border-gold-subtle' : 'bg-transparent'
        }`}
      >
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex flex-col leading-none group">
            <span className="font-display text-xl font-light tracking-widest text-cream-100 group-hover:text-gold-400 transition-colors duration-300">
              NELSON
            </span>
            <span className="text-[9px] tracking-ultrawide text-gold-500 font-mono uppercase mt-0.5">
              Lagos · Est. 1998
            </span>
          </Link>

          {/* Desktop nav links */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="relative text-[11px] tracking-widest uppercase font-sans font-medium text-cream-300 hover:text-gold-400 transition-colors duration-300 group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gold-400 group-hover:w-full transition-all duration-500 ease-silk" />
              </Link>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-5">
            <Link
              to="/track-order"
              className="hidden lg:block text-[10px] tracking-widest uppercase text-gold-500 hover:text-gold-300 transition-colors duration-300 border border-gold-subtle px-4 py-2 hover:border-gold-400"
            >
              Track Order
            </Link>
            <Link to="/checkout" className="relative text-cream-200 hover:text-gold-400 transition-colors duration-300">
              <RiShoppingBagLine size={18} />
              <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-gold-500 text-obsidian-900 text-[8px] rounded-full flex items-center justify-center font-medium">
                0
              </span>
            </Link>
            <button
              onClick={() => setMenuOpen(true)}
              className="lg:hidden text-cream-200 hover:text-gold-400 transition-colors duration-300"
              aria-label="Open menu"
            >
              <RiMenuLine size={20} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Top bar — always visible on load */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: visible ? 0 : 1 }}
        transition={{ duration: 0.4 }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
      >
        <span className="font-display text-sm tracking-ultrawide text-gold-500/60 uppercase">
          Nelson Shoes
        </span>
      </motion.div>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-obsidian-900 flex flex-col"
          >
            <div className="flex justify-between items-center px-6 h-16 border-b border-gold-subtle">
              <Link to="/" className="font-display text-xl tracking-widest text-cream-100">NELSON</Link>
              <button
                onClick={() => setMenuOpen(false)}
                className="text-cream-300 hover:text-gold-400 transition-colors"
                aria-label="Close menu"
              >
                <RiCloseLine size={24} />
              </button>
            </div>
            <nav className="flex flex-col justify-center flex-1 px-8 gap-2">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 + 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to={link.to}
                    className="block font-display text-4xl font-light text-cream-200 hover:text-gold-400 transition-colors duration-300 py-3 border-b border-obsidian-700"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8"
              >
                <Link to="/track-order" className="text-[11px] tracking-widest uppercase text-gold-500 hover:text-gold-300 transition-colors">
                  Track Your Order →
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}