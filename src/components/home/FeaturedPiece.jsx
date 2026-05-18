import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ScrollReveal from '../animations/ScrollReveal'
import TextReveal from '../animations/TextReveal'

export default function FeaturedPiece() {
  return (
    <section className="py-24 lg:py-0 bg-obsidian-900 lg:min-h-screen flex items-center overflow-hidden">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-16 w-full">
        <div className="grid lg:grid-cols-2 items-center gap-0">
          {/* Image — bleeds to edge on desktop */}
          <ScrollReveal y={20} className="lg:-ml-16">
            <div className="relative aspect-[4/5] lg:aspect-[3/4] overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=900&q=85&auto=format"
                alt="The Oracle — featured piece"
                className="w-full h-full object-cover grayscale-[30%] group-hover:scale-105 transition-transform duration-[1.5s] ease-luxury"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-obsidian-900/60" />

              {/* Floating badge */}
              <div className="absolute top-6 left-6 flex flex-col gap-1">
                <div className="bg-gold-500 text-obsidian-900 text-[9px] tracking-widest uppercase font-mono px-3 py-2 font-medium">
                  Piece of the Season
                </div>
              </div>

              {/* Edition number */}
              <div className="absolute bottom-6 left-6">
                <p className="font-display text-6xl font-light text-gold-700/30 leading-none select-none">
                  02
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Content */}
          <div className="lg:pl-16 xl:pl-24 py-12 lg:py-0">
            <ScrollReveal>
              <p className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono mb-4">
                Gold Leaf Series · Piece No.2
              </p>
            </ScrollReveal>

            <TextReveal
              tag="h2"
              className="font-display text-5xl lg:text-7xl font-light text-cream-100 leading-tight mb-6"
            >
              The Oracle
            </TextReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-sm font-sans font-light text-obsidian-300 leading-relaxed mb-8 max-w-sm">
                Aged Moroccan calfskin, conditioned for 60 days before a single cut is made.
                The finish changes tone with the light — warm at dusk, austere at noon.
                Only 8 pairs exist.
              </p>
            </ScrollReveal>

            {/* Material specs */}
            <ScrollReveal delay={0.3}>
              <div className="space-y-3 mb-10 border-t border-obsidian-700 pt-6">
                {[
                  { label: 'Material', value: 'Aged Moroccan calfskin' },
                  { label: 'Hardware', value: '18k brushed gold' },
                  { label: 'Sole', value: 'Double-stitched leather' },
                  { label: 'Edition', value: '8 of 8 — 2 remaining' },
                ].map((spec) => (
                  <div key={spec.label} className="flex justify-between items-center border-b border-obsidian-800 pb-3">
                    <span className="text-[10px] tracking-widest uppercase text-obsidian-400 font-mono">{spec.label}</span>
                    <span className="text-sm text-cream-200 font-sans">{spec.value}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <div className="flex items-center justify-between mb-8">
                <p className="font-display text-3xl font-light text-gold-500">₦100,000,000</p>
                <span className="text-[9px] tracking-widest uppercase text-obsidian-400 font-mono border border-gold-subtle px-3 py-2">
                  2 Pairs Remain
                </span>
              </div>

              <Link
                to="/collections/the-oracle"
                className="group inline-flex items-center gap-4 bg-transparent border border-gold-500 hover:bg-gold-500 text-gold-500 hover:text-obsidian-900 px-10 py-4 text-[11px] tracking-widest uppercase font-sans font-medium transition-all duration-500 w-full justify-center"
              >
                Acquire This Piece
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}