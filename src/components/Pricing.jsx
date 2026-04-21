import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Hero.css'

function SlideToggle3D({ options, active, onChange }) {
  const activeIdx = options.findIndex(o => o.key === active)

  return (
    <div className="slide-toggle-3d-wrap">
      <div className="slide-toggle-3d-track">
        <div
          className="slide-toggle-3d-pill"
          style={{ transform: `translateX(${activeIdx * 100}%)` }}
        >
          <div className="slide-toggle-pill-shine" />
          <div className="slide-toggle-pill-edge" />
          <div className="slide-toggle-pill-glow" />
        </div>
        {options.map((opt) => {
          const isActive = opt.key === active
          return (
            <button
              key={opt.key}
              className={`slide-toggle-3d-btn${isActive ? ' is-active' : ''}`}
              onClick={() => onChange(opt.key)}
            >
              {opt.icon && <span className="slide-toggle-icon">{opt.icon}</span>}
              <span className="slide-toggle-label">{opt.label}</span>
            </button>
          )
        })}
      </div>
      <div
        className="slide-toggle-underline"
        style={{ left: `calc(${activeIdx * 50}% + 50% - 16px)` }}
      />
    </div>
  )
}

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.disconnect() } },
      { threshold: 0.1 }
    )
    obs.observe(el); return () => obs.disconnect()
  }, [])
  return ref
}

const plans = [
  {
    name: 'Free',
    desc: 'Basic Plan',
    monthlyPrice: 0,
    annualPrice: 0,
    color: 'bg-white',
    border: 'border border-gray-200',
    textColor: 'text-[#111]',
    ctaClass: 'bg-[#f0f0f0] text-[#111] hover:bg-gray-200',
    ctaLabel: 'Current Plan',

    features: [
      'Access 25+ airline mileage programs',
      'Browse popular award routes',
      'Explore destinations and learn redemption options',
      'View cached award data (up to 7 days ago)',
    ],

    notIncluded: [
      'Live award searches',
      'Real-time seat availability',
      'SMS or instant alerts',
      'Advanced filters and deeper search tools',
    ],

    note: 'Data may be delayed. Availability not guaranteed.'
  },
  {
    name: 'Premium',
    desc: 'Live Data. Faster Results. Smarter Searches.',
    monthlyPrice: 8.33,
    annualPrice: 99.99,
    color: 'bg-white',
    border: 'pricing-glow',
    textColor: 'text-white',
    ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    ctaLabel: 'Get started',

    badge: '44% off',

    billingNote: 'Billed yearly at $99.99',

    features: [
      'Real-time award availability across airlines',
      'Search flights up to 360 days in advance',
      'No delays. No cached or outdated results',
      'Search across all supported programs at once',
      'Filter by cabin, partners, alliances, and routes',
      'Multi-airport and region-based search options',
      'Unlimited alerts',
      'Email + SMS alerts in real time',
      'Request new routes to be tracked by Flightpoints',
    ],

    note: 'Flightpoints is not affiliated with any airline. Award data is sourced independently and refreshed continuously for accuracy.'
  },

]

function CheckIcon({ white }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 mt-0.5">
      <circle cx="8" cy="8" r="7" fill={white ? 'rgba(255,255,255,0.15)' : '#e8f5e9'} />
      <path d="M5 8l2.2 2.2L11 5.5" stroke={white ? 'white' : '#22c55e'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CrossIcon({ white }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 mt-0.5 opacity-70">
      <circle cx="8" cy="8" r="7" fill={white ? 'rgba(255,255,255,0.1)' : '#f3f4f6'} />
      <path d="M5.5 5.5l5 5M10.5 5.5l-5 5" stroke={white ? 'rgba(255,255,255,0.5)' : '#9ca3af'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Pricing() {
  const [annual, setAnnual] = useState(false)
  const titleRef = useReveal()

  return (
    <section id="pricing" className="py-24 px-4 bg-[#f8f9fb] overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div ref={titleRef} className="reveal text-center mb-12">
          <p className="text-[13px] font-semibold text-[#142238] uppercase tracking-widest mb-3">Simple pricing</p>
          <h2 className="font-bold text-[#111] text-[36px] md:text-[48px] leading-[1.15] tracking-[-0.03em] mb-4">
            Choose your plan
          </h2>
          <p className="text-[#666] text-[17px] max-w-md mx-auto mb-8">
            Start free. Upgrade when you&apos;re ready. No hidden fees, ever.
          </p>

          {/* Billing toggle */}
          <div className="flex justify-center items-center relative mb-4">
            <SlideToggle3D
              options={[
                { key: 'monthly', label: 'Monthly' },
                { key: 'annual', label: 'Annual' }
              ]}
              active={annual ? 'annual' : 'monthly'}
              onChange={(k) => setAnnual(k === 'annual')}
            />

          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 max-w-4xl mx-auto md:grid-cols-2 gap-5 items-start">
          {plans.map((plan, i) => {
            const price = annual ? plan.annualPrice : plan.monthlyPrice
            const isPremium = plan.name === 'Premium'

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`rounded-3xl p-8 relative ${plan.color} ${plan.border} ${isPremium ? '-mt-0 md:-mt-4 ring-2 ring-blue-500/10 shadow-xl' : 'shadow-sm'}`}
              >
                {/* Badge */}
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap">
                    <span className="bg-white text-blue-600 text-[12px] font-bold px-4 py-1.5 rounded-full shadow-sm border border-blue-100">
                      {plan.badge}
                    </span>
                  </div>
                )}

                <p className="text-[12px] font-bold uppercase tracking-widest mb-2 text-[#999]">
                  {plan.name}
                </p>
                <p className="text-[14px] mb-5 text-[#666]">{plan.desc}</p>

                {/* Price */}
                <div className="flex flex-col mb-7">
                  <div className="flex items-end gap-1">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={price}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25 }}
                        className="text-[52px] font-bold leading-none tracking-tight text-[#111]"
                      >
                        {price === 0 ? 'Free' : `$${price}`}
                      </motion.span>
                    </AnimatePresence>
                    {price > 0 && (
                      <span className="text-[14px] mb-2 text-[#aaa]">
                        /{annual ? 'yr' : 'mo'}
                      </span>
                    )}
                  </div>
                  
                  <div className="h-4 mt-1">
                    <AnimatePresence>
                      {annual && plan.billingNote && (
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="text-[12px] font-medium text-blue-600/80"
                        >
                          {plan.billingNote}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* CTA */}
                {isPremium ? (
                  <a
                    href="#"
                    className="search-btn-3d search-btn-3d--full mb-8"
                  >
                    <span className="search-btn-shine" />
                    <span className="search-btn-edge" />
                    {plan.ctaLabel}
                  </a>
                ) : (
                  <a
                    href="#"
                    className={`block w-full text-center py-3 rounded-xl font-semibold text-[15px] transition-all duration-200 mb-8 hover:scale-[1.02] shadow-sm ${plan.ctaClass}`}
                  >
                    {plan.ctaLabel}
                  </a>
                )}

                {/* Divider */}
                <div className="border-t mb-6 border-gray-100" />

                {/* Features */}
                <ul className="space-y-3">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckIcon white={false} />
                      <span className="text-[14px] leading-snug text-[#555]">{feat}</span>
                    </li>
                  ))}
                  {plan.notIncluded && plan.notIncluded.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 opacity-50">
                      <CrossIcon white={false} />
                      <span className="text-[14px] leading-snug text-[#555]">{feat}</span>
                    </li>
                  ))}
                </ul>

                {plan.note && (
                  <p className="text-[13px] mt-6 leading-relaxed text-[#777]">
                    {plan.note}
                  </p>
                )}
              </motion.div>
            )
          })}
        </div>

        {/* Bottom note */}
        <p className="text-center text-[13px] text-[#999] mt-10">
          All plans include a 14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  )
}
