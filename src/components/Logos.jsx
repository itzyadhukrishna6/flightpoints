import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const logos = [
  { name: 'Emirates', color: '#D71921' },
  { name: 'Qatar Airways', color: '#5C0D34' },
  { name: 'Singapore Airlines', color: '#F4B400' },
  { name: 'Lufthansa', color: '#05164D' },
  { name: 'British Airways', color: '#075AAA' },
  { name: 'Air France', color: '#002157' },
  { name: 'Etihad Airways', color: '#BD8B13' },
  { name: 'Turkish Airlines', color: '#C8102E' },
  { name: 'Delta Air Lines', color: '#C8102E' },
  { name: 'United Airlines', color: '#002244' },
]

const doubled = [...logos, ...logos]

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.disconnect() } },
      { threshold: 0.15 }
    )
    obs.observe(el); return () => obs.disconnect()
  }, [])
  return ref
}

export default function Logos() {
  const ref = useReveal()

  return (
    <section className="py-14 bg-white overflow-hidden border-y border-gray-100">
      <div ref={ref} className="reveal text-center mb-9">
        <p className="text-[13px] font-semibold text-[#aaa] uppercase tracking-[0.18em]">
          Track Award Seats from Top Global Airlines
        </p>
      </div>

      {/* Marquee track */}
      <div className="relative overflow-hidden">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Scrolling row */}
        <div className="flex items-center gap-14 animate-marquee w-max will-change-transform">
          {doubled.map((logo, i) => (
            <div
              key={i}
              className="flex items-center gap-2.5 shrink-0 opacity-35 hover:opacity-60 transition-opacity duration-300 cursor-default select-none"
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: logo.color }}
              />
              <span
                className="font-bold text-[17px] text-[#111] tracking-tight whitespace-nowrap"
                style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
              >
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
