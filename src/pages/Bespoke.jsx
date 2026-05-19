import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiArrowRightLine, RiArrowLeftLine, RiCheckLine, RiWhatsappLine } from 'react-icons/ri'
import ScrollReveal from '../components/animations/ScrollReveal'
import TextReveal from '../components/animations/TextReveal'

const OCCASIONS = ['Wedding', 'State occasion', 'Corporate', 'Cultural ceremony', 'Personal milestone', 'Gift', 'Other']
const MATERIALS = [
  { id: 'crocodile', label: 'Nile Crocodile', desc: 'Rarest — obsidian or cognac' },
  { id: 'ostrich', label: 'Argentine Ostrich', desc: 'Textured — no two alike' },
  { id: 'calfskin', label: 'Moroccan Calfskin', desc: 'Classic — aged 60 days' },
  { id: 'shagreen', label: 'Stingray Shagreen', desc: 'Ultra-rare — platinum inlay option' },
  { id: 'goatskin', label: 'Saharan Goatskin', desc: 'Supple — bark-tanned process' },
  { id: 'discuss', label: 'Let us propose', desc: 'We will suggest based on your brief' },
]
const TIMELINES = [
  { id: '3mo', label: '3 months', note: 'Rush — limited availability' },
  { id: '4mo', label: '4 months', note: 'Standard creation window' },
  { id: '6mo', label: '6 months', note: 'Unhurried — recommended for bespoke' },
  { id: 'open', label: 'Open timeline', note: 'Perfection over speed' },
]
const BUDGETS = [
  { id: '100', label: '₦100M – ₦150M' },
  { id: '150', label: '₦150M – ₦200M' },
  { id: '200', label: '₦200M+' },
  { id: 'discuss', label: 'Prefer not to say' },
]

const STEPS = [
  { id: 1, label: 'The Occasion' },
  { id: 2, label: 'The Material' },
  { id: 3, label: 'The Timeline' },
  { id: 4, label: 'Your Vision' },
  { id: 5, label: 'Your Details' },
]

function StepOccasion({ data, setData }) {
  return (
    <div>
      <p className="text-sm font-sans text-obsidian-300 leading-relaxed mb-8 max-w-lg">
        Every creation begins with context. What is this pair being made for?
      </p>
      <div className="flex flex-wrap gap-3">
        {OCCASIONS.map((occ) => (
          <button
            key={occ}
            onClick={() => setData({ ...data, occasion: occ })}
            className={`px-6 py-3 text-[11px] tracking-widest uppercase font-mono transition-all duration-300 border ${
              data.occasion === occ
                ? 'border-gold-500 text-gold-400 bg-gold-500/10'
                : 'border-obsidian-600 text-obsidian-300 hover:border-gold-700 hover:text-cream-300'
            }`}
          >
            {occ}
          </button>
        ))}
      </div>
    </div>
  )
}

function StepMaterial({ data, setData }) {
  return (
    <div>
      <p className="text-sm font-sans text-obsidian-300 leading-relaxed mb-8 max-w-lg">
        Our artisans work with a curated selection of the world's most exceptional leathers.
      </p>
      <div className="grid sm:grid-cols-2 gap-3">
        {MATERIALS.map((mat) => (
          <button
            key={mat.id}
            onClick={() => setData({ ...data, material: mat.id })}
            className={`text-left px-5 py-4 border transition-all duration-300 ${
              data.material === mat.id
                ? 'border-gold-500 bg-gold-500/10'
                : 'border-obsidian-600 hover:border-obsidian-500'
            }`}
          >
            <p className={`text-[11px] tracking-widest uppercase font-mono mb-1 transition-colors ${
              data.material === mat.id ? 'text-gold-400' : 'text-cream-200'
            }`}>
              {mat.label}
            </p>
            <p className="text-[10px] text-obsidian-400 font-sans">{mat.desc}</p>
          </button>
        ))}
      </div>
    </div>
  )
}

function StepTimeline({ data, setData }) {
  return (
    <div>
      <p className="text-sm font-sans text-obsidian-300 leading-relaxed mb-8 max-w-lg">
        A Nelson shoe cannot be rushed. That said, we will work with your requirements.
      </p>
      <div className="flex flex-col gap-3">
        {TIMELINES.map((t) => (
          <button
            key={t.id}
            onClick={() => setData({ ...data, timeline: t.id })}
            className={`text-left px-5 py-4 border transition-all duration-300 flex items-center justify-between ${
              data.timeline === t.id
                ? 'border-gold-500 bg-gold-500/10'
                : 'border-obsidian-600 hover:border-obsidian-500'
            }`}
          >
            <p className={`text-[11px] tracking-widest uppercase font-mono transition-colors ${
              data.timeline === t.id ? 'text-gold-400' : 'text-cream-200'
            }`}>
              {t.label}
            </p>
            <p className="text-[10px] text-obsidian-400 font-sans">{t.note}</p>
          </button>
        ))}
      </div>
    </div>
  )
}

function StepVision({ data, setData }) {
  return (
    <div>
      <p className="text-sm font-sans text-obsidian-300 leading-relaxed mb-6 max-w-lg">
        Tell us in your own words what you want this pair to say. There are no wrong answers.
      </p>
      <textarea
        value={data.vision || ''}
        onChange={(e) => setData({ ...data, vision: e.target.value })}
        placeholder="Describe the feeling, the occasion, the story you want this pair to carry..."
        rows={6}
        className="w-full bg-obsidian-800 border border-obsidian-600 focus:border-gold-500 text-cream-200 placeholder-obsidian-500 text-sm font-sans px-5 py-4 outline-none transition-colors duration-300 resize-none leading-relaxed"
      />
      <div className="mt-5">
        <p className="text-[10px] tracking-widest uppercase text-obsidian-400 font-mono mb-3">Budget</p>
        <div className="flex flex-wrap gap-3">
          {BUDGETS.map((b) => (
            <button
              key={b.id}
              onClick={() => setData({ ...data, budget: b.id })}
              className={`px-5 py-3 text-[11px] tracking-widest uppercase font-mono transition-all duration-300 border ${
                data.budget === b.id
                  ? 'border-gold-500 text-gold-400 bg-gold-500/10'
                  : 'border-obsidian-600 text-obsidian-300 hover:border-gold-700 hover:text-cream-300'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function StepDetails({ data, setData }) {
  const field = (key, placeholder, type = 'text') => (
    <div>
      <label className="block text-[10px] tracking-widest uppercase text-obsidian-400 font-mono mb-2">
        {placeholder}
      </label>
      <input
        type={type}
        value={data[key] || ''}
        onChange={(e) => setData({ ...data, [key]: e.target.value })}
        placeholder={placeholder}
        className="w-full bg-obsidian-800 border border-obsidian-600 focus:border-gold-500 text-cream-200 placeholder-obsidian-500 text-sm font-sans px-5 py-3.5 outline-none transition-colors duration-300"
      />
    </div>
  )

  return (
    <div>
      <p className="text-sm font-sans text-obsidian-300 leading-relaxed mb-8 max-w-lg">
        Your account manager will reach out within 24 hours to begin the conversation.
      </p>
      <div className="flex flex-col gap-5">
        <div className="grid sm:grid-cols-2 gap-5">
          {field('firstName', 'First name')}
          {field('lastName', 'Last name')}
        </div>
        {field('email', 'Email address', 'email')}
        {field('phone', 'Phone / WhatsApp number', 'tel')}
        <div>
          <label className="block text-[10px] tracking-widest uppercase text-obsidian-400 font-mono mb-2">
            Preferred contact method
          </label>
          <div className="flex gap-3">
            {['Email', 'WhatsApp', 'Phone call'].map((m) => (
              <button
                key={m}
                onClick={() => setData({ ...data, contactMethod: m })}
                className={`px-4 py-2.5 text-[10px] tracking-widest uppercase font-mono border transition-all duration-300 ${
                  data.contactMethod === m
                    ? 'border-gold-500 text-gold-400 bg-gold-500/10'
                    : 'border-obsidian-600 text-obsidian-300 hover:border-obsidian-500'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function Submitted() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="text-center py-12"
    >
      <div className="w-16 h-16 border border-gold-500 flex items-center justify-center mx-auto mb-8">
        <RiCheckLine size={28} className="text-gold-500" />
      </div>
      <p className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono mb-4">Commission received</p>
      <h2 className="font-display text-4xl font-light text-cream-100 mb-6">
        Your brief is with us.
      </h2>
      <p className="text-sm font-sans text-obsidian-300 leading-relaxed max-w-md mx-auto mb-10">
        An account manager will reach out within 24 hours to begin the private consultation.
        This is the beginning of something made only for you.
      </p>
      <a
        href="https://wa.me/2348000000000"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 border border-gold-subtle hover:border-gold-400 text-cream-300 hover:text-gold-400 px-8 py-4 text-[11px] tracking-widest uppercase font-sans transition-all duration-500"
      >
        <RiWhatsappLine size={16} />
        Message us directly
      </a>
    </motion.div>
  )
}

export default function Bespoke() {
  const [step, setStep] = useState(1)
  const [data, setData] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const canAdvance = () => {
    if (step === 1) return !!data.occasion
    if (step === 2) return !!data.material
    if (step === 3) return !!data.timeline
    if (step === 4) return (data.vision || '').length > 10
    if (step === 5) return data.firstName && data.email && data.phone
    return false
  }

  const handleSubmit = () => setSubmitted(true)

  const stepComponents = {
    1: <StepOccasion data={data} setData={setData} />,
    2: <StepMaterial data={data} setData={setData} />,
    3: <StepTimeline data={data} setData={setData} />,
    4: <StepVision data={data} setData={setData} />,
    5: <StepDetails data={data} setData={setData} />,
  }

  return (
    <div className="min-h-screen bg-obsidian-900 pt-16">
      {/* Header */}
      <div className="relative border-b border-obsidian-700 py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-8"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1597248374161-426f0d6d2fc9?w=1600&q=80&auto=format')`,
              filter: 'brightness(0.12)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian-900/60 to-obsidian-900" />
        </div>
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16 relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono mb-4"
          >
            The Bespoke Experience
          </motion.p>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-5xl lg:text-7xl font-light text-cream-100 leading-tight"
            >
              Commission a Piece
            </motion.h1>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-5 text-sm font-sans text-obsidian-300 max-w-lg leading-relaxed"
          >
            This is not a form. It is a private consultation — your brief delivered directly
            to the hands that will bring it to life.
          </motion.p>
        </div>
      </div>

      {/* Commission form */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-16 py-16 lg:py-24">
        {submitted ? (
          <Submitted />
        ) : (
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-20">
            {/* Left: step nav */}
            <div className="lg:col-span-1">
              <div className="lg:sticky lg:top-28">
                <p className="text-[10px] tracking-ultrawide uppercase text-obsidian-500 font-mono mb-6">
                  Your consultation
                </p>
                <div className="flex flex-row lg:flex-col gap-3 overflow-x-auto lg:overflow-visible scrollbar-none pb-2 lg:pb-0">
                  {STEPS.map((s) => (
                    <div
                      key={s.id}
                      className={`flex items-center gap-3 flex-shrink-0 transition-all duration-300 ${
                        step === s.id ? 'opacity-100' : step > s.id ? 'opacity-60' : 'opacity-30'
                      }`}
                    >
                      <div className={`w-7 h-7 flex items-center justify-center border flex-shrink-0 transition-all duration-300 ${
                        step > s.id
                          ? 'border-gold-500 bg-gold-500'
                          : step === s.id
                          ? 'border-gold-500'
                          : 'border-obsidian-600'
                      }`}>
                        {step > s.id
                          ? <RiCheckLine size={12} className="text-obsidian-900" />
                          : <span className="text-[9px] font-mono text-obsidian-300">{s.id}</span>
                        }
                      </div>
                      <span className={`text-[10px] tracking-widest uppercase font-mono whitespace-nowrap hidden lg:block transition-colors duration-300 ${
                        step === s.id ? 'text-gold-400' : 'text-obsidian-400'
                      }`}>
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Info block */}
                <div className="hidden lg:block mt-12 border-t border-obsidian-700 pt-8">
                  <p className="text-[9px] tracking-widest uppercase text-obsidian-500 font-mono mb-3">Starting from</p>
                  <p className="font-display text-3xl font-light text-gold-600">₦100,000,000</p>
                  <p className="text-xs text-obsidian-400 font-sans mt-2 leading-relaxed">
                    4–6 month creation timeline. Full consultation included.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: step content */}
            <div className="lg:col-span-2">
              {/* Step header */}
              <div className="mb-8">
                <p className="text-[10px] tracking-widest uppercase text-gold-600 font-mono mb-2">
                  Step {step} of {STEPS.length}
                </p>
                <div className="overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.h2
                      key={step}
                      initial={{ y: '110%' }}
                      animate={{ y: 0 }}
                      exit={{ y: '-110%' }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="font-display text-3xl lg:text-4xl font-light text-cream-100"
                    >
                      {STEPS[step - 1].label}
                    </motion.h2>
                  </AnimatePresence>
                </div>

                {/* Progress bar */}
                <div className="mt-4 h-px bg-obsidian-700 w-full">
                  <motion.div
                    className="h-full bg-gold-500"
                    animate={{ width: `${(step / STEPS.length) * 100}%` }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>

              {/* Step content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  {stepComponents[step]}
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-10 pt-8 border-t border-obsidian-700">
                <button
                  onClick={() => setStep((s) => s - 1)}
                  disabled={step === 1}
                  className={`flex items-center gap-2 text-[10px] tracking-widest uppercase font-mono transition-all duration-300 ${
                    step === 1 ? 'text-obsidian-600 cursor-not-allowed' : 'text-obsidian-300 hover:text-cream-200'
                  }`}
                >
                  <RiArrowLeftLine size={14} />
                  Back
                </button>

                {step < STEPS.length ? (
                  <button
                    onClick={() => canAdvance() && setStep((s) => s + 1)}
                    className={`group flex items-center gap-3 px-8 py-3.5 text-[11px] tracking-widest uppercase font-sans font-medium transition-all duration-500 ${
                      canAdvance()
                        ? 'bg-gold-500 hover:bg-gold-400 text-obsidian-900'
                        : 'bg-obsidian-700 text-obsidian-500 cursor-not-allowed'
                    }`}
                  >
                    Continue
                    <RiArrowRightLine size={14} className={canAdvance() ? 'group-hover:translate-x-1 transition-transform duration-300' : ''} />
                  </button>
                ) : (
                  <button
                    onClick={() => canAdvance() && handleSubmit()}
                    className={`group flex items-center gap-3 px-8 py-3.5 text-[11px] tracking-widest uppercase font-sans font-medium transition-all duration-500 ${
                      canAdvance()
                        ? 'bg-gold-500 hover:bg-gold-400 text-obsidian-900'
                        : 'bg-obsidian-700 text-obsidian-500 cursor-not-allowed'
                    }`}
                  >
                    Submit Brief
                    <RiArrowRightLine size={14} className={canAdvance() ? 'group-hover:translate-x-1 transition-transform duration-300' : ''} />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}