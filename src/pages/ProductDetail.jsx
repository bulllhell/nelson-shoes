import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  RiArrowLeftLine,
  RiShieldCheckLine,
  RiTruckLine,
  RiAwardLine,
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiWhatsappLine,
} from 'react-icons/ri'
import { getProductBySlug, PRODUCTS } from '../data/products'
import ScrollReveal from '../components/animations/ScrollReveal'
import TextReveal from '../components/animations/TextReveal'

function ImageGallery({ images, name }) {
  const [active, setActive] = useState(0)

  const prev = () => setActive((i) => (i === 0 ? images.length - 1 : i - 1))
  const next = () => setActive((i) => (i === images.length - 1 ? 0 : i + 1))

  return (
    <div className="flex flex-col gap-4">
      {/* Main image */}
      <div className="relative aspect-[4/5] overflow-hidden bg-obsidian-800 group">
        <AnimatePresence mode="wait">
          <motion.img
            key={active}
            src={images[active]}
            alt={`${name} view ${active + 1}`}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Nav arrows */}
        <button
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 border border-gold-subtle bg-obsidian-900/70 flex items-center justify-center text-cream-300 hover:text-gold-400 hover:border-gold-400 transition-all duration-300 opacity-0 group-hover:opacity-100"
          aria-label="Previous image"
        >
          <RiArrowLeftSLine size={18} />
        </button>
        <button
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 border border-gold-subtle bg-obsidian-900/70 flex items-center justify-center text-cream-300 hover:text-gold-400 hover:border-gold-400 transition-all duration-300 opacity-0 group-hover:opacity-100"
          aria-label="Next image"
        >
          <RiArrowRightSLine size={18} />
        </button>

        {/* Image counter */}
        <div className="absolute bottom-4 right-4 bg-obsidian-900/80 px-3 py-1.5 border border-gold-subtle">
          <span className="text-[9px] tracking-widest font-mono text-gold-600">
            {String(active + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-4 gap-2">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`relative aspect-square overflow-hidden transition-all duration-300 ${
              active === i ? 'ring-1 ring-gold-500' : 'opacity-50 hover:opacity-80'
            }`}
          >
            <img src={img} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}

function SpecRow({ label, value }) {
  return (
    <div className="flex justify-between items-start py-4 border-b border-obsidian-700 gap-4">
      <span className="text-[10px] tracking-widest uppercase text-obsidian-400 font-mono flex-shrink-0">{label}</span>
      <span className="text-sm text-cream-200 font-sans text-right">{value}</span>
    </div>
  )
}

export default function ProductDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const product = getProductBySlug(slug)
  const [activeTab, setActiveTab] = useState('material')
  const [addedToCart, setAddedToCart] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [slug])

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-16 text-center px-6">
        <p className="font-display text-5xl font-light text-obsidian-600 mb-4">Piece not found</p>
        <Link to="/collections" className="text-[11px] tracking-widest uppercase text-gold-500 hover:text-gold-300 transition-colors font-sans border-b border-gold-subtle pb-1">
          ← Back to Collections
        </Link>
      </div>
    )
  }

  const handleAcquire = () => {
    if (product.bespoke) {
      navigate('/bespoke')
    } else {
      setAddedToCart(true)
      setTimeout(() => setAddedToCart(false), 2500)
    }
  }

  const related = PRODUCTS.filter((p) => p.id !== product.id && p.collection === product.collection).slice(0, 2)

  const tabs = [
    { id: 'material', label: 'Material' },
    { id: 'specs', label: 'Specifications' },
    { id: 'care', label: 'Care' },
    { id: 'artisan', label: 'Artisan' },
  ]

  return (
    <div className="min-h-screen bg-obsidian-900 pt-16">
      {/* Breadcrumb */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-16 py-6">
        <div className="flex items-center gap-3">
          <Link
            to="/collections"
            className="flex items-center gap-2 text-[10px] tracking-widest uppercase text-obsidian-400 hover:text-gold-500 transition-colors duration-300 font-mono"
          >
            <RiArrowLeftLine size={12} />
            Collections
          </Link>
          <span className="text-obsidian-600">/</span>
          <span className="text-[10px] tracking-widest uppercase text-gold-600 font-mono">{product.name}</span>
        </div>
      </div>

      {/* Main product section */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-16 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">

          {/* Left: Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <ImageGallery images={product.images} name={product.name} />
          </motion.div>

          {/* Right: Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col"
          >
            {/* Collection + edition */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono">
                {product.collection}
              </p>
              <span className="text-[9px] tracking-widest uppercase text-obsidian-400 font-mono border border-gold-subtle px-3 py-1.5">
                {product.edition}
              </span>
            </div>

            {/* Name */}
            <div className="overflow-hidden mb-3">
              <motion.h1
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-5xl lg:text-6xl font-light text-cream-100 leading-tight"
              >
                {product.name}
              </motion.h1>
            </div>

            <p className="text-sm text-obsidian-300 font-sans mb-6">{product.material}</p>

            {/* Price + remaining */}
            <div className="flex items-end justify-between mb-8 pb-8 border-b border-obsidian-700">
              <div>
                <p className="text-[9px] tracking-widest uppercase text-obsidian-500 font-mono mb-1">
                  {product.bespoke ? 'Starting from' : 'Price'}
                </p>
                <p className="font-display text-4xl font-light text-gold-500">{product.priceDisplay}</p>
              </div>
              {product.remaining !== null && (
                <div className="text-right">
                  <div className="flex items-center gap-2 justify-end">
                    <div className={`w-1.5 h-1.5 rounded-full ${product.remaining <= 2 ? 'bg-red-400' : 'bg-gold-500'} animate-pulse`} />
                    <p className="text-[10px] tracking-widest uppercase text-obsidian-400 font-mono">
                      {product.remaining} {product.remaining === 1 ? 'pair' : 'pairs'} left
                    </p>
                  </div>
                  <p className="text-[9px] text-obsidian-500 font-mono mt-1">of {product.edition}</p>
                </div>
              )}
            </div>

            {/* Tabs */}
            <div className="flex gap-0 border-b border-obsidian-700 mb-6 overflow-x-auto scrollbar-none">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex-shrink-0 px-4 py-3 text-[10px] tracking-widest uppercase font-mono transition-colors duration-300 ${
                    activeTab === tab.id ? 'text-gold-400' : 'text-obsidian-400 hover:text-cream-300'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="tab-underline"
                      className="absolute bottom-0 left-0 right-0 h-px bg-gold-500"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="mb-8 min-h-[120px]"
              >
                {activeTab === 'material' && (
                  <p className="text-sm font-sans font-light text-obsidian-300 leading-relaxed">
                    {product.materialDetail}
                  </p>
                )}
                {activeTab === 'specs' && (
                  <div className="divide-y divide-obsidian-800">
                    <SpecRow label="Material" value={product.material} />
                    <SpecRow label="Sole" value={product.sole} />
                    <SpecRow label="Hardware" value={product.hardware} />
                    <SpecRow label="Lining" value={product.lining} />
                    <SpecRow label="Craft time" value={product.craftTime} />
                    <SpecRow label="Edition" value={product.edition} />
                  </div>
                )}
                {activeTab === 'care' && (
                  <div>
                    <p className="text-sm font-sans font-light text-obsidian-300 leading-relaxed mb-4">
                      {product.care}
                    </p>
                    <p className="text-[10px] tracking-widest uppercase text-gold-700 font-mono">
                      Full care kit included with every pair
                    </p>
                  </div>
                )}
                {activeTab === 'artisan' && (
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-obsidian-700 border border-gold-subtle flex-shrink-0 flex items-center justify-center">
                      <span className="font-display text-xl text-gold-600">
                        {product.artisan.split(' ').map((n) => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="font-display text-xl font-light text-cream-200 mb-1">{product.artisan}</p>
                      <p className="text-[10px] tracking-widest uppercase text-gold-600 font-mono mb-3">{product.artisanTitle}</p>
                      <p className="text-sm font-sans text-obsidian-300 leading-relaxed">
                        This pair was personally crafted by {product.artisan.split(' ')[0]}, one of Nelson's most trusted artisans. Their signature is embedded in the insole of every pair they create.
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Trust signals */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {[
                { icon: RiShieldCheckLine, label: 'Certificate of Authenticity' },
                { icon: RiTruckLine, label: 'White-glove delivery' },
                { icon: RiAwardLine, label: 'Lifetime artisan support' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-2 p-3 border border-obsidian-700 text-center">
                  <Icon size={16} className="text-gold-600" />
                  <p className="text-[9px] tracking-wider text-obsidian-400 font-sans leading-tight">{label}</p>
                </div>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col gap-3">
              <motion.button
                onClick={handleAcquire}
                whileTap={{ scale: 0.98 }}
                className={`group w-full py-4 text-[11px] tracking-widest uppercase font-sans font-medium transition-all duration-500 flex items-center justify-center gap-3 ${
                  addedToCart
                    ? 'bg-gold-600 text-obsidian-900'
                    : 'bg-gold-500 hover:bg-gold-400 text-obsidian-900'
                }`}
              >
                {addedToCart
                  ? '✓ Added to Cart'
                  : product.bespoke
                  ? 'Begin Commission'
                  : 'Acquire This Piece'}
                {!addedToCart && (
                  <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                )}
              </motion.button>

              <a
                href="https://wa.me/2348000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 border border-gold-subtle hover:border-gold-400 text-cream-300 hover:text-gold-400 text-[11px] tracking-widest uppercase font-sans font-medium transition-all duration-500 flex items-center justify-center gap-3"
              >
                <RiWhatsappLine size={16} />
                Speak to a Concierge
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Related pieces */}
      {related.length > 0 && (
        <div className="border-t border-obsidian-700 py-20">
          <div className="max-w-screen-xl mx-auto px-6 lg:px-16">
            <ScrollReveal>
              <p className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono mb-2">From the same series</p>
              <h2 className="font-display text-3xl font-light text-cream-100 mb-12">You may also covet</h2>
            </ScrollReveal>
            <div className="grid sm:grid-cols-2 gap-8 lg:gap-12">
              {related.map((piece, i) => (
                <ScrollReveal key={piece.id} delay={i * 0.1} y={20}>
                  <Link to={`/collections/${piece.slug}`} className="group block" data-cursor="hover">
                    <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-obsidian-800">
                      <img
                        src={piece.images[0]}
                        alt={piece.name}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.2s]"
                      />
                      <div className="absolute inset-0 bg-obsidian-900/30 group-hover:bg-obsidian-900/0 transition-all duration-700" />
                    </div>
                    <p className="text-[9px] tracking-widest uppercase text-gold-600 font-mono mb-1">{piece.collection}</p>
                    <h3 className="font-display text-xl font-light text-cream-200 group-hover:text-gold-400 transition-colors duration-300 mb-1">{piece.name}</h3>
                    <p className="font-display text-sm text-gold-500">{piece.priceDisplay}</p>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}