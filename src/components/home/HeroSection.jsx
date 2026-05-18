import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RiArrowDownLine } from 'react-icons/ri'

const HERO_LINES = ['Handcrafted', 'in Lagos.', 'Worn by', 'the chosen.']

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const heroRef = useRef(null)

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 200)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const onMove = (e) => {
      const { innerWidth, innerHeight } = window
      setMousePos({
        x: (e.clientX / innerWidth - 0.5) * 20,
        y: (e.clientY / innerHeight - 0.5) * 12,
      })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const scrollDown = () => {
    window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })
  }

  return (
    <section
      ref={heroRef}
      className="relative w-full h-screen min-h-[700px] flex flex-col items-center justify-center overflow-hidden bg-obsidian-900 pt-16"
    >
      {/* Background image with parallax */}
      <motion.div
        className="absolute inset-0 z-0"
        animate={{ x: mousePos.x, y: mousePos.y }}
        transition={{ type: 'spring', stiffness: 40, damping: 20 }}
      >
        {/* Deep background layer */}
        <div
          className="absolute inset-[-5%] bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1800&q=90&auto=format')`,
            filter: 'brightness(0.18) saturate(0.6)',
          }}
        />
        {/* Gold vignette overlay */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-obsidian-900/60 to-obsidian-900" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900 via-transparent to-obsidian-900/70" />
      </motion.div>

      {/* Decorative gold line — left */}
      <motion.div
        initial={{ scaleY: 0, opacity: 0 }}
        animate={loaded ? { scaleY: 1, opacity: 1 } : {}}
        transition={{ duration: 1.5, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-8 lg:left-16 top-24 bottom-24 w-px bg-gradient-to-b from-transparent via-gold-700/50 to-transparent origin-top"
      />

      {/* Decorative gold line — right */}
      <motion.div
        initial={{ scaleY: 0, opacity: 0 }}
        animate={loaded ? { scaleY: 1, opacity: 1 } : {}}
        transition={{ duration: 1.5, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="absolute right-8 lg:right-16 top-24 bottom-24 w-px bg-gradient-to-b from-transparent via-gold-700/50 to-transparent origin-top"
      />

      {/* Edition stamp */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.3 }}
        className="absolute top-20 lg:top-24 text-center z-20"
      >
        <p className="text-[9px] tracking-ultrawide uppercase text-gold-600 font-mono">
          Collection 2025 · Limited Edition
        </p>
      </motion.div>

      {/* Main heading */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div className="overflow-hidden mb-2">
          <motion.p
            initial={{ y: 40, opacity: 0 }}
            animate={loaded ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-[10px] tracking-ultrawide uppercase text-gold-500 font-mono mb-8"
          >
            Nelson Shoes · Atelier Lagos
          </motion.p>
        </div>

        {HERO_LINES.map((line, i) => (
          <div key={i} className="overflow-hidden">
            <motion.span
              initial={{ y: '110%' }}
              animate={loaded ? { y: 0 } : {}}
              transition={{
                duration: 1,
                delay: 0.6 + i * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="block font-display font-light text-[clamp(3rem,7.5vw,6.5rem)] leading-[0.9] tracking-tight"
              style={{
                color: i % 2 === 0 ? '#f9edcf' : 'transparent',
                WebkitTextStroke: i % 2 !== 0 ? '1px rgba(212,160,23,0.4)' : 'none',
              }}
            >
              {line}
            </motion.span>
          </div>
        ))}

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 text-sm lg:text-[0.9rem] font-sans font-light text-obsidian-200 tracking-widest max-w-md mx-auto leading-relaxed"
        >
          Bespoke footwear for Nigeria's elite, valued from ₦70M to ₦200M.
          Each pair a singular creation, never repeated.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 lg:mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/collections"
            className="group inline-flex items-center gap-3 bg-gold-500 hover:bg-gold-400 text-obsidian-900 px-10 py-4 text-[11px] tracking-widest uppercase font-sans font-medium transition-all duration-500"
          >
            Explore Collection
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </Link>
          <Link
            to="/bespoke"
            className="inline-flex items-center gap-3 border border-gold-subtle hover:border-gold-400 text-cream-300 hover:text-gold-400 px-10 py-4 text-[11px] tracking-widest uppercase font-sans font-medium transition-all duration-500"
          >
            Commission a Piece
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollDown}
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : {}}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-obsidian-400 hover:text-gold-500 transition-colors duration-300"
        aria-label="Scroll down"
      >
        <span className="text-[9px] tracking-widest uppercase font-mono">Discover</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <RiArrowDownLine size={14} />
        </motion.div>
      </motion.button>

      {/* Bottom price tag */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : {}}
        transition={{ delay: 1.9, duration: 1 }}
        className="absolute bottom-10 right-8 lg:right-16 z-10 text-right"
      >
        <p className="text-[9px] tracking-widest uppercase text-obsidian-400 font-mono">Starting from</p>
        <p className="text-sm font-display text-gold-600 mt-0.5">₦70,000,000</p>
      </motion.div>
    </section>
  )
}