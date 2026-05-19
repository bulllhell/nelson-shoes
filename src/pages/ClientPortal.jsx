import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  RiUserLine,
  RiShoppingBagLine,
  RiHeartLine,
  RiSettings3Line,
  RiLogoutBoxLine,
  RiTruckLine,
  RiCheckLine,
  RiArrowRightLine,
  RiWhatsappLine,
  RiAddLine,
} from 'react-icons/ri'

// Demo client data
const CLIENT = {
  name: 'Emeka Okonkwo',
  initials: 'EO',
  email: 'emeka@okonkwogroup.com',
  tier: 'Prestige Member',
  since: 'March 2021',
  totalSpend: '₦370,000,000',
  pairsOwned: 4,
}

const ORDERS = [
  {
    id: 'NS-AU8472',
    product: 'The Oracle',
    collection: 'Gold Leaf Series',
    status: 'In Creation',
    stage: 5,
    totalStages: 10,
    ordered: '12 Apr 2025',
    estimatedDelivery: 'Late Aug 2025',
    price: '₦100,000,000',
    image: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400&q=80&auto=format',
    active: true,
  },
  {
    id: 'NS-BX3310',
    product: 'The Sovereign',
    collection: 'Obsidian Series',
    status: 'In Transit',
    stage: 8,
    totalStages: 10,
    ordered: '03 Feb 2025',
    estimatedDelivery: '20 Jun 2025',
    price: '₦70,000,000',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&q=80&auto=format',
    active: true,
  },
  {
    id: 'NS-ZK1190',
    product: 'The Patriarch',
    collection: 'Obsidian Series',
    status: 'Delivered',
    stage: 10,
    totalStages: 10,
    ordered: '14 Sep 2024',
    estimatedDelivery: 'Delivered Feb 2025',
    price: '₦75,000,000',
    image: 'https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=400&q=80&auto=format',
    active: false,
  },
  {
    id: 'NS-MQ4480',
    product: 'The Sage',
    collection: 'Gold Leaf Series',
    status: 'Delivered',
    stage: 10,
    totalStages: 10,
    ordered: '02 Jan 2024',
    estimatedDelivery: 'Delivered Aug 2024',
    price: '₦95,000,000',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&q=80&auto=format',
    active: false,
  },
]

const WISHLIST = [
  {
    slug: 'the-emperor',
    name: 'The Emperor',
    collection: 'Bespoke Archive',
    price: '₦200,000,000',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80&auto=format',
  },
  {
    slug: 'the-luminary',
    name: 'The Luminary',
    collection: 'Bespoke Archive',
    price: '₦180,000,000',
    image: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400&q=80&auto=format',
  },
]

const NAV_ITEMS = [
  { id: 'orders', label: 'My Orders', icon: RiShoppingBagLine },
  { id: 'wishlist', label: 'Saved Pieces', icon: RiHeartLine },
  { id: 'profile', label: 'Profile', icon: RiUserLine },
  { id: 'settings', label: 'Settings', icon: RiSettings3Line },
]

function OrderRow({ order }) {
  const progress = (order.stage / order.totalStages) * 100

  return (
    <div className="border border-obsidian-700 hover:border-obsidian-600 transition-colors duration-300 p-5 group">
      <div className="flex gap-5">
        {/* Image */}
        <div className="w-20 h-24 flex-shrink-0 overflow-hidden bg-obsidian-800">
          <img src={order.image} alt={order.product} className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 transition-all duration-700" />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 mb-1">
            <div>
              <p className="text-[9px] tracking-widest uppercase text-gold-700 font-mono">{order.collection}</p>
              <p className="font-display text-lg font-light text-cream-200">{order.product}</p>
            </div>
            <span className={`text-[9px] tracking-widest uppercase font-mono px-2.5 py-1.5 flex-shrink-0 border ${
              order.status === 'Delivered'
                ? 'border-obsidian-600 text-obsidian-400'
                : 'border-gold-700/50 text-gold-500'
            }`}>
              {order.status}
            </span>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-1 mb-3">
            <span className="text-[10px] text-obsidian-400 font-mono">{order.id}</span>
            <span className="text-[10px] text-obsidian-400 font-mono">{order.price}</span>
            <span className="text-[10px] text-obsidian-400 font-mono">{order.estimatedDelivery}</span>
          </div>

          {/* Progress bar */}
          {order.active && (
            <div className="mb-3">
              <div className="h-px bg-obsidian-700 w-full">
                <motion.div
                  className="h-full bg-gold-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
              <p className="text-[9px] tracking-widest text-obsidian-500 font-mono mt-1">
                Stage {order.stage} of {order.totalStages}
              </p>
            </div>
          )}

          {order.active && (
            <Link
              to={`/track-order?code=${order.id}`}
              className="inline-flex items-center gap-1.5 text-[10px] tracking-widest uppercase text-gold-600 hover:text-gold-400 transition-colors duration-300 font-mono"
            >
              Track in detail <RiArrowRightLine size={11} />
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

function TabOrders() {
  const active = ORDERS.filter((o) => o.active)
  const past = ORDERS.filter((o) => !o.active)

  return (
    <div>
      {active.length > 0 && (
        <div className="mb-10">
          <p className="text-[10px] tracking-widest uppercase text-gold-600 font-mono mb-5">Active orders</p>
          <div className="flex flex-col gap-4">
            {active.map((o) => <OrderRow key={o.id} order={o} />)}
          </div>
        </div>
      )}
      {past.length > 0 && (
        <div>
          <p className="text-[10px] tracking-widest uppercase text-obsidian-500 font-mono mb-5">Delivered</p>
          <div className="flex flex-col gap-4 opacity-70">
            {past.map((o) => <OrderRow key={o.id} order={o} />)}
          </div>
        </div>
      )}
    </div>
  )
}

function TabWishlist() {
  return (
    <div>
      <div className="grid sm:grid-cols-2 gap-6 mb-8">
        {WISHLIST.map((item, i) => (
          <motion.div
            key={item.slug}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
          >
            <Link to={`/collections/${item.slug}`} className="group block border border-obsidian-700 hover:border-obsidian-600 transition-colors duration-300 overflow-hidden">
              <div className="aspect-[3/2] overflow-hidden bg-obsidian-800">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1s]" />
              </div>
              <div className="p-4">
                <p className="text-[9px] tracking-widest uppercase text-gold-700 font-mono mb-1">{item.collection}</p>
                <p className="font-display text-lg font-light text-cream-200 group-hover:text-gold-400 transition-colors">{item.name}</p>
                <p className="text-sm text-gold-600 font-display mt-1">{item.price}</p>
              </div>
            </Link>
          </motion.div>
        ))}

        {/* Add more */}
        <Link
          to="/collections"
          className="border border-dashed border-obsidian-700 hover:border-obsidian-500 transition-colors duration-300 flex flex-col items-center justify-center gap-3 p-10 group"
        >
          <RiAddLine size={20} className="text-obsidian-600 group-hover:text-gold-600 transition-colors" />
          <span className="text-[10px] tracking-widest uppercase text-obsidian-500 group-hover:text-obsidian-300 transition-colors font-mono">
            Browse collections
          </span>
        </Link>
      </div>
    </div>
  )
}

function TabProfile() {
  return (
    <div className="max-w-lg">
      <div className="flex items-center gap-5 mb-10 pb-8 border-b border-obsidian-700">
        <div className="w-16 h-16 bg-obsidian-700 border border-gold-subtle flex items-center justify-center flex-shrink-0">
          <span className="font-display text-2xl text-gold-500">{CLIENT.initials}</span>
        </div>
        <div>
          <p className="font-display text-2xl font-light text-cream-100">{CLIENT.name}</p>
          <p className="text-[10px] tracking-widest uppercase text-gold-600 font-mono mt-1">{CLIENT.tier}</p>
        </div>
      </div>

      <div className="space-y-4 mb-10">
        {[
          { label: 'Email', value: CLIENT.email },
          { label: 'Member since', value: CLIENT.since },
          { label: 'Total invested', value: CLIENT.totalSpend },
          { label: 'Pairs owned', value: `${CLIENT.pairsOwned} pairs` },
        ].map((row) => (
          <div key={row.label} className="flex justify-between items-center border-b border-obsidian-800 pb-4">
            <span className="text-[10px] tracking-widest uppercase text-obsidian-500 font-mono">{row.label}</span>
            <span className="text-sm text-cream-200 font-sans">{row.value}</span>
          </div>
        ))}
      </div>

      <a
        href="https://wa.me/2348000000000"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 border border-gold-subtle hover:border-gold-400 text-cream-300 hover:text-gold-400 px-8 py-4 text-[11px] tracking-widest uppercase font-sans font-medium transition-all duration-500"
      >
        <RiWhatsappLine size={16} />
        Contact your account manager
      </a>
    </div>
  )
}

function TabSettings() {
  return (
    <div className="max-w-lg">
      <div className="space-y-6">
        {[
          { label: 'Email notifications', desc: 'Tracking updates, new collection alerts', enabled: true },
          { label: 'WhatsApp updates', desc: 'Stage-by-stage creation updates', enabled: true },
          { label: 'Exclusive previews', desc: 'First access to new pieces before public release', enabled: false },
          { label: 'Event invitations', desc: 'Private trunk shows and atelier visits', enabled: true },
        ].map((setting) => (
          <div key={setting.label} className="flex items-start justify-between gap-6 pb-6 border-b border-obsidian-800">
            <div>
              <p className="text-sm text-cream-200 font-sans mb-1">{setting.label}</p>
              <p className="text-[11px] text-obsidian-400 font-sans">{setting.desc}</p>
            </div>
            <div className={`w-10 h-6 rounded-full flex items-center transition-all duration-300 flex-shrink-0 cursor-pointer ${
              setting.enabled ? 'bg-gold-500 justify-end' : 'bg-obsidian-700 justify-start'
            }`}>
              <div className="w-4 h-4 rounded-full bg-obsidian-900 mx-1" />
            </div>
          </div>
        ))}
      </div>

      <button className="mt-10 flex items-center gap-2 text-[11px] tracking-widest uppercase text-red-400/70 hover:text-red-400 transition-colors duration-300 font-mono">
        <RiLogoutBoxLine size={14} />
        Sign out
      </button>
    </div>
  )
}

export default function ClientPortal() {
  const [activeTab, setActiveTab] = useState('orders')

  const tabContent = {
    orders: <TabOrders />,
    wishlist: <TabWishlist />,
    profile: <TabProfile />,
    settings: <TabSettings />,
  }

  return (
    <div className="min-h-screen bg-obsidian-900 pt-16">
      {/* Portal header */}
      <div className="border-b border-obsidian-700 py-10 lg:py-14">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
          >
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-obsidian-700 border border-gold-subtle flex items-center justify-center flex-shrink-0">
                <span className="font-display text-2xl text-gold-500">{CLIENT.initials}</span>
              </div>
              <div>
                <p className="text-[9px] tracking-ultrawide uppercase text-gold-600 font-mono mb-1">Welcome back</p>
                <p className="font-display text-3xl font-light text-cream-100">{CLIENT.name}</p>
              </div>
            </div>

            {/* Stats */}
            <div className="flex gap-8">
              {[
                { label: 'Active orders', value: ORDERS.filter((o) => o.active).length },
                { label: 'Total pieces', value: CLIENT.pairsOwned },
                { label: 'Invested', value: CLIENT.totalSpend },
              ].map((stat) => (
                <div key={stat.label} className="text-right">
                  <p className="font-display text-2xl font-light text-gold-500">{stat.value}</p>
                  <p className="text-[9px] tracking-widest uppercase text-obsidian-400 font-mono">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 lg:px-16 py-10">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Sidebar nav */}
          <div className="lg:col-span-1">
            <nav className="flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-visible scrollbar-none">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center gap-3 px-4 py-3 text-left transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                      activeTab === item.id
                        ? 'bg-obsidian-800 border-l-2 border-gold-500 text-gold-400'
                        : 'text-obsidian-400 hover:text-cream-200 border-l-2 border-transparent'
                    }`}
                  >
                    <Icon size={15} />
                    <span className="text-[10px] tracking-widest uppercase font-mono">{item.label}</span>
                  </button>
                )
              })}

              <div className="hidden lg:block mt-8 pt-6 border-t border-obsidian-800">
                <Link
                  to="/bespoke"
                  className="flex items-center gap-2 text-[10px] tracking-widest uppercase text-gold-700 hover:text-gold-500 transition-colors font-mono"
                >
                  <RiAddLine size={12} />
                  New commission
                </Link>
              </div>
            </nav>
          </div>

          {/* Tab content */}
          <div className="lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                {tabContent[activeTab]}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}