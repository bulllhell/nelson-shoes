import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { PRODUCTS, COLLECTIONS } from '../data/products'
import ScrollReveal from '../components/animations/ScrollReveal'
import TextReveal from '../components/animations/TextReveal'

function ProductCard({ piece, index }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        to={`/collections/${piece.slug}`}
        className="group block"
        data-cursor="hover"
      >
        {/* Image */}
        <div className="relative overflow-hidden aspect-[3/4] mb-5 bg-obsidian-800">
          <img
            src={piece.images[0]}
            alt={piece.name}
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.2s] ease-luxury"
          />
          <div className="absolute inset-0 bg-obsidian-900/30 group-hover:bg-obsidian-900/0 transition-all duration-700" />
          <div className="absolute inset-0 border border-transparent group-hover:border-gold-600/40 transition-colors duration-700" />

          {/* Edition badge */}
          <div className="absolute top-4 left-4">
            <span className="bg-obsidian-900/85 text-gold-500 text-[9px] tracking-widest uppercase font-mono px-3 py-1.5 border border-gold-subtle">
              {piece.edition}
            </span>
          </div>

          {/* Bespoke tag */}
          {piece.bespoke && (
            <div className="absolute top-4 right-4">
              <span className="bg-gold-500 text-obsidian-900 text-[8px] tracking-widest uppercase font-mono px-2.5 py-1.5 font-medium">
                Commission
              </span>
            </div>
          )}

          {/* Remaining */}
          {piece.remaining !== null && piece.remaining <= 3 && (
            <div className="absolute bottom-4 left-4 right-4">
              <div className="bg-obsidian-900/90 px-3 py-2 border-l-2 border-gold-500">
                <p className="text-[9px] tracking-widest uppercase text-gold-500 font-mono">
                  {piece.remaining} {piece.remaining === 1 ? 'pair' : 'pairs'} remaining
                </p>
              </div>
            </div>
          )}

          {/* Edition number watermark */}
          <div className="absolute bottom-3 right-4 pointer-events-none select-none">
            <span className="font-display text-5xl font-light text-cream-100/5">
              {piece.editionNumber}
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="space-y-1.5">
          <p className="text-[9px] tracking-widest uppercase text-gold-600 font-mono">
            {piece.collection}
          </p>
          <h3 className="font-display text-xl font-light text-cream-200 group-hover:text-gold-400 transition-colors duration-300">
            {piece.name}
          </h3>
          <p className="text-xs text-obsidian-300 font-sans">{piece.material}</p>
          <div className="pt-2 flex items-center justify-between">
            <p className="font-display text-sm text-gold-500">{piece.priceDisplay}</p>
            <span className="text-[10px] tracking-widest uppercase text-obsidian-400 group-hover:text-gold-500 transition-colors duration-300 font-sans">
              {piece.bespoke ? 'Enquire →' : 'View →'}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default function Collections() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.collection === activeFilter)

  return (
    <div className="min-h-screen bg-obsidian-900 pt-16">
      {/* Page header */}
      <div className="relative py-20 lg:py-28 border-b border-obsidian-700 overflow-hidden">
        {/* Background watermark */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
          aria-hidden="true"
        >
          <span className="font-display text-[20vw] font-light text-obsidian-800/20 tracking-widest whitespace-nowrap">
            2025
          </span>
        </div>

        <div className="max-w-screen-xl mx-auto px-6 lg:px-16 relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono mb-4"
          >
            Nelson Shoes · Season 2025
          </motion.p>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-5xl lg:text-8xl font-light text-cream-100 leading-none"
            >
              Collections
            </motion.h1>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-sm font-sans text-obsidian-300 max-w-lg leading-relaxed"
          >
            Each piece in this collection exists in strict limited quantities.
            When they are gone, they are gone. No restocks, no exceptions.
          </motion.p>
        </div>
      </div>

      {/* Filters */}
      <div className="border-b border-obsidian-700 sticky top-16 z-30 bg-obsidian-900/95 backdrop-blur-md">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16">
          <div className="flex items-center gap-0 overflow-x-auto scrollbar-none">
            {COLLECTIONS.map((col) => (
              <button
                key={col}
                onClick={() => setActiveFilter(col)}
                className={`relative flex-shrink-0 px-5 py-4 text-[10px] tracking-widest uppercase font-mono transition-colors duration-300 ${
                  activeFilter === col
                    ? 'text-gold-400'
                    : 'text-obsidian-400 hover:text-cream-300'
                }`}
              >
                {col}
                {activeFilter === col && (
                  <motion.div
                    layoutId="filter-underline"
                    className="absolute bottom-0 left-0 right-0 h-px bg-gold-500"
                  />
                )}
              </button>
            ))}

            {/* Count */}
            <div className="ml-auto flex-shrink-0 pl-6 py-4">
              <span className="text-[10px] tracking-widest text-obsidian-500 font-mono">
                {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Product grid */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-16 py-16 lg:py-20">
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((piece, i) => (
              <ProductCard key={piece.id} piece={piece} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-24">
            <p className="font-display text-3xl font-light text-obsidian-600 mb-3">No pieces found</p>
            <p className="text-sm text-obsidian-500 font-sans">Try a different collection filter.</p>
          </div>
        )}

        {/* Bottom CTA */}
        <ScrollReveal delay={0.2}>
          <div className="mt-24 border-t border-obsidian-700 pt-16 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono mb-2">
                Can't find what you're looking for?
              </p>
              <p className="font-display text-2xl font-light text-cream-200">
                Commission a piece made only for you.
              </p>
            </div>
            <Link
              to="/bespoke"
              className="group flex-shrink-0 inline-flex items-center gap-3 border border-gold-500 hover:bg-gold-500 text-gold-500 hover:text-obsidian-900 px-10 py-4 text-[11px] tracking-widest uppercase font-sans font-medium transition-all duration-500"
            >
              Begin a Commission
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </div>
  )
}