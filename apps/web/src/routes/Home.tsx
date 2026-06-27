import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Shield, Zap, Package } from 'lucide-react';

const HERBS = [
  {
    name: 'Ashwagandha',
    subtitle: 'KSM-66® · 500mg per serving',
    desc: 'The king of Ayurvedic adaptogens. Rebuilds Ojas — your core life energy — while reducing cortisol and sharpening focus under stress.',
    dosha: 'Vata · Kapha',
  },
  {
    name: 'Shilajit',
    subtitle: 'Purified resin · 250mg per serving',
    desc: 'Drawn from Himalayan rock seeps formed over millennia. Delivers 85+ fulvic acid-bound minerals directly to the cell.',
    dosha: 'Kapha · Pitta',
  },
  {
    name: 'Gokshura',
    subtitle: 'Tribulus terrestris · 400mg per serving',
    desc: 'Time-tested for drive, endurance, and testosterone support. Used for centuries in Ayurvedic Vajikarana (vitality) practice.',
    dosha: 'Vata · Pitta',
  },
];

const PILLARS = [
  {
    icon: <Leaf size={20} strokeWidth={1.5} />,
    title: 'Ayurvedic Roots',
    desc: 'Time-tested herbs like Ashwagandha, Shilajit, and Gokshura — formulated to the standards of classical Ayurveda.',
  },
  {
    icon: <Zap size={20} strokeWidth={1.5} />,
    title: 'Targeted Potency',
    desc: 'Standardised extracts at clinical doses. Not sprinkle amounts. We name the herb, name the dose, name the mechanism.',
  },
  {
    icon: <Shield size={20} strokeWidth={1.5} />,
    title: 'No Fillers. Ever.',
    desc: 'Zero artificial colours, binders, or proprietary blends designed to obscure. Every capsule is exactly what the label says.',
  },
  {
    icon: <Package size={20} strokeWidth={1.5} />,
    title: 'Stack Philosophy',
    desc: 'Herbs work synergistically. Our stacks are formulated as systems — not isolated supplements.',
  },
];

export default function Home() {
  return (
    <div className="font-ui">

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-olive min-h-[88vh] flex items-center">

        {/* Mandala ornament background */}
        <div className="absolute inset-0 pointer-events-none opacity-5">
          <svg viewBox="0 0 800 800" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <circle cx="400" cy="400" r="380" stroke="white" strokeWidth="0.5" fill="none"/>
            <circle cx="400" cy="400" r="320" stroke="white" strokeWidth="0.5" fill="none"/>
            <circle cx="400" cy="400" r="260" stroke="white" strokeWidth="0.5" fill="none"/>
            <circle cx="400" cy="400" r="200" stroke="white" strokeWidth="0.5" fill="none"/>
            {[...Array(24)].map((_, i) => {
              const angle = (i * 15 * Math.PI) / 180;
              return (
                <line key={i}
                  x1={400 + 200 * Math.cos(angle)} y1={400 + 200 * Math.sin(angle)}
                  x2={400 + 380 * Math.cos(angle)} y2={400 + 380 * Math.sin(angle)}
                  stroke="white" strokeWidth="0.4"
                />
              );
            })}
          </svg>
        </div>

        {/* Dot grid texture */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid md:grid-cols-2 gap-16 items-center">

          {/* Text */}
          <div>
            <div className="tagline-ruled mb-8">
              <span className="text-gold text-[10px] font-light tracking-widest uppercase whitespace-nowrap">
                Ancient Wisdom · Modern Vitality
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal text-white leading-[1.1] mb-6">
              Reclaim Your<br />
              <span className="italic text-gold">Vitality,</span><br />
              Naturally.
            </h1>

            <p className="text-white/70 font-light text-base leading-relaxed mb-10 max-w-md">
              Ayurvedic supplement stacks built for stamina, hormonal balance, and
              daily confidence — formulated with standardised extracts at clinical doses.
              No fillers. No false promises.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-gold text-charcoal px-7 py-3.5 text-sm font-bold hover:bg-gold/90 transition-colors"
              >
                Shop Stacks <ArrowRight size={16} />
              </Link>
              <Link
                to="/shop?category=sexual-wellness"
                className="inline-flex items-center gap-2 border border-white/30 text-white px-7 py-3.5 text-sm font-light hover:border-white/60 transition-colors"
              >
                Sexual Wellness
              </Link>
            </div>

            {/* Trust micro-copy */}
            <div className="flex items-center gap-6 mt-10 text-white/40 text-xs font-light">
              <span>✓ Free shipping ₹999+</span>
              <span>✓ 100% authentic herbs</span>
              <span>✓ FSSAI certified</span>
            </div>
          </div>

          {/* Hero visual — botanical card */}
          <div className="hidden md:block">
            <div className="relative">
              {/* Corner brackets */}
              <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-gold/60" />
              <div className="absolute -top-3 -right-3 w-8 h-8 border-t-2 border-r-2 border-gold/60" />
              <div className="absolute -bottom-3 -left-3 w-8 h-8 border-b-2 border-l-2 border-gold/60" />
              <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-gold/60" />

              <div className="bg-olive-dark/40 border border-white/10 p-8 backdrop-blur-sm">
                {/* Herb SVG illustration placeholder */}
                <svg viewBox="0 0 320 360" className="w-full" xmlns="http://www.w3.org/2000/svg">
                  {/* Stem */}
                  <path d="M160 340 Q155 280 150 220 Q145 160 160 100" stroke="#C7A24A" strokeWidth="1.5" fill="none"/>
                  {/* Main leaves */}
                  <path d="M150 220 Q100 200 80 160 Q120 155 150 190" stroke="#E8EDE8" strokeWidth="1" fill="#2C4A2E" opacity="0.8"/>
                  <path d="M155 200 Q200 175 225 135 Q190 130 160 160" stroke="#E8EDE8" strokeWidth="1" fill="#2C4A2E" opacity="0.8"/>
                  <path d="M152 260 Q105 245 88 210 Q125 205 152 235" stroke="#E8EDE8" strokeWidth="1" fill="#2C4A2E" opacity="0.7"/>
                  <path d="M157 245 Q205 225 228 188 Q193 185 162 212" stroke="#E8EDE8" strokeWidth="1" fill="#2C4A2E" opacity="0.7"/>
                  {/* Top bud */}
                  <ellipse cx="160" cy="95" rx="14" ry="22" fill="#C7A24A" opacity="0.6"/>
                  <ellipse cx="160" cy="90" rx="9" ry="16" fill="#C7A24A" opacity="0.8"/>
                  {/* Gold veins */}
                  <path d="M100 175 Q130 185 148 200" stroke="#C7A24A" strokeWidth="0.5" fill="none" opacity="0.5"/>
                  <path d="M205 150 Q180 165 158 185" stroke="#C7A24A" strokeWidth="0.5" fill="none" opacity="0.5"/>
                </svg>

                {/* Stack label */}
                <div className="border-t border-white/10 pt-5 mt-2">
                  <p className="label-spaced text-white/40 mb-1">Featured Stack</p>
                  <p className="font-display text-white text-xl font-normal">Vigor Prime</p>
                  <p className="text-white/50 text-xs font-light mt-1">Ashwagandha · Shilajit · Gokshura</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Herb Spotlight ───────────────────────────────────────── */}
      <section className="bg-parchment py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="label-spaced text-stone mb-3">The Ingredients</p>
            <h2 className="font-display text-3xl sm:text-4xl text-charcoal font-normal">
              What's Actually Inside
            </h2>
            <div className="ornament-divider max-w-xs mx-auto">
              <div className="ornament-divider-diamond" />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {HERBS.map((herb) => (
              <div key={herb.name} className="bg-sage/50 border border-olive/10 p-8 relative group">
                {/* Top rule */}
                <div className="h-0.5 w-8 bg-gold mb-6" />
                <p className="label-spaced text-stone mb-1">{herb.subtitle}</p>
                <h3 className="font-display text-2xl text-charcoal font-normal mb-3">{herb.name}</h3>
                <p className="text-stone font-light text-sm leading-relaxed mb-5">{herb.desc}</p>
                <div className="flex gap-2">
                  {herb.dosha.split(' · ').map((d) => (
                    <span key={d} className="text-[10px] tracking-wider uppercase border border-olive/30 text-olive px-2 py-0.5">
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Founder Story ────────────────────────────────────────── */}
      <section className="bg-sand py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative border border-olive/20 p-10 md:p-14">
            {/* Corner brackets */}
            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-gold" />
            <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-gold" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-gold" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-gold" />

            <p className="label-spaced text-stone mb-6">From Our Founder</p>
            <blockquote className="font-display text-xl sm:text-2xl text-charcoal font-normal italic leading-relaxed mb-8">
              "I built vigorAyurveda because modern life drains us — stress, poor sleep, processed foods.
              Ayurveda taught me that vitality isn't a pill; it's a practice."
            </blockquote>

            <p className="text-stone font-light text-sm leading-relaxed mb-8">
              Our stacks combine ancient herbs like Ashwagandha and Shilajit with clean formulations —
              no fillers, no proprietary blends. This isn't about quick fixes. It's about building resilience,
              energy, and confidence from the ground up. Whether you're tackling low drive, morning
              sluggishness, or simply want to feel powerful again — we're here to support your journey.
              Let's revive vigor, together.
            </p>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-olive flex items-center justify-center text-white font-bold text-sm">S</div>
              <div>
                <p className="font-medium text-charcoal text-sm">Sumit Kumar</p>
                <p className="label-spaced text-stone mt-0.5">Founder, vigorAyurveda</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why VigorAyurveda ────────────────────────────────────── */}
      <section className="bg-sage/40 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="label-spaced text-stone mb-3">Why Us</p>
            <h2 className="font-display text-3xl sm:text-4xl text-charcoal font-normal">
              The vigorAyurveda Standard
            </h2>
            <div className="ornament-divider max-w-xs mx-auto">
              <div className="ornament-divider-diamond" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((p) => (
              <div key={p.title} className="bg-sand border border-olive/10 p-7">
                <div className="w-10 h-10 border border-olive/30 flex items-center justify-center text-olive mb-5">
                  {p.icon}
                </div>
                <h3 className="font-display text-lg text-charcoal font-normal mb-3">{p.title}</h3>
                <p className="text-stone font-light text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Band ─────────────────────────────────────────────── */}
      <section className="bg-olive py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="label-spaced text-gold mb-4">Your Wellness, Personalised</p>
          <h2 className="font-display text-3xl sm:text-4xl text-white font-normal mb-6">
            Ready to Reclaim Your Vigor?
          </h2>
          <p className="text-white/60 font-light text-sm mb-10 max-w-md mx-auto">
            Consult your dosha. Choose your stack. Start your Ayurvedic practice today.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-gold text-charcoal px-8 py-4 text-sm font-bold hover:bg-gold/90 transition-colors"
          >
            Shop All Stacks <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Disclaimer */}
      <div className="bg-sand border-t border-olive/10 py-4 text-center">
        <p className="text-xs text-stone font-light">
          Educational content. Not medical advice. Results vary. Consult a qualified Ayurvedic practitioner.
        </p>
      </div>
    </div>
  );
}
