import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiShieldCheckLine,
  RiTruckLine,
  RiLockLine,
  RiCheckLine,
  RiWhatsappLine,
} from 'react-icons/ri'

// Demo cart item
const CART_ITEMS = [
  {
    id: 1,
    name: 'The Oracle',
    collection: 'Gold Leaf Series',
    material: 'Aged Moroccan calfskin',
    price: 100000000,
    priceDisplay: '₦100,000,000',
    edition: '8 pairs only',
    size: '43 EU',
    image: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400&q=80&auto=format',
  },
]

const STEPS = [
  { id: 1, label: 'Your Details' },
  { id: 2, label: 'Delivery' },
  { id: 3, label: 'Payment' },
]

const NIGERIAN_STATES = [
  'Abuja (FCT)', 'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi',
  'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi',
  'Edo', 'Ekiti', 'Enugu', 'Gombe', 'Imo', 'Jigawa', 'Kaduna',
  'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa',
  'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers',
  'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
]

const DELIVERY_OPTIONS = [
  {
    id: 'whiteglove',
    label: 'White-Glove Delivery',
    desc: 'Personal hand-delivery by a Nelson representative. Includes unboxing ceremony and care demonstration.',
    duration: '3–5 business days',
    price: 'Complimentary',
    recommended: true,
  },
  {
    id: 'secure',
    label: 'Secure Courier',
    desc: 'Fully insured, signature-required delivery via our premium courier partner.',
    duration: '5–7 business days',
    price: 'Complimentary',
    recommended: false,
  },
  {
    id: 'collection',
    label: 'Atelier Collection',
    desc: 'Collect your pair personally from our Lagos studio. Includes a private tour with your artisan.',
    duration: 'By appointment',
    price: 'Complimentary',
    recommended: false,
  },
]

function FieldGroup({ label, children }) {
  return (
    <div>
      <label className="block text-[10px] tracking-widest uppercase text-obsidian-400 font-mono mb-2">
        {label}
      </label>
      {children}
    </div>
  )
}

function Input({ value, onChange, placeholder, type = 'text', className = '' }) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full bg-obsidian-800 border border-obsidian-600 focus:border-gold-500 text-cream-200 placeholder-obsidian-600 text-sm font-sans px-5 py-3.5 outline-none transition-colors duration-300 ${className}`}
    />
  )
}

function StepDetails({ data, setData }) {
  return (
    <div className="flex flex-col gap-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <FieldGroup label="First name">
          <Input value={data.firstName || ''} onChange={(e) => setData({ ...data, firstName: e.target.value })} placeholder="Emeka" />
        </FieldGroup>
        <FieldGroup label="Last name">
          <Input value={data.lastName || ''} onChange={(e) => setData({ ...data, lastName: e.target.value })} placeholder="Okonkwo" />
        </FieldGroup>
      </div>
      <FieldGroup label="Email address">
        <Input value={data.email || ''} onChange={(e) => setData({ ...data, email: e.target.value })} placeholder="emeka@example.com" type="email" />
      </FieldGroup>
      <FieldGroup label="Phone / WhatsApp">
        <Input value={data.phone || ''} onChange={(e) => setData({ ...data, phone: e.target.value })} placeholder="+234 800 000 0000" type="tel" />
      </FieldGroup>
      <FieldGroup label="Shoe size (EU)">
        <div className="flex flex-wrap gap-2 mt-1">
          {['39', '40', '41', '42', '43', '44', '45', '46', '47'].map((size) => (
            <button
              key={size}
              onClick={() => setData({ ...data, size })}
              className={`w-12 h-12 border text-sm font-mono transition-all duration-300 ${
                data.size === size
                  ? 'border-gold-500 text-gold-400 bg-gold-500/10'
                  : 'border-obsidian-600 text-obsidian-300 hover:border-obsidian-500 hover:text-cream-200'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </FieldGroup>
    </div>
  )
}

function StepDelivery({ data, setData }) {
  return (
    <div className="flex flex-col gap-5">
      {/* Delivery method */}
      <div className="flex flex-col gap-3 mb-2">
        {DELIVERY_OPTIONS.map((option) => (
          <button
            key={option.id}
            onClick={() => setData({ ...data, delivery: option.id })}
            className={`text-left p-5 border transition-all duration-300 relative ${
              data.delivery === option.id
                ? 'border-gold-500 bg-gold-500/5'
                : 'border-obsidian-600 hover:border-obsidian-500'
            }`}
          >
            {option.recommended && (
              <span className="absolute top-3 right-3 text-[8px] tracking-widest uppercase text-obsidian-900 bg-gold-500 px-2 py-1 font-mono">
                Recommended
              </span>
            )}
            <div className="flex items-start justify-between gap-4 pr-20">
              <div>
                <p className={`text-[11px] tracking-widest uppercase font-mono mb-1.5 transition-colors ${
                  data.delivery === option.id ? 'text-gold-400' : 'text-cream-200'
                }`}>
                  {option.label}
                </p>
                <p className="text-xs text-obsidian-400 font-sans leading-relaxed">{option.desc}</p>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-obsidian-700">
              <span className="text-[10px] text-obsidian-400 font-mono">{option.duration}</span>
              <span className="text-[10px] text-gold-600 font-mono">{option.price}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Address */}
      <div className="border-t border-obsidian-700 pt-5">
        <p className="text-[10px] tracking-widest uppercase text-obsidian-400 font-mono mb-4">Delivery address</p>
        <div className="flex flex-col gap-4">
          <FieldGroup label="Street address">
            <Input value={data.address || ''} onChange={(e) => setData({ ...data, address: e.target.value })} placeholder="12 Bourdillon Road" />
          </FieldGroup>
          <div className="grid sm:grid-cols-2 gap-4">
            <FieldGroup label="City">
              <Input value={data.city || ''} onChange={(e) => setData({ ...data, city: e.target.value })} placeholder="Lagos" />
            </FieldGroup>
            <FieldGroup label="State">
              <select
                value={data.state || ''}
                onChange={(e) => setData({ ...data, state: e.target.value })}
                className="w-full bg-obsidian-800 border border-obsidian-600 focus:border-gold-500 text-cream-200 text-sm font-sans px-5 py-3.5 outline-none transition-colors duration-300 appearance-none"
              >
                <option value="" className="bg-obsidian-800">Select state</option>
                {NIGERIAN_STATES.map((s) => (
                  <option key={s} value={s} className="bg-obsidian-800">{s}</option>
                ))}
              </select>
            </FieldGroup>
          </div>
          <FieldGroup label="Special delivery instructions (optional)">
            <textarea
              value={data.instructions || ''}
              onChange={(e) => setData({ ...data, instructions: e.target.value })}
              placeholder="Gate code, preferred time, contact at location..."
              rows={3}
              className="w-full bg-obsidian-800 border border-obsidian-600 focus:border-gold-500 text-cream-200 placeholder-obsidian-600 text-sm font-sans px-5 py-3.5 outline-none transition-colors duration-300 resize-none leading-relaxed"
            />
          </FieldGroup>
        </div>
      </div>
    </div>
  )
}

function StepPayment({ data, setData }) {
  const [method, setMethod] = useState(data.paymentMethod || 'flutterwave')

  const update = (m) => {
    setMethod(m)
    setData({ ...data, paymentMethod: m })
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Payment method select */}
      <div>
        <p className="text-[10px] tracking-widest uppercase text-obsidian-400 font-mono mb-4">Payment method</p>
        <div className="flex flex-col gap-3">
          {[
            { id: 'flutterwave', label: 'Flutterwave', desc: 'Cards, bank transfer, USSD, mobile money' },
            { id: 'transfer', label: 'Direct Bank Transfer', desc: 'Account details provided after order confirmation' },
            { id: 'stripe', label: 'Stripe', desc: 'International cards — Visa, Mastercard, Amex' },
          ].map((opt) => (
            <button
              key={opt.id}
              onClick={() => update(opt.id)}
              className={`text-left p-4 border transition-all duration-300 flex items-center gap-4 ${
                method === opt.id
                  ? 'border-gold-500 bg-gold-500/5'
                  : 'border-obsidian-600 hover:border-obsidian-500'
              }`}
            >
              <div className={`w-4 h-4 border rounded-full flex-shrink-0 flex items-center justify-center transition-all ${
                method === opt.id ? 'border-gold-500' : 'border-obsidian-500'
              }`}>
                {method === opt.id && <div className="w-2 h-2 rounded-full bg-gold-500" />}
              </div>
              <div>
                <p className={`text-[11px] tracking-widest uppercase font-mono transition-colors ${
                  method === opt.id ? 'text-gold-400' : 'text-cream-200'
                }`}>
                  {opt.label}
                </p>
                <p className="text-[10px] text-obsidian-400 font-sans">{opt.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Security note */}
      <div className="flex items-start gap-3 p-4 border border-obsidian-700 bg-obsidian-800/50">
        <RiLockLine size={14} className="text-gold-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-[10px] tracking-widest uppercase text-gold-600 font-mono mb-1">Secure transaction</p>
          <p className="text-xs text-obsidian-400 font-sans leading-relaxed">
            All payment processing is handled by our certified payment partners.
            Nelson Shoes never stores card information. Transactions are encrypted end-to-end.
          </p>
        </div>
      </div>

      {/* WhatsApp option */}
      <div className="border-t border-obsidian-700 pt-5">
        <p className="text-[10px] tracking-widest uppercase text-obsidian-500 font-mono mb-3">
          Prefer to pay via a conversation?
        </p>
        <a
          href="https://wa.me/2348000000000"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[10px] tracking-widest uppercase text-gold-600 hover:text-gold-400 transition-colors font-mono"
        >
          <RiWhatsappLine size={13} />
          Complete via WhatsApp
        </a>
      </div>
    </div>
  )
}

function OrderSummary({ items }) {
  const subtotal = items.reduce((sum, i) => sum + i.price, 0)

  return (
    <div className="border border-obsidian-700 p-6 sticky top-28">
      <p className="text-[10px] tracking-widest uppercase text-gold-600 font-mono mb-6">Order summary</p>

      {/* Items */}
      <div className="flex flex-col gap-5 mb-6">
        {items.map((item) => (
          <div key={item.id} className="flex gap-4">
            <div className="w-16 h-20 flex-shrink-0 overflow-hidden bg-obsidian-700">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[9px] tracking-widest uppercase text-gold-700 font-mono mb-1">{item.collection}</p>
              <p className="font-display text-base font-light text-cream-200 mb-1">{item.name}</p>
              <p className="text-[10px] text-obsidian-400 font-sans">Size {item.size} EU · {item.edition}</p>
              <p className="font-display text-sm text-gold-500 mt-2">{item.priceDisplay}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="border-t border-obsidian-700 pt-5 space-y-3">
        {[
          { label: 'Subtotal', value: `₦${subtotal.toLocaleString('en-NG')}` },
          { label: 'Delivery', value: 'Complimentary' },
          { label: 'Insurance', value: 'Included' },
        ].map((row) => (
          <div key={row.label} className="flex justify-between items-center">
            <span className="text-[10px] tracking-widest uppercase text-obsidian-500 font-mono">{row.label}</span>
            <span className="text-xs text-cream-300 font-sans">{row.value}</span>
          </div>
        ))}
        <div className="border-t border-obsidian-700 pt-3 flex justify-between items-center">
          <span className="text-[10px] tracking-widest uppercase text-cream-200 font-mono">Total</span>
          <span className="font-display text-xl text-gold-500">₦{subtotal.toLocaleString('en-NG')}</span>
        </div>
      </div>

      {/* Trust signals */}
      <div className="mt-6 pt-5 border-t border-obsidian-700 flex flex-col gap-3">
        {[
          { icon: RiShieldCheckLine, label: 'Certificate of authenticity included' },
          { icon: RiTruckLine, label: 'White-glove delivery complimentary' },
          { icon: RiLockLine, label: 'Secure encrypted checkout' },
        ].map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-3">
            <Icon size={12} className="text-gold-700 flex-shrink-0" />
            <p className="text-[10px] text-obsidian-400 font-sans">{label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function Confirmed({ data }) {
  const code = `NS-${Math.random().toString(36).substring(2, 8).toUpperCase()}`

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="text-center py-16 max-w-xl mx-auto"
    >
      <div className="w-20 h-20 border border-gold-500 flex items-center justify-center mx-auto mb-8">
        <RiCheckLine size={32} className="text-gold-500" />
      </div>
      <p className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono mb-4">Order confirmed</p>
      <h2 className="font-display text-4xl lg:text-5xl font-light text-cream-100 mb-4">
        Your pair is now in our hands.
      </h2>
      <p className="text-sm font-sans text-obsidian-300 leading-relaxed mb-10">
        A confirmation has been sent to <span className="text-cream-200">{data.email}</span>.
        Your creation journey has begun.
      </p>

      {/* Tracking code */}
      <div className="border border-gold-subtle p-6 mb-8 text-center">
        <p className="text-[9px] tracking-widest uppercase text-obsidian-500 font-mono mb-3">Your tracking code</p>
        <p className="font-mono text-3xl text-gold-400 tracking-widest">{code}</p>
        <p className="text-[10px] text-obsidian-500 font-mono mt-3">
          Use this code to follow your order at nelsonshoes.com/track-order
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          to="/track-order"
          className="group inline-flex items-center justify-center gap-3 bg-gold-500 hover:bg-gold-400 text-obsidian-900 px-8 py-4 text-[11px] tracking-widest uppercase font-sans font-medium transition-all duration-500"
        >
          Track Your Order
          <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
        </Link>
        <Link
          to="/collections"
          className="inline-flex items-center justify-center gap-3 border border-gold-subtle hover:border-gold-400 text-cream-300 hover:text-gold-400 px-8 py-4 text-[11px] tracking-widest uppercase font-sans transition-all duration-500"
        >
          Continue Browsing
        </Link>
      </div>
    </motion.div>
  )
}

export default function Checkout() {
  const [step, setStep] = useState(1)
  const [data, setData] = useState({ delivery: 'whiteglove', paymentMethod: 'flutterwave' })
  const [confirmed, setConfirmed] = useState(false)

  const canAdvance = () => {
    if (step === 1) return data.firstName && data.email && data.phone && data.size
    if (step === 2) return data.delivery && data.address && data.city && data.state
    if (step === 3) return data.paymentMethod
    return false
  }

  const stepContent = {
    1: <StepDetails data={data} setData={setData} />,
    2: <StepDelivery data={data} setData={setData} />,
    3: <StepPayment data={data} setData={setData} />,
  }

  return (
    <div className="min-h-screen bg-obsidian-900 pt-16">
      {/* Header */}
      <div className="border-b border-obsidian-700 py-6">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16 flex items-center justify-between">
          <Link
            to="/collections"
            className="flex items-center gap-2 text-[10px] tracking-widest uppercase text-obsidian-400 hover:text-gold-500 transition-colors font-mono"
          >
            <RiArrowLeftLine size={12} />
            Continue browsing
          </Link>
          <Link to="/" className="font-display text-xl tracking-widest text-cream-100">NELSON</Link>
          <div className="w-24 hidden sm:block" />
        </div>
      </div>

      {!confirmed ? (
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16 py-12">
          <div className="grid lg:grid-cols-3 gap-10 lg:gap-16">
            {/* Left: form */}
            <div className="lg:col-span-2">
              {/* Step indicator */}
              <div className="flex items-center gap-0 mb-10">
                {STEPS.map((s, i) => (
                  <div key={s.id} className="flex items-center">
                    <div className="flex items-center gap-2">
                      <div className={`w-7 h-7 border flex items-center justify-center transition-all duration-300 ${
                        step > s.id
                          ? 'border-gold-500 bg-gold-500'
                          : step === s.id
                          ? 'border-gold-500'
                          : 'border-obsidian-600'
                      }`}>
                        {step > s.id
                          ? <RiCheckLine size={12} className="text-obsidian-900" />
                          : <span className="text-[9px] font-mono text-obsidian-400">{s.id}</span>
                        }
                      </div>
                      <span className={`text-[10px] tracking-widest uppercase font-mono hidden sm:block transition-colors ${
                        step === s.id ? 'text-gold-400' : step > s.id ? 'text-obsidian-400' : 'text-obsidian-600'
                      }`}>
                        {s.label}
                      </span>
                    </div>
                    {i < STEPS.length - 1 && (
                      <div className={`w-8 lg:w-16 h-px mx-3 transition-colors duration-500 ${step > s.id ? 'bg-gold-600' : 'bg-obsidian-700'}`} />
                    )}
                  </div>
                ))}
              </div>

              {/* Step title */}
              <div className="overflow-hidden mb-8">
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
              <div className="h-px bg-obsidian-700 mb-8">
                <motion.div
                  className="h-full bg-gold-500"
                  animate={{ width: `${(step / STEPS.length) * 100}%` }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>

              {/* Step content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  {stepContent[step]}
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-10 pt-8 border-t border-obsidian-700">
                <button
                  onClick={() => step > 1 && setStep((s) => s - 1)}
                  disabled={step === 1}
                  className={`flex items-center gap-2 text-[10px] tracking-widest uppercase font-mono transition-all duration-300 ${
                    step === 1 ? 'text-obsidian-600 cursor-not-allowed' : 'text-obsidian-300 hover:text-cream-200'
                  }`}
                >
                  <RiArrowLeftLine size={13} />
                  Back
                </button>

                {step < STEPS.length ? (
                  <button
                    onClick={() => canAdvance() && setStep((s) => s + 1)}
                    className={`group flex items-center gap-3 px-8 py-4 text-[11px] tracking-widest uppercase font-sans font-medium transition-all duration-500 ${
                      canAdvance()
                        ? 'bg-gold-500 hover:bg-gold-400 text-obsidian-900'
                        : 'bg-obsidian-700 text-obsidian-500 cursor-not-allowed'
                    }`}
                  >
                    Continue
                    <RiArrowRightLine size={14} className={canAdvance() ? 'group-hover:translate-x-1 transition-transform' : ''} />
                  </button>
                ) : (
                  <button
                    onClick={() => canAdvance() && setConfirmed(true)}
                    className={`group flex items-center gap-3 px-8 py-4 text-[11px] tracking-widest uppercase font-sans font-medium transition-all duration-500 ${
                      canAdvance()
                        ? 'bg-gold-500 hover:bg-gold-400 text-obsidian-900'
                        : 'bg-obsidian-700 text-obsidian-500 cursor-not-allowed'
                    }`}
                  >
                    Complete Order
                    <RiArrowRightLine size={14} className={canAdvance() ? 'group-hover:translate-x-1 transition-transform' : ''} />
                  </button>
                )}
              </div>
            </div>

            {/* Right: order summary */}
            <div className="lg:col-span-1">
              <OrderSummary items={CART_ITEMS} />
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16 py-16">
          <Confirmed data={data} />
        </div>
      )}
    </div>
  )
}