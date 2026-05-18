import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiPlayCircleLine, RiCloseLine } from 'react-icons/ri'
import ScrollReveal from '../animations/ScrollReveal'
import TextReveal from '../animations/TextReveal'

export default function BrandFilm() {
  const [playing, setPlaying] = useState(false)

  return (
    <section className="relative py-24 lg:py-36 bg-obsidian-900 overflow-hidden">
      {/* Decorative text background */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span className="font-display text-[18vw] font-light text-obsidian-800/30 tracking-widest whitespace-nowrap">
          CRAFT
        </span>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 lg:px-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Left: text */}
          <div>
            <ScrollReveal>
              <p className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono mb-6">
                The Making
              </p>
            </ScrollReveal>

            <TextReveal
              tag="h2"
              className="font-display text-4xl lg:text-6xl font-light text-cream-100 leading-tight mb-8"
            >
              Every stitch is a deliberate act of legacy.
            </TextReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-sm lg:text-base font-sans font-light text-obsidian-300 leading-relaxed mb-8 max-w-md">
                From the marshes of the Niger Delta to the finest ateliers of Lagos,
                our leather is selected by hand, treated for months, and transformed
                by artisans who have inherited this craft across generations.
              </p>
              <p className="text-sm font-sans font-light text-obsidian-300 leading-relaxed max-w-md">
                A Nelson shoe is not made in days. It is made in seasons.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <div className="mt-10 flex items-center gap-4">
                <div className="w-12 h-px bg-gold-600" />
                <span className="text-[10px] tracking-widest uppercase text-gold-600 font-mono">
                  Est. 1998 · Lagos, Nigeria
                </span>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: film poster / play */}
          <ScrollReveal delay={0.15} y={40}>
            <div
              className="relative aspect-[4/5] overflow-hidden cursor-pointer group"
              onClick={() => setPlaying(true)}
              data-cursor="hover"
            >
              <img
                src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=900&q=85&auto=format"
                alt="Artisan crafting a Nelson shoe"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
              />
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-obsidian-900/40 group-hover:bg-obsidian-900/20 transition-all duration-700" />
              {/* Gold border reveal */}
              <div className="absolute inset-0 border border-gold-subtle group-hover:border-gold-400 transition-colors duration-500" />
              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="flex flex-col items-center gap-3"
                >
                  <div className="w-16 h-16 border border-gold-400/60 flex items-center justify-center group-hover:border-gold-400 transition-colors duration-300">
                    <RiPlayCircleLine size={28} className="text-gold-400" />
                  </div>
                  <span className="text-[9px] tracking-widest uppercase text-gold-500 font-mono">
                    Watch the Story
                  </span>
                </motion.div>
              </div>
              {/* Duration badge */}
              <div className="absolute bottom-4 right-4 bg-obsidian-900/80 px-3 py-1.5 border border-gold-subtle">
                <span className="text-[9px] tracking-wider font-mono text-gold-600">4:32</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Video lightbox */}
      <AnimatePresence>
        {playing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-obsidian-900/96 flex items-center justify-center p-6"
            onClick={() => setPlaying(false)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl aspect-video bg-obsidian-800 flex items-center justify-center border border-gold-subtle"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-obsidian-400 font-sans text-sm tracking-wider">
                Brand film would play here
              </p>
              <button
                onClick={() => setPlaying(false)}
                className="absolute top-4 right-4 text-cream-300 hover:text-gold-400 transition-colors"
                aria-label="Close video"
              >
                <RiCloseLine size={24} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}