import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Hero.css'

/* ─── Icons ─────────────────────────────────── */
const IconDeparture = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 2L11 13" /><path d="M22 2L15 22l-4-9-9-4 22-7z" />
  </svg>
)
const IconArrival = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 17h18M8.5 13.5l2 3.5 5-11-9 3z" />
  </svg>
)
const IconSwap = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4" />
  </svg>
)
const IconCalendar = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
)
const IconSearch = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
  </svg>
)
const IconBolt = () => (
  <svg width="9" height="11" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="13,2 3,14 12,14 11,22 21,10 12,10" />
  </svg>
)

/* ═══════════════════════════════════════════════
   3D SLIDE TOGGLE  (butter-smooth — CSS-only transitions)
═══════════════════════════════════════════════ */
function SlideToggle3D({ options, active, onChange }) {
  const activeIdx = options.findIndex(o => o.key === active)

  return (
    <div className="slide-toggle-3d-wrap">
      <div className="slide-toggle-3d-track">

        {/* ── Pill: only translateX is animated, GPU-composited ── */}
        <div
          className="slide-toggle-3d-pill"
          style={{ transform: `translateX(${activeIdx * 100}%)` }}
        >
          <div className="slide-toggle-pill-shine" />
          <div className="slide-toggle-pill-edge" />
          <div className="slide-toggle-pill-glow" />
        </div>

        {/* ── Buttons: all styling via CSS classes, zero JS overhead ── */}
        {options.map((opt) => {
          const isActive = opt.key === active
          return (
            <button
              key={opt.key}
              className={`slide-toggle-3d-btn${isActive ? ' is-active' : ''}`}
              onClick={() => onChange(opt.key)}
            >
              <span className="slide-toggle-icon">{opt.icon}</span>
              <span className="slide-toggle-label">{opt.label}</span>
            </button>
          )
        })}
      </div>

      {/* ── Underline dot: CSS transform only ── */}
      <div
        className="slide-toggle-underline"
        style={{ left: `calc(${activeIdx * 50}% + 50% - 16px)` }}
      />
    </div>
  )
}

/* ═══════════════════════════════════════════════
   FLIGHT BOOKING BOX — fully responsive
═══════════════════════════════════════════════ */
function FlightBookingBox() {
  const [tab, setTab] = useState('flights')
  const [departure, setDeparture] = useState('')
  const [arrival, setArrival] = useState('')
  const [date, setDate] = useState('')
  const [liveSearch, setLiveSearch] = useState(false)
  const [swapRotate, setSwapRotate] = useState(false)
  const [advFilter, setAdvFilter] = useState(false)
  const [dayRange, setDayRange] = useState(null)

  const handleSwap = () => {
    setSwapRotate(v => !v)
    const tmp = departure; setDeparture(arrival); setArrival(tmp)
  }

  const dayChips = ['± 1 Day', '± 3 Days', '± 7 Days']

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.45, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="w-full"
    >
      {/* ── 3D Slide Toggle ── */}
      <div className="flex justify-center mb-6">
        <SlideToggle3D
          options={[{ key: 'flights', label: 'Flights', icon: '✈️' }, { key: 'programs', label: 'Programs', icon: '⭐' }]}
          active={tab}
          onChange={setTab}
        />
      </div>

      {/* ─── CARD ────────────────────────────────── */}
      <div className="bg-white rounded-3xl shadow-xl shadow-black/10 border border-gray-100
                      p-4 sm:p-5 sm:rounded-2xl">

        <AnimatePresence mode="wait">
          {tab === 'flights' && (
            <motion.div
              key="flights-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* ══════════════════════════
                  MOBILE LAYOUT  (< sm)
              ══════════════════════════ */}
              <div className="flex flex-col gap-0 sm:hidden">

                {/* Live Search row */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={() => setLiveSearch(v => !v)}
                      role="switch" aria-checked={liveSearch}
                      className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${liveSearch ? 'bg-[#3b82f6]' : 'bg-gray-300'
                        }`}
                    >
                      <motion.div
                        layout transition={{ type: 'spring', stiffness: 500, damping: 36 }}
                        className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md"
                        style={{ left: liveSearch ? 'calc(100% - 22px)' : '2px' }}
                      />
                    </button>
                    <span className="text-[15px] font-semibold text-[#1a2e4a]">Live Search</span>
                  </div>
                  <div className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${liveSearch ? 'bg-[#3b82f6] border-[#3b82f6]' : 'bg-white border-gray-300'
                    }`} />
                </div>

                {/* Stacked fields with floating swap */}
                <div className="relative">
                  {/* Departure */}
                  <label className="sr-only">Departure</label>
                  <div className="flex items-center bg-[#f3f6f9] rounded-t-2xl rounded-b-none
                            px-4 py-4 gap-3 border border-b-0 border-gray-200 focus-within:border-blue-400 transition-colors">
                    <span className="text-[#6b8aad] shrink-0"><IconDeparture /></span>
                    <input type="text" value={departure} onChange={e => setDeparture(e.target.value)}
                      placeholder="Choose Departure"
                      className="bg-transparent text-[15px] text-[#222] placeholder-[#9ab0c8] font-medium outline-none flex-1" />
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-gray-200" />

                  {/* Arrival — right-padded to clear swap btn */}
                  <label className="sr-only">Arrival</label>
                  <div className="flex items-center bg-[#f3f6f9] rounded-none pr-16
                            px-4 py-4 gap-3 border-x border-gray-200 focus-within:border-blue-400 transition-colors">
                    <span className="text-[#6b8aad] shrink-0"><IconArrival /></span>
                    <input type="text" value={arrival} onChange={e => setArrival(e.target.value)}
                      placeholder="Choose Arrival"
                      className="bg-transparent text-[15px] text-[#222] placeholder-[#9ab0c8] font-medium outline-none flex-1" />
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-gray-200" />

                  {/* Date */}
                  <label className="sr-only">Departure Date</label>
                  <div className="relative flex items-center bg-[#f3f6f9] rounded-t-none rounded-b-2xl
                            px-4 py-4 gap-3 border border-t-0 border-gray-200 focus-within:border-blue-400 transition-colors">
                    <span className="text-[#6b8aad] shrink-0"><IconCalendar /></span>
                    <input type="date" value={date} onChange={e => setDate(e.target.value)}
                      className={`bg-transparent text-[15px] font-medium outline-none flex-1 [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute ${!date ? 'text-transparent' : 'text-[#222]'}`} />
                    {!date && (
                      <span className="absolute left-14 text-[15px] text-[#9ab0c8] font-medium pointer-events-none">
                        Departure Date
                      </span>
                    )}
                  </div>

                  {/* ── Floating swap button ── right side, between departure & arrival */}
                  <button
                    onClick={handleSwap}
                    title="Swap departure and arrival"
                    className="absolute right-4 top-[calc(33.33%)] -translate-y-1/2 z-20
                         w-11 h-11 rounded-full bg-white border-2 border-gray-200 shadow-lg
                         flex items-center justify-center text-[#4a7fc1]
                         hover:border-blue-400 hover:bg-blue-50 hover:scale-110
                         active:scale-95 transition-all duration-200"
                  >
                    <motion.div
                      animate={{ rotate: swapRotate ? 180 : 0 }}
                      transition={{ duration: 0.35, type: 'spring', stiffness: 280 }}
                    >
                      <IconSwap />
                    </motion.div>
                  </button>
                </div>

                {/* Day-range chips (horizontally scrollable) */}
                <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-0.5"
                  style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                  {dayChips.map(r => (
                    <button key={r} onClick={() => setDayRange(dayRange === r ? null : r)}
                      className={`shrink-0 px-4 py-2 rounded-full border text-[13px] font-semibold
                            whitespace-nowrap transition-all duration-200 ${dayRange === r
                          ? 'bg-[#142238] text-white border-[#142238] shadow-sm'
                          : 'bg-white text-[#555] border-gray-300 hover:border-blue-400 hover:text-blue-600'
                        }`}>
                      {r}
                    </button>
                  ))}
                  {/* PRO chip */}
                  <div className="shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-full
                            border border-gray-300 bg-white text-[13px] font-semibold text-[#888] whitespace-nowrap">
                    <span className="flex items-center gap-0.5 bg-[#111] text-white text-[10px]
                               font-black px-1.5 py-0.5 rounded-md leading-none">
                      <IconBolt /> PRO
                    </span>
                    14 Day to 18
                  </div>
                </div>

                {/* Get Pro + Advance Filter row */}
                <div className="flex items-center gap-4 mt-3.5">
                  <button className="flex items-center gap-1.5 bg-[#111] text-white text-[12px] font-black
                               px-3 py-1.5 rounded-xl hover:bg-[#333] active:bg-black transition-colors shadow-sm">
                    <IconBolt /> Get Pro
                  </button>
                  <button onClick={() => setAdvFilter(v => !v)}
                    className="flex items-center gap-1.5 text-[#3b82f6] text-[14px] font-bold
                         hover:text-[#2563eb] transition-colors">
                    Advance Filter
                    <motion.svg
                      animate={{ rotate: advFilter ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      width="13" height="13" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 15l-6-6-6 6" />
                    </motion.svg>
                  </button>
                </div>

                {/* Advance Filter panel */}
                <AnimatePresence>
                  {advFilter && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28 }}
                      className="overflow-hidden">
                      <div className="mt-3 p-3 bg-[#f3f6f9] rounded-xl text-[13px] text-[#888] text-center border border-gray-200">
                        🔧 Advanced filters — coming soon
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Search Flights — full width — only for flights tab */}
                <button className="search-btn-3d search-btn-3d--full" style={{ marginTop: '16px' }}>
                  <span className="search-btn-shine" />
                  <span className="search-btn-edge" />
                  <IconSearch />
                  Search Flights
                </button>
              </div>

              {/* ══════════════════════════
                  DESKTOP LAYOUT  (≥ sm)
              ══════════════════════════ */}
              <div className="hidden sm:grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_auto] items-end gap-3">

                {/* Departure */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-semibold text-[#1e3352] px-1">Departure</label>
                  <div className="flex items-center bg-[#f3f6f9] rounded-xl px-4 py-3 gap-2.5
                            border border-transparent hover:border-blue-200 focus-within:border-blue-400 transition-colors">
                    <span className="text-[#6b8aad] shrink-0"><IconDeparture /></span>
                    <input type="text" value={departure} onChange={e => setDeparture(e.target.value)}
                      placeholder="Choose Departure"
                      className="bg-transparent text-[14px] text-[#222] placeholder-[#aab8c8] font-medium outline-none w-full min-w-0" />
                  </div>
                </div>

                {/* Swap */}
                <div className="flex items-end">
                  <button onClick={handleSwap}
                    className="mb-0.5 w-9 h-9 rounded-full bg-[#e8f0fa] hover:bg-[#d0e2f4] border border-blue-100
                         flex items-center justify-center text-[#4a7fc1] transition-all duration-200
                         hover:scale-110 hover:shadow-sm">
                    <motion.div animate={{ rotate: swapRotate ? 180 : 0 }}
                      transition={{ duration: 0.3, type: 'spring', stiffness: 300 }}>
                      <IconSwap />
                    </motion.div>
                  </button>
                </div>

                {/* Arrival */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-semibold text-[#1e3352] px-1">Arrival</label>
                  <div className="flex items-center bg-[#f3f6f9] rounded-xl px-4 py-3 gap-2.5
                            border border-transparent hover:border-blue-200 focus-within:border-blue-400 transition-colors">
                    <span className="text-[#6b8aad] shrink-0"><IconArrival /></span>
                    <input type="text" value={arrival} onChange={e => setArrival(e.target.value)}
                      placeholder="Choose Arrival"
                      className="bg-transparent text-[14px] text-[#222] placeholder-[#aab8c8] font-medium outline-none w-full min-w-0" />
                  </div>
                </div>

                {/* Divider */}
                <div className="w-px h-10 bg-gray-200 self-end mb-0.5" />

                {/* Date */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-semibold text-[#1e3352] px-1">Departure Date</label>
                  <div className="relative flex items-center bg-[#f3f6f9] rounded-xl px-4 py-3 gap-2.5
                            border border-transparent hover:border-blue-200 focus-within:border-blue-400 transition-colors">
                    <span className="text-[#6b8aad] shrink-0"><IconCalendar /></span>
                    <input type="date" value={date} onChange={e => setDate(e.target.value)}
                      className={`bg-transparent text-[14px] font-medium outline-none w-full min-w-0 [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute ${!date ? 'text-transparent' : 'text-[#222]'}`} />
                    {!date && (
                      <span className="absolute left-11 text-[14px] text-[#aab8c8] font-medium pointer-events-none">
                        Departure Date
                      </span>
                    )}
                  </div>
                </div>

                {/* Live Search */}
                <div className="flex flex-col gap-1.5 items-center">
                  <label className="text-[12px] font-semibold text-[#1e3352] whitespace-nowrap">Live Search</label>
                  <div className="flex items-center h-[46px]">
                    <button onClick={() => setLiveSearch(v => !v)}
                      role="switch" aria-checked={liveSearch}
                      className={`relative w-10 h-5 rounded-full transition-colors duration-300 ${liveSearch ? 'bg-[#3b82f6]' : 'bg-gray-300'}`}>
                      <motion.div layout transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                        className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm"
                        style={{ left: liveSearch ? 'calc(100% - 18px)' : '2px' }} />
                    </button>
                  </div>
                </div>

                {/* Search */}
                <div className="flex flex-col gap-1.5">
                  <div className="h-5" />
                  <button className="search-btn-3d">
                    <span className="search-btn-shine" />
                    <span className="search-btn-edge" />
                    <IconSearch />
                    Search
                  </button>
                </div>
              </div>

              {/* Benefit bullets — Flights tab */}
              <div className="hidden sm:grid grid-cols-3 gap-3 mt-5 pt-4 border-t border-gray-100">
                {[
                  'Get up to 60–80% better value from your miles',
                  'Monitor routes 24/7 with unlimited alerts',
                  'Real-time award availability across 25+ programs',
                ].map((text) => (
                  <div key={text} className="flex items-start gap-2.5">
                    <div className="shrink-0 w-5 h-5 rounded-full bg-[#3b82f6] flex items-center justify-center mt-0.5">
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="text-[13px] text-[#555] leading-snug">{text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* PROGRAMS PANEL */}
          {tab === 'programs' && (
            <motion.div
              key="programs-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Desktop row */}
              <div className="hidden sm:grid grid-cols-[1fr_1fr_auto_1fr_auto] items-end gap-3">
                {/* Mileage Program */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-semibold text-[#1e3352] px-1">Mileage Program</label>
                  <div className="flex items-center bg-[#f3f6f9] rounded-xl px-4 py-3 gap-2.5 border border-transparent hover:border-blue-200 focus-within:border-blue-400 transition-colors">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b8aad" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></svg>
                    <input type="text" placeholder="Mileage Programs" className="bg-transparent text-[14px] text-[#222] placeholder-[#aab8c8] font-medium outline-none w-full min-w-0" />
                  </div>
                </div>
                {/* From Region */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-semibold text-[#1e3352] px-1">From Region</label>
                  <div className="flex items-center bg-[#f3f6f9] rounded-xl px-4 py-3 gap-2.5 border border-transparent hover:border-blue-200 focus-within:border-blue-400 transition-colors">
                    <span className="text-[#6b8aad] shrink-0"><IconDeparture /></span>
                    <input type="text" placeholder="Anywhere" className="bg-transparent text-[14px] text-[#222] placeholder-[#aab8c8] font-medium outline-none w-full min-w-0" />
                  </div>
                </div>
                {/* Swap */}
                <div className="flex items-end">
                  <div className="mb-0.5 w-9 h-9 rounded-full bg-[#e8f0fa] border border-blue-100 flex items-center justify-center text-[#4a7fc1]">
                    <IconSwap />
                  </div>
                </div>
                {/* To Region */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-semibold text-[#1e3352] px-1">To Region</label>
                  <div className="flex items-center bg-[#f3f6f9] rounded-xl px-4 py-3 gap-2.5 border border-transparent hover:border-blue-200 focus-within:border-blue-400 transition-colors">
                    <span className="text-[#6b8aad] shrink-0"><IconArrival /></span>
                    <input type="text" placeholder="Anywhere" className="bg-transparent text-[14px] text-[#222] placeholder-[#aab8c8] font-medium outline-none w-full min-w-0" />
                  </div>
                </div>
                {/* Search Button */}
                <div className="flex flex-col gap-1.5">
                  <div className="h-5" />
                  <button className="search-btn-3d">
                    <span className="search-btn-shine" />
                    <span className="search-btn-edge" />
                    <IconSearch />
                    Search
                  </button>
                </div>
              </div>

              {/* Mobile stack */}
              <div className="flex flex-col gap-3 sm:hidden">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-semibold text-[#1e3352] px-1">Mileage Program</label>
                  <div className="flex items-center bg-[#f3f6f9] rounded-xl px-4 py-3 gap-2.5 border border-gray-200">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b8aad" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></svg>
                    <input type="text" placeholder="Mileage Programs" className="bg-transparent text-[15px] text-[#222] placeholder-[#9ab0c8] font-medium outline-none flex-1" />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-semibold text-[#1e3352] px-1">From Region</label>
                  <div className="flex items-center bg-[#f3f6f9] rounded-xl px-4 py-3 gap-2.5 border border-gray-200">
                    <span className="text-[#6b8aad] shrink-0"><IconDeparture /></span>
                    <input type="text" placeholder="Anywhere" className="bg-transparent text-[15px] text-[#222] placeholder-[#9ab0c8] font-medium outline-none flex-1" />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-semibold text-[#1e3352] px-1">To Region</label>
                  <div className="flex items-center bg-[#f3f6f9] rounded-xl px-4 py-3 gap-2.5 border border-gray-200">
                    <span className="text-[#6b8aad] shrink-0"><IconArrival /></span>
                    <input type="text" placeholder="Anywhere" className="bg-transparent text-[15px] text-[#222] placeholder-[#9ab0c8] font-medium outline-none flex-1" />
                  </div>
                </div>
                <button className="search-btn-3d search-btn-3d--full">
                  <span className="search-btn-shine" />
                  <span className="search-btn-edge" />
                  <IconSearch />
                  Search
                </button>
              </div>

              {/* 3 Benefit bullets */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5 pt-4 border-t border-gray-100">
                {[
                  'Get up to 60\u201380% better value from your miles',
                  'Monitor routes 24/7 with unlimited alerts',
                  'Real-time award availability across 25+ programs',
                ].map((text) => (
                  <div key={text} className="flex items-start gap-2.5">
                    <div className="shrink-0 w-5 h-5 rounded-full bg-[#3b82f6] flex items-center justify-center mt-0.5">
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="text-[13px] text-[#555] leading-snug">{text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}


/* ═══════════════════════════════════════════════
   HERO
═══════════════════════════════════════════════ */
export default function Hero() {
  return (
    <section className="relative hero-gradient min-h-screen flex flex-col items-center justify-center
                        overflow-hidden pt-28 pb-16 px-4">

      {/* Ambient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[20%]  w-[600px] h-[600px] rounded-full bg-blue-200/30 blur-[80px]" />
        <div className="absolute top-[10%]  right-[15%] w-[400px] h-[400px] rounded-full bg-sky-200/20  blur-[60px]" />
        <div className="absolute bottom-0   left-[40%]  w-[500px] h-[300px] rounded-full bg-blue-100/20 blur-[80px]" />
      </div>

      {/* Badge */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 badge-gradient inline-flex items-center gap-2 px-5 py-2
                   rounded-full mb-7 border border-blue-200/60">
        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
        <span className="text-[13px] font-semibold text-[#142238]">25+ award programs</span>
      </motion.div>

      {/* Headline */}
      <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 text-center font-bold text-[#111] leading-[1.08] tracking-[-0.04em]
                   text-[40px] sm:text-[54px] md:text-[64px] lg:text-[72px] max-w-[820px] mb-5">
        Turn Your Points into <span className="text-[#0066ff] font-light italic">Flights Anywhere</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.28, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 text-center text-[16px] md:text-[18px] text-[#555]
                   max-w-[500px] leading-[1.65] mb-8">
        Discover the best award flights across multiple airlines and loyalty programs in seconds.
      </motion.p>



      {/* ─── FLIGHT BOOKING BOX ─── */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 0.38, duration: 0.6 }}
        className="relative z-10 w-full max-w-4xl mb-10 px-2">
        <FlightBookingBox />
      </motion.div>

      {/* Social proof */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 0.52, duration: 0.6 }}
        className="relative z-10 flex items-center gap-3 mb-12">
        <div className="flex -space-x-2">
          {[12, 32, 47, 51, 65].map((id, i) => (
            <img
              key={i}
              src={`https://i.pravatar.cc/150?img=${id}`}
              alt="User"
              className="w-7 h-7 rounded-full border-2 border-white object-cover shadow-sm"
            />
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map(i => (
              <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="#f59e0b">
                <path d="M6 .7l1.5 4.4H12l-3.7 2.7 1.4 4.4L6 9.6 2.3 12.2l1.4-4.4L0 5.1h4.5z" />
              </svg>
            ))}
          </div>
          <span className="text-[13px] font-medium text-[#555]">
            Loved by <strong className="text-[#111]">7,000+</strong>
            travellers
          </span>
        </div>
      </motion.div>


    </section>
  )
}
