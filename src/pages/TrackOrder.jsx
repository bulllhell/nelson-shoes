import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  RiSearchLine,
  RiCheckLine,
  RiTimeLine,
  RiTruckLine,
  RiGiftLine,
  RiUserLine,
  RiScissorsLine,
  RiMagicLine,
  RiEyeLine,
  RiBox3Line,
} from 'react-icons/ri'

const TRACKING_STAGES = [
  { id: 1, key: 'received',   label: 'Order Received',      icon: RiCheckLine,    desc: 'Payment confirmed. Your brief is with us.' },
  { id: 2, key: 'materials',  label: 'Materials Sourced',   icon: RiSearchLine,   desc: 'Leather and hardware selected and approved.' },
  { id: 3, key: 'begins',     label: 'Creation Begins',     icon: RiUserLine,     desc: 'Your artisan has been assigned and work has started.' },
  { id: 4, key: 'shaping',    label: 'Taking Shape',        icon: RiScissorsLine, desc: 'Cutting, lasting, and structural shaping phase.' },
  { id: 5, key: 'final',      label: 'Final Craft',         icon: RiMagicLine,    desc: 'Stitching, burnishing, and finishing by hand.' },
  { id: 6, key: 'qc',         label: 'Quality Review',      icon: RiEyeLine,      desc: 'Inspected and approved by the master artisan.' },
  { id: 7, key: 'packaged',   label: 'Packaged',            icon: RiBox3Line,     desc: 'Presented in signature Nelson packaging.' },
  { id: 8, key: 'transit',    label: 'In Transit',          icon: RiTruckLine,    desc: 'Dispatched with white-glove courier service.' },
  { id: 9, key: 'delivery',   label: 'Out for Delivery',    icon: RiGiftLine,     desc: 'Your pair is on its final journey to you.' },
  { id: 10, key: 'delivered', label: 'Delivered',           icon: RiCheckLine,    desc: 'Your Nelson shoes have arrived. Welcome to the house.' },
]

// Demo orders — in production this comes from the backend
const DEMO_ORDERS = {
  'NS-AU8472': {
    code: 'NS-AU8472',
    product: 'The Oracle',
    collection: 'Gold Leaf Series',
    currentStage: 5,
    artisan: 'Chisom Adeyemi',
    artisanTitle: 'Senior Artisan · 15 years',
    ordered: '12 April 2025',
    estimatedDelivery: 'Late August 2025',
    image: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600&q=85&auto=format',
    updates: [
      { stage: 1, date: '12 Apr 2025', note: 'Order and payment received. Brief confirmed.' },
      { stage: 2, date: '18 Apr 2025', note: 'Moroccan calfskin selected and approved by senior artisan.' },
      { stage: 3, date: '28 Apr 2025', note: 'Chisom has started work on your pair.' },
      { stage: 4, date: '14 May 2025', note: 'Lasting complete. Structural shape confirmed.' },
      { stage: 5, date: '02 Jun 2025', note: 'Stitching in progress. Gold hardware being fitted.' },
    ],
  },
  'NS-BX3310': {
    code: 'NS-BX3310',
    product: 'The Sovereign',
    collection: 'Obsidian Series',
    currentStage: 8,
    artisan: 'Emmanuel Okafor',
    artisanTitle: 'Master Cordwainer · 22 years',
    ordered: '03 February 2025',
    estimatedDelivery: '20 June 2025',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=85&auto=format',
    updates: [
      { stage: 1, date: '03 Feb 2025', note: 'Order received.' },
      { stage: 2, date: '09 Feb 2025', note: 'Nile crocodile skin selected.' },
      { stage: 3, date: '17 Feb 2025', note: 'Emmanuel has commenced creation.' },
      { stage: 4, date: '06 Mar 2025', note: 'Lasting and shaping complete.' },
      { stage: 5, date: '28 Mar 2025', note: 'Final stitching and obsidian finish applied.' },
      { stage: 6, date: '10 Apr 2025', note: 'Quality review passed by master artisan.' },
      { stage: 7, date: '18 Apr 2025', note: 'Packaged in signature Nelson cedar box.' },
      { stage: 8, date: '22 Apr 2025', note: 'Dispatched via white-glove courier. ETA 20 June.' },
    ],
  },
}

function TrackingTimeline({ order }) {
  const { currentStage, updates } = order

  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-4 top-0 bottom-0 w-px bg-obsidian-700" />

      <div className="space-y-0">
        {TRACKING_STAGES.map((stage, i) => {
          const done = currentStage > stage.id
          const active = currentStage === stage.id
          const pending = currentStage < stage.id
          const update = updates.find((u) => u.stage === stage.id)
          const Icon = stage.icon

          return (
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className={`relative flex gap-5 pb-6 ${pending ? 'opacity-30' : ''}`}
            >
              {/* Node */}
              <div className={`relative z-10 w-8 h-8 flex-shrink-0 border flex items-center justify-center transition-all duration-500 ${
                done
                  ? 'border-gold-500 bg-gold-500'
                  : active
                  ? 'border-gold-500 bg-obsidian-900'
                  : 'border-obsidian-600 bg-obsidian-900'
              }`}>
                {done
                  ? <RiCheckLine size={14} className="text-obsidian-900" />
                  : <Icon size={13} className={active ? 'text-gold-500' : 'text-obsidian-500'} />
                }
              </div>

              {/* Content */}
              <div className="flex-1 pt-1 pb-2">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <p className={`text-[11px] tracking-widest uppercase font-mono mb-1 ${
                      done ? 'text-gold-500' : active ? 'text-gold-400' : 'text-obsidian-500'
                    }`}>
                      {stage.label}
                    </p>
                    {(done || active) && (
                      <p className="text-xs font-sans text-obsidian-300 leading-relaxed">
                        {update?.note || stage.desc}
                      </p>
                    )}
                    {pending && (
                      <p className="text-xs font-sans text-obsidian-600 leading-relaxed">{stage.desc}</p>
                    )}
                  </div>
                  {update?.date && (
                    <span className="text-[9px] tracking-widest text-obsidian-500 font-mono flex-shrink-0">
                      {update.date}
                    </span>
                  )}
                </div>

                {/* Active pulse */}
                {active && (
                  <div className="mt-2 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse" />
                    <span className="text-[9px] tracking-widest uppercase text-gold-600 font-mono">In progress</span>
                  </div>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

function OrderCard({ order }) {
  const stageLabel = TRACKING_STAGES.find((s) => s.id === order.currentStage)?.label

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="grid lg:grid-cols-5 gap-8 lg:gap-12"
    >
      {/* Left: product + summary */}
      <div className="lg:col-span-2">
        <div className="relative aspect-[4/5] overflow-hidden mb-6 bg-obsidian-800">
          <img
            src={order.image}
            alt={order.product}
            className="w-full h-full object-cover grayscale-[30%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900/80 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <p className="text-[9px] tracking-widest uppercase text-gold-600 font-mono mb-1">{order.collection}</p>
            <p className="font-display text-xl font-light text-cream-100">{order.product}</p>
          </div>
        </div>

        {/* Order meta */}
        <div className="space-y-3">
          {[
            { label: 'Tracking code', value: order.code },
            { label: 'Order date', value: order.ordered },
            { label: 'Est. delivery', value: order.estimatedDelivery },
            { label: 'Current status', value: stageLabel },
          ].map((row) => (
            <div key={row.label} className="flex justify-between items-center border-b border-obsidian-800 pb-3">
              <span className="text-[9px] tracking-widest uppercase text-obsidian-500 font-mono">{row.label}</span>
              <span className={`text-xs font-sans ${row.label === 'Current status' ? 'text-gold-500' : 'text-cream-200'}`}>
                {row.value}
              </span>
            </div>
          ))}
        </div>

        {/* Artisan */}
        <div className="mt-6 flex items-center gap-4 border border-gold-subtle p-4">
          <div className="w-10 h-10 bg-obsidian-700 border border-gold-subtle flex items-center justify-center flex-shrink-0">
            <span className="font-display text-sm text-gold-600">
              {order.artisan.split(' ').map((n) => n[0]).join('')}
            </span>
          </div>
          <div>
            <p className="text-xs text-cream-200 font-sans">{order.artisan}</p>
            <p className="text-[9px] tracking-wider text-gold-700 font-mono">{order.artisanTitle}</p>
          </div>
        </div>
      </div>

      {/* Right: timeline */}
      <div className="lg:col-span-3">
        <p className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono mb-8">
          Creation journey
        </p>
        <TrackingTimeline order={order} />
      </div>
    </motion.div>
  )
}

export default function TrackOrder() {
  const [code, setCode] = useState('')
  const [order, setOrder] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleTrack = () => {
    setError('')
    setOrder(null)
    const trimmed = code.trim().toUpperCase()
    if (!trimmed) return

    setLoading(true)
    setTimeout(() => {
      const found = DEMO_ORDERS[trimmed]
      if (found) {
        setOrder(found)
      } else {
        setError('No order found with that code. Please check and try again.')
      }
      setLoading(false)
    }, 900)
  }

  return (
    <div className="min-h-screen bg-obsidian-900 pt-16">
      {/* Header */}
      <div className="border-b border-obsidian-700 py-16 lg:py-24">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono mb-4"
          >
            Order Tracking
          </motion.p>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-5xl lg:text-7xl font-light text-cream-100 leading-tight"
            >
              Follow your creation.
            </motion.h1>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-5 text-sm font-sans text-obsidian-300 max-w-lg leading-relaxed"
          >
            Every Nelson pair has a unique tracking code issued at the moment of purchase.
            Enter yours below to follow your shoes through each stage of creation.
          </motion.p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 lg:px-16 py-16">
        {/* Search input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-2xl mb-16"
        >
          <label className="block text-[10px] tracking-widest uppercase text-obsidian-400 font-mono mb-3">
            Your tracking code
          </label>
          <div className="flex gap-0">
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleTrack()}
              placeholder="NS-XXXXXX"
              className="flex-1 bg-obsidian-800 border border-obsidian-600 focus:border-gold-500 text-cream-200 placeholder-obsidian-600 text-sm font-mono px-5 py-4 outline-none transition-colors duration-300 tracking-widest"
            />
            <button
              onClick={handleTrack}
              disabled={loading}
              className="bg-gold-500 hover:bg-gold-400 disabled:bg-obsidian-700 text-obsidian-900 disabled:text-obsidian-500 px-8 py-4 text-[11px] tracking-widest uppercase font-sans font-medium transition-all duration-300 flex items-center gap-2 flex-shrink-0"
            >
              {loading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                  className="w-4 h-4 border border-obsidian-500 border-t-obsidian-300 rounded-full"
                />
              ) : (
                <>
                  <RiSearchLine size={14} />
                  Track
                </>
              )}
            </button>
          </div>

          {/* Demo hint */}
          <p className="mt-3 text-[10px] text-obsidian-500 font-mono">
            Demo codes: <button onClick={() => setCode('NS-AU8472')} className="text-gold-700 hover:text-gold-500 transition-colors underline">NS-AU8472</button>
            {' · '}
            <button onClick={() => setCode('NS-BX3310')} className="text-gold-700 hover:text-gold-500 transition-colors underline">NS-BX3310</button>
          </p>

          {/* Error */}
          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 text-sm text-red-400/80 font-sans"
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Order result */}
        <AnimatePresence>
          {order && <OrderCard key={order.code} order={order} />}
        </AnimatePresence>

        {/* Empty state hint */}
        {!order && !error && (
          <div className="border-t border-obsidian-800 pt-12">
            <p className="text-[10px] tracking-widest uppercase text-obsidian-600 font-mono mb-4">
              Your tracking code can be found in
            </p>
            <div className="flex flex-wrap gap-4">
              {['Your order confirmation email', 'Your client portal', 'Your WhatsApp receipt'].map((s) => (
                <div key={s} className="border border-obsidian-700 px-5 py-3">
                  <p className="text-xs text-obsidian-400 font-sans">{s}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}