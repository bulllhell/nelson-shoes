import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ScrollReveal from '../animations/ScrollReveal'
import TextReveal from '../animations/TextReveal'

const FEATURED_PIECES = [
  {
    id: 1,
    name: 'The Sovereign',
    collection: 'Obsidian Series',
    material: 'Hand-dyed Nile crocodile',
    price: '₦70,000,000',
    edition: '12 pairs only',
    remaining: 3,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=85&auto=format',
    slug: 'the-sovereign',
  },
  {
    id: 2,
    name: 'The Oracle',
    collection: 'Gold Leaf Series',
    material: 'Aged Moroccan calfskin',
    price: '₦100,000,000',
    edition: '8 pairs only',
    remaining: 2,
    image: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800&q=85&auto=format',
    slug: 'the-oracle',
  },
  {
    id: 3,
    name: 'The Emperor',
    collection: 'Bespoke Archive',
    material: 'Argentine ostrich, gold hardware',
    price: '₦200,000,000',
    edition: 'By commission only',
    remaining: null,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=85&auto=format',
    slug: 'the-emperor',
  },
]

function ProductCard({ piece, index }) {
  return (
    <ScrollReveal delay={index * 0.12} y={40}>
      <Link to={`/collections/${piece.slug}`} className="group block" data-cursor="hover">
        {/* Image */}
        <div className="relative overflow-hidden aspect-[3/4] mb-5 bg-obsidian-800">
          <img
            src={piece.image}
            alt={piece.name}
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-obsidian-900/30 group-hover:bg-obsidian-900/0 transition-all duration-700" />
          {/* Gold border on hover */}
          <div className="absolute inset-0 border border-transparent group-hover:border-gold-600/50 transition-colors duration-700" />

          {/* Edition badge */}
          <div className="absolute top-4 left-4">
            <span className="bg-obsidian-900/80 text-gold-500 text-[9px] tracking-widest uppercase font-mono px-3 py-1.5 border border-gold-subtle">
              {piece.edition}
            </span>
          </div>

          {/* Remaining signal */}
          {piece.remaining !== null && (
            <div className="absolute bottom-4 left-4 right-4">
              <div className="bg-obsidian-900/90 px-3 py-2 border-l-2 border-gold-500">
                <p className="text-[9px] tracking-widest uppercase text-gold-500 font-mono">
                  {piece.remaining} {piece.remaining === 1 ? 'pair' : 'pairs'} remaining
                </p>
              </div>
            </div>
          )}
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
            <p className="font-display text-sm text-gold-500">{piece.price}</p>
            <span className="text-[10px] tracking-widest uppercase text-obsidian-400 group-hover:text-gold-500 transition-colors duration-300 font-sans">
              View →
            </span>
          </div>
        </div>
      </Link>
    </ScrollReveal>
  )
}

export default function CollectionPreview() {
  return (
    <section className="py-24 lg:py-36 bg-obsidian-900">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-16">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div>
            <ScrollReveal>
              <p className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono mb-4">
                Current Collection
              </p>
            </ScrollReveal>
            <TextReveal
              tag="h2"
              className="font-display text-4xl lg:text-6xl font-light text-cream-100"
            >
              Selected Pieces
            </TextReveal>
          </div>
          <ScrollReveal delay={0.3}>
            <Link
              to="/collections"
              className="text-[11px] tracking-widest uppercase text-gold-500 hover:text-gold-300 transition-colors duration-300 border-b border-gold-subtle pb-1 hover:border-gold-400 whitespace-nowrap font-sans"
            >
              View All Pieces →
            </Link>
          </ScrollReveal>
        </div>

        {/* Product grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {FEATURED_PIECES.map((piece, i) => (
            <ProductCard key={piece.id} piece={piece} index={i} />
          ))}
        </div>

        {/* Bottom divider */}
        <ScrollReveal delay={0.2}>
          <div className="mt-20 flex items-center gap-6">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gold-800/30" />
            <p className="text-[9px] tracking-ultrawide uppercase text-obsidian-500 font-mono">
              Collection 2025
            </p>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gold-800/30" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}