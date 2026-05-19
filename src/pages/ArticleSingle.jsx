import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RiArrowLeftLine, RiTimeLine } from 'react-icons/ri'
import { getArticleBySlug, ARTICLES } from '../data/articles'
import ScrollReveal from '../components/animations/ScrollReveal'

export default function ArticleSingle() {
  const { slug } = useParams()
  const article = getArticleBySlug(slug)
  const related = ARTICLES.filter((a) => a.slug !== slug && a.category === article?.category).slice(0, 2)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [slug])

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-16 text-center px-6">
        <p className="font-display text-5xl font-light text-obsidian-600 mb-4">Essay not found</p>
        <Link to="/editorial" className="text-[11px] tracking-widest uppercase text-gold-500 hover:text-gold-300 transition-colors font-sans border-b border-gold-subtle pb-1">
          ← Back to Editorial
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-obsidian-900 pt-16">
      {/* Hero image */}
      <div className="relative aspect-[21/9] overflow-hidden bg-obsidian-800 max-h-[70vh]">
        <motion.img
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.45) saturate(0.7)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900 via-transparent to-obsidian-900/30" />

        {/* Back nav */}
        <div className="absolute top-6 left-6 lg:left-16">
          <Link
            to="/editorial"
            className="flex items-center gap-2 text-[10px] tracking-widest uppercase text-cream-300/70 hover:text-gold-400 transition-colors duration-300 font-mono"
          >
            <RiArrowLeftLine size={12} />
            Editorial
          </Link>
        </div>

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 max-w-screen-lg mx-auto px-6 lg:px-16 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-obsidian-900/80 text-gold-500 text-[9px] tracking-widest uppercase font-mono px-3 py-1.5 border border-gold-subtle">
                {article.category}
              </span>
              <span className="text-[9px] tracking-widest text-cream-300/50 font-mono flex items-center gap-1.5">
                <RiTimeLine size={9} />
                {article.readTime} · {article.date}
              </span>
            </div>
            <h1 className="font-display text-4xl lg:text-6xl font-light text-cream-100 leading-tight mb-3">
              {article.title}
            </h1>
            <p className="text-base text-obsidian-300 font-sans font-light italic">
              {article.subtitle}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Article body */}
      <div className="max-w-screen-lg mx-auto px-6 lg:px-16 py-16 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Sidebar */}
          <div className="hidden lg:block lg:col-span-2">
            <div className="sticky top-28 flex flex-col items-center gap-6">
              <div className="w-px h-24 bg-gradient-to-b from-transparent to-gold-800/40" />
              <p className="font-display text-4xl font-light text-gold-800/30 leading-none [writing-mode:vertical-rl] tracking-widest select-none">
                {article.category}
              </p>
            </div>
          </div>

          {/* Body */}
          <div className="lg:col-span-8">
            {/* Pull quote from excerpt */}
            <ScrollReveal>
              <blockquote className="border-l-2 border-gold-600 pl-6 mb-12">
                <p className="font-display text-xl lg:text-2xl font-light text-cream-200 leading-relaxed italic">
                  "{article.excerpt}"
                </p>
              </blockquote>
            </ScrollReveal>

            {/* Body paragraphs */}
            <div className="space-y-7">
              {article.body.map((para, i) => (
                <ScrollReveal key={i} delay={i * 0.08}>
                  <p className="text-base lg:text-lg font-sans font-light text-obsidian-200 leading-[1.85]">
                    {para}
                  </p>
                </ScrollReveal>
              ))}
            </div>

            {/* End mark */}
            <ScrollReveal delay={0.2}>
              <div className="mt-16 flex items-center gap-4">
                <div className="flex-1 h-px bg-gradient-to-r from-gold-800/30 to-transparent" />
                <span className="font-display text-lg text-gold-700">◆</span>
                <div className="flex-1 h-px bg-gradient-to-l from-gold-800/30 to-transparent" />
              </div>
            </ScrollReveal>

            {/* Back to editorial */}
            <ScrollReveal delay={0.3}>
              <div className="mt-12 flex items-center justify-between">
                <Link
                  to="/editorial"
                  className="flex items-center gap-2 text-[10px] tracking-widest uppercase text-obsidian-400 hover:text-gold-500 transition-colors duration-300 font-mono"
                >
                  <RiArrowLeftLine size={12} />
                  All essays
                </Link>
                <Link
                  to="/collections"
                  className="text-[10px] tracking-widest uppercase text-gold-600 hover:text-gold-400 transition-colors duration-300 font-mono"
                >
                  Explore the collection →
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Right spacer */}
          <div className="hidden lg:block lg:col-span-2" />
        </div>

        {/* Related essays */}
        {related.length > 0 && (
          <div className="border-t border-obsidian-700 pt-16 mt-16">
            <ScrollReveal>
              <p className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono mb-2">
                Continue reading
              </p>
              <h2 className="font-display text-3xl font-light text-cream-100 mb-10">
                More from {article.category}
              </h2>
            </ScrollReveal>
            <div className="grid sm:grid-cols-2 gap-8">
              {related.map((rel, i) => (
                <ScrollReveal key={rel.id} delay={i * 0.1} y={20}>
                  <Link to={`/editorial/${rel.slug}`} className="group block" data-cursor="hover">
                    <div className="relative aspect-[4/3] overflow-hidden mb-4 bg-obsidian-800">
                      <img
                        src={rel.thumbImage}
                        alt={rel.title}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.2s]"
                      />
                      <div className="absolute inset-0 bg-obsidian-900/30 group-hover:bg-obsidian-900/0 transition-all duration-700" />
                    </div>
                    <p className="text-[9px] tracking-widest text-obsidian-500 font-mono mb-2">{rel.readTime} · {rel.date}</p>
                    <h3 className="font-display text-xl font-light text-cream-200 group-hover:text-gold-400 transition-colors duration-300">{rel.title}</h3>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}