import ScrollReveal from '../animations/ScrollReveal'
import TextReveal from '../animations/TextReveal'

const CRAFT_STATS = [
  { value: '27+', label: 'Years of mastery' },
  { value: '340', label: 'Hours per pair' },
  { value: '12', label: 'Artisan hands' },
  { value: '₦200M', label: 'Peak valuation' },
]

export default function CraftStory() {
  return (
    <section className="py-24 lg:py-36 bg-obsidian-800 relative overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute right-0 top-0 bottom-0 w-1/2 bg-cover bg-center opacity-10"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=900&q=80&auto=format')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian-800 via-obsidian-800/90 to-obsidian-800/50" />

      <div className="max-w-screen-xl mx-auto px-6 lg:px-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-28">
          {/* Left column */}
          <div>
            <ScrollReveal>
              <p className="text-[10px] tracking-ultrawide uppercase text-gold-600 font-mono mb-6">
                The Heritage
              </p>
            </ScrollReveal>

            <TextReveal
              tag="h2"
              className="font-display text-4xl lg:text-5xl font-light text-cream-100 leading-tight mb-6"
            >
              Rooted in Nigeria. Recognised by the world.
            </TextReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-sm lg:text-base font-sans font-light text-obsidian-300 leading-relaxed mb-6">
                Nelson Shoes was born in 1998 from a conviction: that Nigerian craftsmanship
                deserved a place at the highest table of global luxury. Today, our pieces
                rest in the wardrobes of heads of state, billionaires, and cultural icons.
              </p>
              <p className="text-sm font-sans font-light text-obsidian-300 leading-relaxed">
                Every pair begins with a conversation — about you, your occasion, your legacy.
                Then our artisans take over, working through weeks of deliberate creation.
                When a Nelson shoe is finished, it is not a product. It is a statement.
              </p>
            </ScrollReveal>
          </div>

          {/* Right column: stats */}
          <div className="grid grid-cols-2 gap-6 self-center">
            {CRAFT_STATS.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={0.1 * i} y={20}>
                <div className="border border-gold-subtle p-6 hover:border-gold-400 transition-colors duration-500 group">
                  <p className="font-display text-4xl lg:text-5xl font-light text-gold-500 group-hover:text-gold-300 transition-colors duration-300 mb-2">
                    {stat.value}
                  </p>
                  <p className="text-[10px] tracking-widest uppercase text-obsidian-300 font-mono">
                    {stat.label}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}