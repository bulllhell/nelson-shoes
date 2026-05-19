import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RiArrowDownLine } from 'react-icons/ri'
import ScrollReveal from '../components/animations/ScrollReveal'
import TextReveal from '../components/animations/TextReveal'

const ARTISANS = [
  {
    name: 'Nelson Adichie',
    title: 'Founder & Master Artisan',
    years: '27 years',
    initials: 'NA',
    specialty: 'Bespoke construction, exotic leathers',
    quote: 'I do not make shoes. I make objects that carry the weight of who you are.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=85&auto=format',
    pieces: 312,
  },
  {
    name: 'Emmanuel Okafor',
    title: 'Master Cordwainer',
    years: '22 years',
    initials: 'EO',
    specialty: 'Goodyear welting, crocodile and ostrich',
    quote: 'Every piece of leather has a memory. My job is to honour it.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=85&auto=format',
    pieces: 228,
  },
  {
    name: 'Chisom Adeyemi',
    title: 'Senior Artisan',
    years: '15 years',
    initials: 'CA',
    specialty: 'Calfskin, hand-painting, lacquer finish',
    quote: 'Patience is not a virtue in this craft — it is the craft.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=85&auto=format',
    pieces: 94,
  },
  {
    name: 'Tunde Fashola',
    title: 'Senior Artisan',
    years: '18 years',
    initials: 'TF',
    specialty: 'Goatskin, natural dyes, bark tanning',
    quote: 'Nigerian leather has a character the world has not fully discovered yet.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=85&auto=format',
    pieces: 176,
  },
]

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Selection',
    duration: 'Days 1–14',
    desc: 'The material is chosen. For bespoke commissions, our master artisan personally selects the skin, sometimes examining dozens before making a choice. For standard pieces, skins are pre-approved by the founder.',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80&auto=format',
  },
  {
    number: '02',
    title: 'Preparation',
    duration: 'Days 15–60',
    desc: 'The selected leather undergoes conditioning, dyeing, and sometimes aging — a process that may take weeks before a single cut is made. This patience is what separates Nelson from the rest.',
    image: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800&q=80&auto=format',
  },
  {
    number: '03',
    title: 'Construction',
    duration: 'Days 61–200',
    desc: 'Pattern cutting, lasting, welting, stitching. Each phase is done by hand by a single artisan who owns the pair from beginning to end. No assembly line. No shared responsibility.',
    image: 'https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=800&q=80&auto=format',
  },
  {
    number: '04',
    title: 'Finishing',
    duration: 'Days 201–280',
    desc: 'Burnishing, edge finishing, polishing, hardware fitting. The shoe begins to reveal itself. Final details — the artisan signature on the insole, the edition number on the sole — are applied by hand.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80&auto=format',
  },
  {
    number: '05',
    title: 'Review',
    duration: 'Days 281–310',
    desc: 'Every pair is inspected by the founder before leaving the atelier. If anything falls short of the standard, it is corrected — however long that takes. This is non-negotiable.',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80&auto=format',
  },
  {
    number: '06',
    title: 'Delivery',
    duration: 'Days 311–340',
    desc: 'The pair is packaged in handmade cedar boxes with the care kit, the authenticity certificate, and a handwritten note from the artisan. White-glove courier delivers directly to the client.',
    image: 'https://images.unsplash.com/photo-1597248374161-426f0d6d2fc9?w=800&q=80&auto=format',
  },
]

export default function Atelier() {
  return (
    <div className="min-h-screen bg-obsidian-900 pt-16">

      {/* Hero */}
      <section className="relative h-[90vh] min-h-[600px] flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1597248374161-426f0d6d2fc9?w=1800&q=85&auto=format"
            alt="Nelson atelier"
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.18) saturate(0.5)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian-900/60 via-transparent to-obsidian-900" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono mb-6"
          >
            The Atelier · Lagos, Nigeria
          </motion.p>
          <div className="overflow-hidden mb-6">
            <motion.h1
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-6xl lg:text-9xl font-light text-cream-100 leading-none"
            >
              Where it
              <br />
              begins.
            </motion.h1>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="text-sm lg:text-base font-sans font-light text-obsidian-300 max-w-lg mx-auto leading-relaxed"
          >
            Our Lagos studio has operated in the same building since 1998.
            Within these walls, every Nelson pair has ever been made.
            Nothing has changed. Nothing will.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-obsidian-500"
        >
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}>
            <RiArrowDownLine size={14} />
          </motion.div>
        </motion.div>
      </section>

      {/* Founding story */}
      <section className="py-24 lg:py-36">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
            <div>
              <ScrollReveal>
                <p className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono mb-6">Est. 1998</p>
              </ScrollReveal>
              <TextReveal tag="h2" className="font-display text-4xl lg:text-6xl font-light text-cream-100 leading-tight mb-8">
                A conviction, not a business.
              </TextReveal>
              <ScrollReveal delay={0.2}>
                <p className="text-sm lg:text-base font-sans font-light text-obsidian-300 leading-relaxed mb-6">
                  Nelson Adichie opened the atelier in 1998 with one table, six tools,
                  and a refusal to accept that Nigerian craftsmanship was inferior to anything
                  the world had to offer. He had trained in Northampton and Florence. He knew
                  what excellent was. He also knew his hands were capable of it.
                </p>
                <p className="text-sm font-sans font-light text-obsidian-300 leading-relaxed">
                  Twenty-seven years later, that table is still in the studio. Every new
                  artisan who joins Nelson Shoes spends their first week working at it.
                  It is not sentimentality. It is a reminder of where standards begin.
                </p>
              </ScrollReveal>
            </div>
            <ScrollReveal delay={0.15} y={40}>
              <div className="relative">
                <div className="aspect-[4/5] overflow-hidden bg-obsidian-800">
                  <img
                    src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=900&q=85&auto=format"
                    alt="The original Nelson atelier"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-[1.5s]"
                  />
                </div>
                <div className="absolute -bottom-4 -left-4 bg-obsidian-900 border border-gold-subtle p-4">
                  <p className="text-[9px] tracking-widest uppercase text-gold-600 font-mono">
                    The original table. Still in use.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 lg:py-36 bg-obsidian-800">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16">
          <div className="mb-16">
            <ScrollReveal>
              <p className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono mb-4">The Process</p>
            </ScrollReveal>
            <TextReveal tag="h2" className="font-display text-4xl lg:text-6xl font-light text-cream-100 leading-tight">
              340 hours.<br />Every time.
            </TextReveal>
          </div>

          <div className="space-y-0">
            {PROCESS_STEPS.map((step, i) => (
              <ScrollReveal key={step.number} delay={0.05} y={16}>
                <div className={`grid lg:grid-cols-2 gap-0 border-t border-obsidian-700 group ${i === PROCESS_STEPS.length - 1 ? 'border-b' : ''}`}>
                  {/* Text side */}
                  <div className={`py-10 pr-0 lg:pr-16 ${i % 2 !== 0 ? 'lg:order-2 lg:pl-16 lg:pr-0' : ''}`}>
                    <div className="flex items-start gap-6">
                      <span className="font-display text-5xl font-light text-gold-800/40 leading-none flex-shrink-0 mt-1">
                        {step.number}
                      </span>
                      <div>
                        <p className="text-[9px] tracking-widest uppercase text-gold-600 font-mono mb-2">{step.duration}</p>
                        <h3 className="font-display text-2xl font-light text-cream-100 mb-4">{step.title}</h3>
                        <p className="text-sm font-sans font-light text-obsidian-300 leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  </div>
                  {/* Image side */}
                  <div className={`relative overflow-hidden ${i % 2 !== 0 ? 'lg:order-1' : ''}`}>
                    <div className="aspect-[16/9] lg:aspect-auto lg:absolute lg:inset-0 overflow-hidden bg-obsidian-700">
                      <img
                        src={step.image}
                        alt={step.title}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1.2s] ease-luxury opacity-60 group-hover:opacity-100"
                      />
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Artisan profiles */}
      <section className="py-24 lg:py-36">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16">
          <div className="mb-16">
            <ScrollReveal>
              <p className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono mb-4">The Hands</p>
            </ScrollReveal>
            <TextReveal tag="h2" className="font-display text-4xl lg:text-6xl font-light text-cream-100 leading-tight">
              The people<br />behind the pairs.
            </TextReveal>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {ARTISANS.map((artisan, i) => (
              <ScrollReveal key={artisan.name} delay={i * 0.1} y={24}>
                <div className="group">
                  {/* Portrait */}
                  <div className="relative aspect-[3/4] overflow-hidden mb-5 bg-obsidian-800">
                    <img
                      src={artisan.image}
                      alt={artisan.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1.2s]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900/70 via-transparent to-transparent" />
                    <div className="absolute inset-0 border border-transparent group-hover:border-gold-700/40 transition-colors duration-700" />
                    {/* Piece count */}
                    <div className="absolute bottom-4 right-4 bg-obsidian-900/80 px-3 py-2 border border-gold-subtle">
                      <p className="text-[8px] tracking-widest uppercase text-gold-600 font-mono">{artisan.pieces} pairs</p>
                    </div>
                  </div>
                  {/* Info */}
                  <p className="text-[9px] tracking-widest uppercase text-gold-600 font-mono mb-1">{artisan.title} · {artisan.years}</p>
                  <h3 className="font-display text-xl font-light text-cream-200 mb-2">{artisan.name}</h3>
                  <p className="text-[10px] text-obsidian-400 font-sans mb-4">{artisan.specialty}</p>
                  <p className="text-sm font-display font-light italic text-obsidian-300 leading-relaxed border-l border-gold-800 pl-3">
                    "{artisan.quote}"
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Studio stats */}
      <section className="py-20 border-t border-b border-obsidian-700 bg-obsidian-800/50">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: '27', label: 'Years operating' },
              { value: '810+', label: 'Pairs ever made' },
              { value: '12', label: 'Artisan hands' },
              { value: '0', label: 'Assembly line steps' },
            ].map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.08} y={16}>
                <div>
                  <p className="font-display text-5xl lg:text-6xl font-light text-gold-500 mb-2">{stat.value}</p>
                  <p className="text-[10px] tracking-widest uppercase text-obsidian-400 font-mono">{stat.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16 text-center">
          <ScrollReveal>
            <p className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono mb-6">Visit us</p>
          </ScrollReveal>
          <TextReveal tag="h2" className="font-display text-4xl lg:text-6xl font-light text-cream-100 mb-8 leading-tight">
            The atelier receives<br />clients by appointment.
          </TextReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-sm font-sans text-obsidian-300 max-w-md mx-auto leading-relaxed mb-10">
              Bespoke clients are invited to visit the Lagos studio during the creation of their pair.
              To arrange a private appointment, reach your account manager or begin a commission.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/bespoke"
                className="group inline-flex items-center gap-3 bg-gold-500 hover:bg-gold-400 text-obsidian-900 px-10 py-4 text-[11px] tracking-widest uppercase font-sans font-medium transition-all duration-500"
              >
                Begin a Commission
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </Link>
              <Link
                to="/editorial"
                className="text-[11px] tracking-widest uppercase text-cream-300 hover:text-gold-400 transition-colors duration-300 font-sans border-b border-obsidian-600 pb-1 hover:border-gold-500"
              >
                Read the Editorial
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}