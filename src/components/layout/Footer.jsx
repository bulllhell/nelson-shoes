import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RiInstagramLine, RiWhatsappLine, RiMailLine } from 'react-icons/ri'

const footerLinks = {
  House: [
    { label: 'Collections', to: '/collections' },
    { label: 'Bespoke', to: '/bespoke' },
    { label: 'Atelier', to: '/atelier' },
    { label: 'Archive', to: '/archive' },
    { label: 'Editorial', to: '/editorial' },
  ],
  Client: [
    { label: 'Track Order', to: '/track-order' },
    { label: 'Client Portal', to: '/portal' },
    { label: 'Care & Restoration', to: '/care' },
    { label: 'Gift Experience', to: '/gift' },
    { label: 'Reserve a Slot', to: '/bespoke' },
  ],
  Legal: [
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Terms of Service', to: '/terms' },
    { label: 'Shipping Policy', to: '/shipping' },
    { label: 'Authentication', to: '/authentication' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-obsidian-900 border-t border-gold-subtle mt-0">
      {/* Top band */}
      <div className="border-b border-obsidian-700 px-6 lg:px-16 py-12">
        <div className="max-w-screen-xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono mb-3">
              Exclusive Enquiries
            </p>
            <a
              href="mailto:atelier@nelsonshoes.com"
              className="font-display text-3xl lg:text-4xl font-light text-cream-200 hover:text-gold-400 transition-colors duration-500"
            >
              atelier@nelsonshoes.com
            </a>
          </div>
          <div className="flex gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border border-gold-subtle flex items-center justify-center text-cream-300 hover:text-gold-400 hover:border-gold-400 transition-all duration-300"
              aria-label="Instagram"
            >
              <RiInstagramLine size={16} />
            </a>
            <a
              href="https://wa.me/2348000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border border-gold-subtle flex items-center justify-center text-cream-300 hover:text-gold-400 hover:border-gold-400 transition-all duration-300"
              aria-label="WhatsApp"
            >
              <RiWhatsappLine size={16} />
            </a>
            <a
              href="mailto:atelier@nelsonshoes.com"
              className="w-10 h-10 border border-gold-subtle flex items-center justify-center text-cream-300 hover:text-gold-400 hover:border-gold-400 transition-all duration-300"
              aria-label="Email"
            >
              <RiMailLine size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-16 py-16 grid grid-cols-2 lg:grid-cols-5 gap-12">
        {/* Brand column */}
        <div className="col-span-2">
          <p className="font-display text-5xl font-light tracking-widest text-cream-100 mb-6 leading-none">
            NELSON
          </p>
          <p className="text-sm font-sans text-obsidian-300 leading-relaxed max-w-xs">
            Handcrafted in Lagos. Worn by the few who understand that true luxury is not purchased — it is inherited.
          </p>
          <div className="mt-8 flex items-center gap-3">
            <div className="w-8 h-px bg-gold-600" />
            <span className="text-[10px] tracking-widest uppercase text-gold-600 font-mono">Est. 1998</span>
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(footerLinks).map(([group, links]) => (
          <div key={group}>
            <p className="text-[10px] tracking-widest uppercase text-gold-600 font-mono mb-5">
              {group}
            </p>
            <ul className="flex flex-col gap-3">
              {links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-obsidian-300 hover:text-cream-200 transition-colors duration-300 font-sans"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="border-t border-obsidian-700 px-6 lg:px-16 py-6">
        <div className="max-w-screen-xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-obsidian-400 font-sans">
            © {new Date().getFullYear()} Nelson Shoes. All rights reserved.
          </p>
          <p className="text-[11px] text-obsidian-500 font-mono tracking-wider">
            Lagos · London · New York
          </p>
        </div>
      </div>
    </footer>
  )
}