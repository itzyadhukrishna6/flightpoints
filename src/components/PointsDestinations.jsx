import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './PointsDestinations.css'

const destinations = [
  {
    id: 'dest1',
    city: 'Paris',
    country: 'France',
    image: 'https://res.cloudinary.com/dzrl60hnm/video/upload/v1776714227/y9_cycb5y.mp4',
    points: '45,000',
    type: 'Business Class',
    rotation: -5
  },
  {
    id: 'dest2',
    city: 'Tokyo',
    country: 'Japan',
    image: 'https://www.pexels.com/download/video/30975002/',
    points: '60,000',
    type: 'First Class',
    rotation: 5
  },
  {
    id: 'dest3',
    city: 'Maldives',
    country: 'Maldives',
    image: 'https://www.pexels.com/download/video/4730814/',
    points: '30,000',
    type: 'Economy',
    rotation: -3
  },
  {
    id: 'dest4',
    city: 'New York',
    country: 'USA',
    image: 'https://res.cloudinary.com/dzrl60hnm/video/upload/v1776705003/y6_dc0ul5.mp4',
    points: '55,000',
    type: 'Premium Economy',
    rotation: 2
  }
]

export default function PointsDestinations() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })

  return (
    <section className="py-24 px-4 bg-[#f8f9fb] overflow-hidden" ref={containerRef}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <p className="text-[13px] font-semibold text-[#3b82f6] uppercase tracking-widest mb-3">
            Inspiration
          </p>
          <h2 className="font-bold text-[#111] text-[36px] md:text-[48px] leading-[1.15] tracking-[-0.03em] mb-4">
            Where Will Your <span className="text-[#0066ff] font-light italic">Points</span> Take You?
          </h2>
          <p className="text-[#666] text-[17px] max-w-[500px] mx-auto leading-relaxed">
            Unlock exclusive rewards and travel the world with your accumulated loyalty points.
          </p>
        </motion.div>

        <div className="relative w-[100vw] left-1/2 -translate-x-1/2 overflow-hidden pt-8 pb-12 points-marquee-container">
          <div
            className="flex gap-6 pl-4 sm:pl-8"
            style={{
              width: 'max-content',
              animation: 'marquee 32s linear infinite',
              willChange: 'transform',
              transform: 'translateZ(0)',
            }}
          >
          {[...destinations, ...destinations].map((dest, i) => (
              <div
                key={`${dest.id}-${i}`}
                className="relative cursor-pointer w-[280px] sm:w-[320px] h-[340px] shrink-0 rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)] group"
                style={{ willChange: 'transform', transform: 'translateZ(0)' }}
              >
                {dest.image.endsWith('.mp4') || dest.image.includes('/video/') ? (
                  <video
                    src={dest.image}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload={i < 4 ? 'auto' : 'none'}
                    className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                ) : (
                  <img
                    src={dest.image}
                    alt={dest.city}
                    className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                )}

                {/* Dark gradient overlay for text readability */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/60 transition-colors duration-500 ease-out" />

                {/* Content overlay */}
                <div className="absolute inset-0 p-6 flex flex-col items-center justify-center text-center z-10">
                  <div className="transform translate-y-4 group-hover:-translate-y-2 transition-transform duration-500 ease-out">
                    <h3 className="font-bold text-[34px] text-white leading-tight mb-2 tracking-tight drop-shadow-md">{dest.city}</h3>
                    <p className="text-white/90 text-[15px] font-semibold uppercase tracking-widest drop-shadow">{dest.points} pts</p>
                  </div>

                  <div className="absolute bottom-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 ease-out">
                    <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30">
                      <span className="text-[12px] font-bold text-white shadow-sm">{dest.type}</span>
                    </div>
                  </div>
                </div>

                {/* Shimmer effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-20 points-shimmer-effect" />
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 flex justify-center"
        >
          <button className="bg-[#142238] text-white font-semibold text-[15px] px-8 py-3.5 rounded-2xl hover:bg-[#1e3352] transition-all duration-200 hover:scale-[1.03] hover:shadow-xl hover:shadow-[#142238]/20 flex items-center gap-2">
            Explore All Destinations <span className="text-[16px]">→</span>
          </button>
        </motion.div>

      </div>
    </section>
  )
}
