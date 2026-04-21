import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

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

const testimonials = [
  {
    quote: "What I love most about Flightpoints is the live data. No outdated results — just real award availability exactly when I need it.",
    name: "Michael Smith",
    title: "Frequent Traveler",
    avatarImg: "https://i.pravatar.cc/150?img=11",
  },
  {
    quote: "Searching across multiple loyalty programs at once makes a huge difference. Flightpoints helps me find better redemptions I would have missed otherwise.",
    name: "Daniel R",
    title: "Digital Nomad",
    avatarImg: "https://i.pravatar.cc/150?img=12",
  },
  {
    quote: "Flightpoints completely changed how I book award flights. Faster searches, instant alerts, and smarter results all in one place.",
    name: "Sarah Kim",
    title: "Points & Miles Enthusiast",
    avatarImg: "https://i.pravatar.cc/150?img=5",
  },
  {
    quote: "Flightpoints saves me hours of searching. Instead of checking airline sites one by one, I can see award availability instantly and book faster.",
    name: "Priya Nair",
    title: "Frequent Flyer",
    avatarImg: "https://i.pravatar.cc/150?img=9",
  },
  {
    quote: "Flightpoints helped me use fewer points for the same flight. Filters and real-time search make finding the best option easy.",
    name: "James Walker",
    title: "Travel Enthusiast",
    avatarImg: "https://i.pravatar.cc/150?img=15",
  },
]

function StarRating() {
  return (
    <div className="flex gap-1 mb-6">
      {[1, 2, 3, 4, 5].map(i => (
        <svg key={i} width="18" height="18" viewBox="0 0 18 18" fill="#f59e0b">
          <path d="M9 1l2.2 6.6H18l-5.6 4 2.2 6.6L9 14.3l-5.6 3.9 2.2-6.6L0 7.6h6.8z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const titleRef = useReveal()

  return (
    <section id="testimonials" className="py-24 px-4 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div ref={titleRef} className="reveal text-center mb-16">
          <p className="text-[13px] font-semibold text-[#142238] uppercase tracking-widest mb-3">Loved by travelers</p>
          <h2 className="font-bold text-[#111] text-[36px] md:text-[48px] leading-[1.15] tracking-[-0.03em] mb-4">
            Don't take our word for it
          </h2>
          <p className="text-[#666] text-[17px] max-w-md mx-auto">
            Join thousands of frequent flyers who've made Flightpoints their go-to companion.
          </p>
        </div>

        {/* Featured large testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-[#f8f9fb] rounded-3xl p-10 md:p-16 mb-8 text-center max-w-4xl mx-auto border border-gray-100"
        >
          <StarRating />
          <blockquote className="text-[#111] text-[22px] md:text-[28px] font-medium leading-[1.45] tracking-[-0.01em] mb-8">
            "{testimonials[0].quote}"
          </blockquote>
          <div className="flex items-center justify-center gap-3">
            <img src={testimonials[0].avatarImg} alt={testimonials[0].name} className="w-10 h-10 rounded-full object-cover" />
            <div className="text-left">
              <p className="font-semibold text-[#111] text-[15px]">{testimonials[0].name}</p>
              <p className="text-[#888] text-[13px]">{testimonials[0].title}</p>
            </div>
          </div>
        </motion.div>

        {/* Two smaller testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {testimonials.slice(1).map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-[#f8f9fb] rounded-2xl p-8 border border-gray-100"
            >
              <StarRating />
              <blockquote className="text-[#333] text-[16px] leading-relaxed mb-6">
                "{t.quote}"
              </blockquote>
              <div className="flex items-center gap-3">
                <img src={t.avatarImg} alt={t.name} className="w-9 h-9 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-[#111] text-[14px]">{t.name}</p>
                  <p className="text-[#888] text-[12px]">{t.title}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
