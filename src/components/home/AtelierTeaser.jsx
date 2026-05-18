import { Link } from 'react-router-dom'
import ScrollReveal from '../animations/ScrollReveal'
import TextReveal from '../animations/TextReveal'

export default function AtelierTeaser() {
  return (
    <section className="relative py-36 lg:py-48 overflow-hidden">
      {/* Full bleed background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1597248374161-426f0d6d2fc9?w=1800&q=80&auto=format"
          alt="The atelier"
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.15) saturate(0.5)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian-900/80 via-transparent to-obsidian-900/80" />
      </div>

      {/* Decorative horizontal rule */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-800/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-800/40 to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-16 text-center">
        <ScrollReveal>
          <p className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono mb-8">
            The Bespoke Experience
          </p>
        </ScrollReveal>

        <TextReveal
          tag="h2"
          className="font-display text-5xl lg:text-7xl font-light text-cream-100 leading-tight mb-8"
        >
          A shoe made only for you.
        </TextReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-sm lg:text-base font-sans font-light text-obsidian-300 leading-relaxed mb-12 max-w-xl mx-auto">
            The bespoke commission is not a purchase. It is a private conversation
            between you and our master artisan — about occasion, material, purpose,
            and the story you wish your shoes to tell.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Link
              to="/bespoke"
              className="group inline-flex items-center gap-3 bg-gold-500 hover:bg-gold-400 text-obsidian-900 px-12 py-5 text-[11px] tracking-widest uppercase font-sans font-medium transition-all duration-500"
            >
              Begin a Commission
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </Link>
            <Link
              to="/atelier"
              className="text-[11px] tracking-widest uppercase text-cream-300 hover:text-gold-400 transition-colors duration-300 font-sans border-b border-obsidian-600 pb-1 hover:border-gold-500"
            >
              Visit the Atelier
            </Link>
          </div>

          <p className="mt-8 text-[10px] tracking-widest text-obsidian-500 font-mono">
            Commissions from ₦100,000,000 · 4–6 month creation timeline
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}