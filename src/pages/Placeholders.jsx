import { Link } from 'react-router-dom'

function PlaceholderPage({ title }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-16">
      <p className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono mb-4">
        Coming Soon
      </p>
      <h1 className="font-display text-5xl lg:text-7xl font-light text-cream-100 mb-6">
        {title}
      </h1>
      <p className="text-sm text-obsidian-300 font-sans max-w-md mb-10">
        This section is currently being crafted with the same deliberate care we give every pair of shoes.
      </p>
      <Link
        to="/"
        className="text-[11px] tracking-widest uppercase text-gold-500 hover:text-gold-300 transition-colors duration-300 border-b border-gold-subtle pb-1 hover:border-gold-400 font-sans"
      >
        ← Return Home
      </Link>
    </div>
  )
}

export function Collections() {
  return <PlaceholderPage title="Collections" />
}

export function ProductDetail() {
  return <PlaceholderPage title="Product Detail" />
}

export function Atelier() {
  return <PlaceholderPage title="The Atelier" />
}

export function Bespoke() {
  return <PlaceholderPage title="Bespoke Commission" />
}

export function Archive() {
  return <PlaceholderPage title="Archive" />
}

export function Editorial() {
  return <PlaceholderPage title="Editorial" />
}

export function Checkout() {
  return <PlaceholderPage title="Checkout" />
}

export function OrderConfirmation() {
  return <PlaceholderPage title="Order Confirmed" />
}

export function TrackOrder() {
  return <PlaceholderPage title="Track Your Order" />
}

export function ClientPortal() {
  return <PlaceholderPage title="Client Portal" />
}

export function Login() {
  return <PlaceholderPage title="Sign In" />
}

export function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-16">
      <p className="font-display text-[12rem] font-light text-obsidian-700 leading-none select-none">
        404
      </p>
      <h1 className="font-display text-4xl font-light text-cream-100 -mt-8 mb-4">
        This path doesn't exist.
      </h1>
      <p className="text-sm text-obsidian-300 font-sans mb-10">
        Even the most refined journeys sometimes take a wrong turn.
      </p>
      <Link
        to="/"
        className="text-[11px] tracking-widest uppercase text-gold-500 hover:text-gold-300 transition-colors duration-300 border-b border-gold-subtle pb-1 font-sans"
      >
        ← Return Home
      </Link>
    </div>
  )
}