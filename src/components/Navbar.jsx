import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const navLinks = [
  { label: 'Home', href: '#', dropdown: false },
  { label: 'Search', href: '#', dropdown: false },
  { label: 'Explore', href: '#features', dropdown: true },
  { label: 'Routes', href: '#', dropdown: true },
  { label: 'Pricing', href: '#pricing', dropdown: false },
  { label: 'About', href: '#testimonials', dropdown: false },
  { label: 'Alerts', href: '#', dropdown: true },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  // Detect scroll depth for nav contrast
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Active section highlight
  useEffect(() => {
    const ids = navLinks.map(l => l.href.slice(1))
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) setActiveSection(e.target.id)
        })
      },
      { threshold: 0.4 }
    )
    ids.forEach(id => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      {/* Desktop / Tablet Nav */}
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 hidden md:flex"
      >
        <div
          className={`flex items-center justify-between w-full max-w-6xl rounded-2xl px-6 py-3 transition-all duration-300 ${scrolled
            ? 'bg-white/90 backdrop-blur-xl shadow-md border border-white/60'
            : 'bg-white/75 backdrop-blur-lg border border-white/50'
            }`}
        >
          {/* Logo */}
          <a href="#" onClick={(e) => handleNavClick(e, '#')} className="flex items-center gap-2 shrink-0">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-[#111]">
              <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" transform="rotate(45 12 12)" />
            </svg>
            <span className="font-bold text-[17px] text-[#111] tracking-tight">flightpoints</span>
          </a>

          {/* Center links */}
          <nav className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1)
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative flex items-center gap-1 text-[14px] font-medium px-4 py-2 rounded-xl transition-all duration-200 ${isActive
                    ? 'text-[#142238] bg-[#f0f4f8]'
                    : 'text-[#666] hover:text-[#111] hover:bg-gray-50'
                    }`}
                >
                  {link.label}
                  {link.dropdown && (
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  )}
                  {isActive && (
                    <motion.div
                      layoutId="nav-dot"
                      className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#142238]"
                    />
                  )}
                </a>
              )
            })}
          </nav>

          {/* Right CTAs */}
          <div className="flex items-center">
            <a
              href="#"
              className="relative flex items-center py-1.5 pl-1.5 pr-5 rounded-full bg-white border border-gray-100 group shadow-sm transition-all hover:shadow hover:border-gray-200"
            >
              {/* Expanding circle background */}
              <span className="absolute left-1.5 top-1.5 bottom-1.5 w-[28px] rounded-full bg-[#142238] transition-all duration-[450ms] ease-[cubic-bezier(0.65,0,0.05,1)] group-hover:w-[calc(100%-12px)]" />

              {/* Arrow Icon */}
              <span className="relative z-10 flex items-center justify-center w-[28px] h-[28px] text-white">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-0.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>

              {/* Button text */}
              <span className="relative z-10 ml-2 text-[14px] font-bold text-[#111] transition-colors duration-[400ms] group-hover:text-white">
                Sign In
              </span>
            </a>
          </div>
        </div>
      </motion.header>

      {/* Mobile Nav — floating pill */}
      <motion.div
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="md:hidden fixed top-4 left-4 right-4 z-50"
      >
        <div className="bg-white/90 backdrop-blur-xl rounded-2xl px-5 py-3 shadow-lg border border-white/60 flex items-center justify-between">
          <a href="#" className="flex items-center gap-1.5">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-[#111]">
              <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" transform="rotate(45 12 12)" />
            </svg>
            <span className="font-bold text-[16px] text-[#111]">flightpoints</span>
          </a>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setMenuOpen(v => !v)}
              className="w-8 h-8 flex flex-col justify-center items-center gap-1.5 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              <span className={`block w-5 h-0.5 bg-[#333] rounded-full transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-5 h-0.5 bg-[#333] rounded-full transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-[#333] rounded-full transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="flex items-center justify-between px-5 py-3.5 text-[15px] font-medium text-[#444] hover:bg-gray-50 hover:text-[#111] transition-colors border-b border-gray-50"
              >
                {link.label}
                {link.dropdown && (
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                )}
              </a>
            ))}
            <div className="p-4 bg-gray-50/50">
              <a
                href="#"
                className="relative flex justify-center items-center py-2.5 pl-2 pr-6 rounded-full bg-white border border-gray-200 group shadow-sm transition-all hover:shadow hover:border-gray-300 w-full overflow-hidden"
              >
                <span className="absolute left-2 top-2 bottom-2 w-[30px] rounded-full bg-[#142238] transition-all duration-[450ms] ease-[cubic-bezier(0.65,0,0.05,1)] group-hover:w-[calc(100%-16px)]" />

                <span className="relative z-10 flex items-center justify-center w-[30px] h-[30px] text-white absolute left-2">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-0.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>

                <span className="relative z-10 text-[14px] font-bold text-[#111] transition-colors duration-[400ms] group-hover:text-white">
                  Sign In
                </span>
              </a>
            </div>
          </motion.div>
        )}
      </motion.div>
    </>
  )
}
