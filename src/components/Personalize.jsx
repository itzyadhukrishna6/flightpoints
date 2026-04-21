import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

function useReveal(delay = 0) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setTimeout(() => el.classList.add('visible'), delay); obs.disconnect() } },
      { threshold: 0.1 }
    )
    obs.observe(el); return () => obs.disconnect()
  }, [delay])
  return ref
}

const cards = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect width="28" height="28" rx="8" fill="#e8f0fe"/>
        <path d="M8 14h4l2-6 3 12 2-6h3" stroke="#4285f4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Personalize every detail',
    desc: 'Tailor your workspace with custom views, themes, and layouts that match your workflow.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect width="28" height="28" rx="8" fill="#fef3c7"/>
        <circle cx="10" cy="14" r="3" stroke="#f59e0b" strokeWidth="1.8"/>
        <circle cx="18" cy="14" r="3" stroke="#f59e0b" strokeWidth="1.8"/>
        <path d="M13 14h2" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Seamless integrations',
    desc: 'Connect with Stripe, Notion, Slack, Figma and 50+ other tools you already love.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect width="28" height="28" rx="8" fill="#d1fae5"/>
        <path d="M9 14l4 4 7-7" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Collaborate in realtime',
    desc: 'Invite clients or team members to share documents, feedback, and project status live.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect width="28" height="28" rx="8" fill="#ede9fe"/>
        <circle cx="14" cy="14" r="6" stroke="#7c3aed" strokeWidth="1.8"/>
        <path d="M14 8v2M14 18v2M8 14h2M18 14h2" stroke="#7c3aed" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Speaks your language',
    desc: 'Available in 20+ languages. Switch currency, date formats, and localization instantly.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect width="28" height="28" rx="8" fill="#fee2e2"/>
        <rect x="8" y="10" width="12" height="8" rx="2" stroke="#ef4444" strokeWidth="1.8"/>
        <path d="M11 10V9a3 3 0 016 0v1" stroke="#ef4444" strokeWidth="1.8"/>
      </svg>
    ),
    title: 'Bank-grade security',
    desc: 'Your data is encrypted end-to-end. SOC 2 compliant with automatic backups.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect width="28" height="28" rx="8" fill="#e0f2fe"/>
        <path d="M9 12h10M9 16h7" stroke="#0ea5e9" strokeWidth="1.8" strokeLinecap="round"/>
        <rect x="7" y="8" width="14" height="12" rx="2" stroke="#0ea5e9" strokeWidth="1.8"/>
      </svg>
    ),
    title: 'View things your way',
    desc: 'List, board, calendar, or timeline — switch views based on your preferred work style.',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } }
}
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }
}

export default function Personalize() {
  const titleRef = useReveal(0)

  return (
    <section id="integrations" className="py-24 px-4 bg-[#f8f9fb]">
      <div className="max-w-6xl mx-auto">
        <div ref={titleRef} className="reveal text-center mb-14">
          <p className="text-[13px] font-semibold text-[#142238] uppercase tracking-widest mb-3">Built for freelancers</p>
          <h2 className="font-bold text-[#111] text-[36px] md:text-[48px] leading-[1.15] tracking-[-0.03em] mb-4">
            Personalize every detail
          </h2>
          <p className="text-[#666] text-[17px] max-w-[440px] mx-auto">
            A workspace that adapts to you — not the other way around.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {cards.map((card, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all duration-300 group"
            >
              <div className="mb-5 group-hover:scale-110 transition-transform duration-300 w-fit">
                {card.icon}
              </div>
              <h3 className="font-bold text-[#111] text-[17px] mb-2">{card.title}</h3>
              <p className="text-[#777] text-[14px] leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
