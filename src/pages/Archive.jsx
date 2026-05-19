import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiLockLine } from 'react-icons/ri'
import ScrollReveal from '../components/animations/ScrollReveal'
import TextReveal from '../components/animations/TextReveal'

const ARCHIVE_YEARS = [
  {
    year: '2024',
    theme: 'Obsidian & Gold',
    desc: 'A collection born from the tension between darkness and light. Twelve pieces. Every pair sold.',
    pieces: 12,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=85&auto=format',
    items: [
      { name: 'The Monarch', material: 'Black Nile crocodile', edition: '6 pairs', sold: true, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80&auto=format' },
      { name: 'The Vessel', material: 'Gold-foiled calfskin', edition: '4 pairs', sold: true, image: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=500&q=80&auto=format' },
      { name: 'The Pillar', material: 'Smoked ostrich', edition: '8 pairs', sold: true, image: 'https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=500&q=80&auto=format' },
    ],
  },
  {
    year: '2023',
    theme: 'The Lagos Edition',
    desc: 'A love letter to the city that made us. Raw, textured, unapologetically Nigerian.',
    pieces: 9,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=900&q=85&auto=format',
    items: [
      { name: 'The Island', material: 'Lagos python', edition: '3 pairs', sold: true, image: 'https://images.unsplash.com/photo-1597248374161-426f0d6d2fc9?w=500&q=80&auto=format' },
      { name: 'The Mainland', material: 'Bark-tanned goatskin', edition: '6 pairs', sold: true, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&auto=format' },
      { name: 'The Bridge', material: 'Woven leather, brass tacks', edition: '4 pairs', sold: true, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80&auto=format' },
    ],
  },
  {
    year: '2022',
    theme: 'Silence & Form',
    desc: 'Minimalism taken to its logical extreme. No hardware. No embellishment. Only shape.',
    pieces: 6,
    image: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=900&q=85&auto=format',
    items: [
      { name: 'The Void', material: 'Matte black suede', edition: '5 pairs', sold: true, image: 'https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=500&q=80&auto=format' },
      { name: 'The Form', material: 'Ivory full-grain calf', edition: '4 pairs', sold: true, image: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=500&q=80&auto=format' },
    ],
  },
  {
    year: '2021',
    theme: 'After the Storm',
    desc: 'Made during lockdown. A meditation on what endures when everything else is stripped away.',
    pieces: 8,
    image: 'https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=900&q=85&auto=format',
    items: [
      { name: 'The Resolve', material: 'Cognac crocodile', edition: '4 pairs', sold: true, image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&q=80&auto=format' },
      { name: 'The Return', material: 'Aged tan calfskin', edition: '6 pairs', sold: true, image: 'https://images.unsplash.com/photo-1597248374161-426f0d6d2fc9?w=500&q=80&auto=format' },
    ],
  },
]

function ArchiveYear({ entry, index }) {
  const [open, setOpen] = useState(index === 0)
  const isEven = index % 2 === 0

  return (
    <ScrollReveal delay={0.05} y={20}>
      <div className="border-t border-obsidian-700 group">
        {/* Year header — clickable */}
        <button
          onClick={() => setOpen((o) => !o)}
          className="w-full flex items-center justify-between py-8 text-left gap-6"
        >
          <div className="flex items-center gap-8">
            <span className="font-display text-6xl lg:text-8xl font-light text-obsidian-700 group-hover:text-obsidian-600 transition-colors duration-500 leading-none flex-shrink-0">
              {entry.year}
            </span>
            <div>
              <p className="text-[9px] tracking-ultrawide uppercase text-gold-600 font-mono mb-1">
                {entry.pieces} pieces · All sold
              </p>
              <p className="font-display text-xl lg:text-3xl font-light text-cream-200 group-hover:text-gold-400 transition-colors duration-500">
                {entry.theme}
              </p>
            </div>
          </div>
          <motion.div
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="w-8 h-8 border border-gold-subtle flex items-center justify-center flex-shrink-0 text-gold-600 group-hover:border-gold-400 transition-colors duration-300"
          >
            <span className="text-lg leading-none">+</span>
          </motion.div>
        </button>

        {/* Expanded content */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="pb-12">
                {/* Collection hero */}
                <div className="grid lg:grid-cols-2 gap-8 mb-10">
                  <div className={`relative aspect-[16/9] overflow-hidden bg-obsidian-800 ${!isEven ? 'lg:order-2' : ''}`}>
                    <img
                      src={entry.image}
                      alt={entry.theme}
                      className="w-full h-full object-cover"
                      style={{ filter: 'brightness(0.55) saturate(0.5)' }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900/60 to-transparent" />
                    <div className="absolute bottom-5 left-5">
                      <p className="font-display text-2xl font-light text-cream-200">{entry.theme}</p>
                      <p className="text-[9px] tracking-widest uppercase text-gold-600 font-mono mt-1">{entry.year} · {entry.pieces} pieces</p>
                    </div>
                  </div>
                  <div className={`flex flex-col justify-center ${!isEven ? 'lg:order-1' : ''}`}>
                    <p className="text-sm font-sans font-light text-obsidian-300 leading-relaxed mb-6">
                      {entry.desc}
                    </p>
                    <div className="flex items-center gap-3">
                      <RiLockLine size={12} className="text-obsidian-500" />
                      <p className="text-[10px] tracking-widest uppercase text-obsidian-500 font-mono">
                        This collection is closed. All pieces have found their custodians.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Piece grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {entry.items.map((item, i) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="group relative"
                    >
                      <div className="relative aspect-[3/4] overflow-hidden mb-3 bg-obsidian-800">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover grayscale opacity-50 group-hover:opacity-70 transition-all duration-700"
                        />
                        {/* Sold overlay */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="border border-obsidian-500/60 px-4 py-2">
                            <p className="text-[9px] tracking-widest uppercase text-obsidian-400 font-mono">Sold</p>
                          </div>
                        </div>
                      </div>
                      <p className="text-[9px] tracking-widest uppercase text-obsidian-500 font-mono mb-1">{item.edition}</p>
                      <p className="font-display text-base font-light text-obsidian-300">{item.name}</p>
                      <p className="text-[11px] text-obsidian-500 font-sans">{item.material}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ScrollReveal>
  )
}

export default function Archive() {
  return (
    <div className="min-h-screen bg-obsidian-900 pt-16">
      {/* Header */}
      <div className="relative py-20 lg:py-32 border-b border-obsidian-700 overflow-hidden">
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
          aria-hidden="true"
        >
          <span className="font-display text-[22vw] font-light text-obsidian-800/15 tracking-widest whitespace-nowrap">
            Archive
          </span>
        </div>
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16 relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono mb-4"
          >
            Nelson Shoes · Heritage Archive
          </motion.p>
          <div className="overflow-hidden mb-6">
            <motion.h1
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-5xl lg:text-8xl font-light text-cream-100 leading-none"
            >
              Archive
            </motion.h1>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm font-sans text-obsidian-300 max-w-lg leading-relaxed"
          >
            Every Nelson collection is closed forever once sold. These pieces no longer exist
            for purchase — only in the wardrobes of the few who were present. This is their record.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-8 mt-10"
          >
            {[
              { value: '27', label: 'Years of collections' },
              { value: '810+', label: 'Archive pieces' },
              { value: '100%', label: 'Sell-through rate' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl font-light text-gold-500">{stat.value}</p>
                <p className="text-[9px] tracking-widest uppercase text-obsidian-500 font-mono mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Archive list */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-16 py-8 pb-24">
        {ARCHIVE_YEARS.map((entry, i) => (
          <ArchiveYear key={entry.year} entry={entry} index={i} />
        ))}

        {/* Final border */}
        <div className="border-t border-obsidian-700 pt-16 mt-4 text-center">
          <p className="text-[10px] tracking-widest uppercase text-obsidian-600 font-mono mb-2">Est. 1998</p>
          <p className="font-display text-2xl font-light text-obsidian-600">27 years of work. None of it repeated.</p>
        </div>
      </div>
    </div>
  )
}