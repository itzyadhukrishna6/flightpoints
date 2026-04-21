import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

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

const faqs = [
  {
    q: 'What is Flightpoints? How does it work?',
    a: 'Flightpoints is a powerful search engine designed to help you find the best award flights using your frequent flyer miles and credit card points. Simply enter your origin, destination, and dates, and we scan dozens of airline programs to show you available flights and the exact number of points required.',
  },
  {
    q: 'Which airlines and loyalty programs does Flightpoints support?',
    a: 'We support over 100 major airlines across all three major alliances (Oneworld, SkyTeam, Star Alliance), as well as major credit card transferable points programs including Chase Ultimate Rewards, Amex Membership Rewards, Citi ThankYou, and Capital One Miles.',
  },
  {
    q: 'Does Flightpoints show real-time award availability?',
    a: 'Yes, our systems constantly scan real-time availability directly from airline databases, ensuring the award flights you see are currently bookable.',
  },
  {
    q: 'Can Flightpoints help me find the lowest points price?',
    a: 'Absolutely. We allow you to compare award pricing across multiple loyalty programs simultaneously, highlighting the lowest available point redemptions and helping you avoid programs with high fuel surcharges.',
  },
  {
    q: 'Can I compare Economy, Business, and First Class seats?',
    a: 'Yes! You can filter and compare award availability across all cabin classes. We make it easy to see if a small points upgrade can get you into a premium cabin.',
  },
  {
    q: 'Can Flightpoints find last-minute award flights?',
    a: 'Yes, airlines often release unsold premium cabin seats to partners at the last minute. Flightpoints is an excellent tool for tracking down these last-minute award availabilities.',
  },
]

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className={`rounded-2xl border transition-all duration-300 overflow-hidden ${open
        ? 'bg-white border-blue-200 shadow-md shadow-blue-100/50'
        : 'bg-white border-gray-100 hover:border-gray-200 hover:shadow-sm'
        }`}
    >
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
      >
        <span className={`text-[15px] font-semibold leading-snug transition-colors duration-200 ${open ? 'text-[#142238]' : 'text-[#111]'}`}>
          {faq.q}
        </span>
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors duration-200 ${open ? 'bg-[#142238] text-white' : 'bg-gray-100 text-[#555]'
            }`}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-[14px] text-[#666] leading-relaxed border-t border-gray-50 pt-3">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const titleRef = useReveal()

  return (
    <section id="faq" className="py-24 px-4 bg-[#f8f9fb]">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div ref={titleRef} className="reveal text-center mb-14">
          <p className="text-[13px] font-semibold text-[#142238] uppercase tracking-widest mb-3">FAQ</p>
          <h2 className="font-bold text-[#111] text-[36px] md:text-[48px] leading-[1.15] tracking-[-0.03em] mb-4">
            Frequently asked questions
          </h2>
          <p className="text-[#666] text-[17px] max-w-[420px] mx-auto">
            Find quick answers about award flights, availability tracking, and using points and miles with {' '}
            <a href="#" className="text-[#142238] font-semibold hover:underline">Flightpoints</a>
          </p>
        </div>

        {/* FAQ accordion */}
        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center bg-white rounded-3xl border border-gray-100 p-8 shadow-sm"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#142238] flex items-center justify-center mx-auto mb-4">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
          </div>
          <h3 className="font-bold text-[#111] text-[20px] mb-2">Still have questions?</h3>
          <p className="text-[#666] text-[14px] mb-5">Our support team is available 24/7 and typically responds within minutes.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="#" className="bg-[#142238] text-white font-semibold text-[14px] px-6 py-3 rounded-xl hover:bg-[#1e3352] transition-all duration-200 hover:shadow-lg hover:scale-[1.02]">
              Contact support
            </a>
            <a href="#" className="text-[#555] font-medium text-[14px] px-6 py-3 rounded-xl border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all duration-200">
              Browse docs →
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
