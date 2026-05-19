import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { RiArrowRightLine, RiTimeLine } from 'react-icons/ri'
import { ARTICLES, CATEGORIES } from '../data/articles'
import ScrollReveal from '../components/animations/ScrollReveal'
import TextReveal from '../components/animations/TextReveal'

function FeaturedCard({ article }) {
  return (
    <Link
      to={`/editorial/${article.slug}`}
      className="group block relative overflow-hidden"
      data-cursor="hover"
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-obsidian-800">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.4s] ease-luxury"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900 via-obsidian-900/40 to-transparent" />
        <div className="absolute inset-0 border border-transparent group-hover:border-gold-700/40 transition-colors duration-700" />

        {/* Category */}
        <div className="absolute top-5 left-5">
          <span className="bg-obsidian-900/80 text-gold-500 text-[9px] tracking-widest uppercase font-mono px-3 py-1.5 border border-gold-subtle">
            {article.category}
          </span>
        </div>

        {/* Content overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-7">
          <p className="text-[9px] tracking-widest uppercase text-gold-600 font-mono mb-3 flex items-center gap-2">
            <RiTimeLine size={10} />
            {article.readTime} · {article.date}
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-light text-cream-100 leading-tight mb-2 group-hover:text-gold-300 transition-colors duration-500">
            {article.title}
          </h2>
          <p className="text-sm text-obsidian-300 font-sans leading-relaxed line-clamp-2 max-w-2xl">
            {article.excerpt}
          </p>
          <div className="mt-4 flex items-center gap-2 text-[10px] tracking-widest uppercase text-gold-600 font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            Read essay <RiArrowRightLine size={11} className="group-hover:translate-x-1 transition-transform duration-300" />
          </div>
        </div>
      </div>
    </Link>
  )
}

function ArticleCard({ article, index }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        to={`/editorial/${article.slug}`}
        className="group flex flex-col"
        data-cursor="hover"
      >
        {/* Thumb */}
        <div className="relative overflow-hidden aspect-[4/3] mb-5 bg-obsidian-800">
          <img
            src={article.thumbImage}
            alt={article.title}
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.2s] ease-luxury"
          />
          <div className="absolute inset-0 bg-obsidian-900/25 group-hover:bg-obsidian-900/0 transition-all duration-700" />
          <div className="absolute inset-0 border border-transparent group-hover:border-gold-700/40 transition-colors duration-700" />
          <div className="absolute top-4 left-4">
            <span className="bg-obsidian-900/80 text-gold-600 text-[8px] tracking-widest uppercase font-mono px-2.5 py-1 border border-gold-subtle">
              {article.category}
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 flex flex-col">
          <p className="text-[9px] tracking-widest text-obsidian-500 font-mono mb-2 flex items-center gap-2">
            <RiTimeLine size={9} />
            {article.readTime} · {article.date}
          </p>
          <h3 className="font-display text-xl lg:text-2xl font-light text-cream-200 group-hover:text-gold-400 transition-colors duration-300 leading-tight mb-2">
            {article.title}
          </h3>
          <p className="text-xs text-obsidian-400 font-sans leading-relaxed line-clamp-3 flex-1">
            {article.excerpt}
          </p>
          <div className="mt-4 flex items-center gap-1.5 text-[10px] tracking-widest uppercase text-obsidian-500 group-hover:text-gold-600 transition-colors duration-300 font-mono">
            Read <RiArrowRightLine size={11} className="group-hover:translate-x-1 transition-transform duration-300" />
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default function Editorial() {
  const [activeCategory, setActiveCategory] = useState('All')

  const featured = ARTICLES.filter((a) => a.featured)
  const filtered = activeCategory === 'All'
    ? ARTICLES.filter((a) => !a.featured)
    : ARTICLES.filter((a) => a.category === activeCategory && !a.featured)
  const allFiltered = activeCategory === 'All'
    ? ARTICLES
    : ARTICLES.filter((a) => a.category === activeCategory)

  return (
    <div className="min-h-screen bg-obsidian-900 pt-16">
      {/* Page header */}
      <div className="relative py-20 lg:py-28 border-b border-obsidian-700 overflow-hidden">
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
          aria-hidden="true"
        >
          <span className="font-display text-[18vw] font-light text-obsidian-800/20 tracking-widest whitespace-nowrap">
            Stories
          </span>
        </div>
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16 relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono mb-4"
          >
            Nelson Editorial
          </motion.p>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-5xl lg:text-8xl font-light text-cream-100 leading-none"
            >
              Editorial
            </motion.h1>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 text-sm font-sans text-obsidian-300 max-w-lg leading-relaxed"
          >
            Essays on craft, culture, and the philosophy of making things that matter.
            Written by and for those who believe that how something is made is as
            important as what it is.
          </motion.p>
        </div>
      </div>

      {/* Featured stories */}
      {activeCategory === 'All' && (
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16 pt-16 pb-8">
          <ScrollReveal>
            <p className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono mb-8">
              Featured essays
            </p>
          </ScrollReveal>

          <div className="grid lg:grid-cols-2 gap-6 mb-16">
            {featured.map((article, i) => (
              <ScrollReveal key={article.id} delay={i * 0.1} y={20}>
                <FeaturedCard article={article} />
              </ScrollReveal>
            ))}
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-obsidian-600 to-transparent mb-8" />
        </div>
      )}

      {/* Category filter + grid */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-16 pb-24">
        {/* Filters */}
        <div className="flex items-center gap-0 border-b border-obsidian-700 mb-12 overflow-x-auto scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`relative flex-shrink-0 px-5 py-4 text-[10px] tracking-widest uppercase font-mono transition-colors duration-300 ${
                activeCategory === cat
                  ? 'text-gold-400'
                  : 'text-obsidian-400 hover:text-cream-300'
              }`}
            >
              {cat}
              {activeCategory === cat && (
                <motion.div
                  layoutId="editorial-filter"
                  className="absolute bottom-0 left-0 right-0 h-px bg-gold-500"
                />
              )}
            </button>
          ))}
          <div className="ml-auto flex-shrink-0 pl-6 py-4">
            <span className="text-[10px] tracking-widest text-obsidian-500 font-mono">
              {allFiltered.length} {allFiltered.length === 1 ? 'essay' : 'essays'}
            </span>
          </div>
        </div>

        {/* Article grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14">
          <AnimatePresence mode="popLayout">
            {(activeCategory === 'All' ? filtered : allFiltered).map((article, i) => (
              <ArticleCard key={article.id} article={article} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty */}
        {allFiltered.length === 0 && (
          <div className="text-center py-20">
            <p className="font-display text-3xl font-light text-obsidian-600">No essays in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  )
}