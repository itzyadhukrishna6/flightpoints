import { motion } from 'framer-motion'

export default function WelcomeNote() {
  return (
    <section className="py-24 px-4 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-14 lg:gap-20">

          {/* Left: text content */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 text-center lg:text-left max-w-lg"
          >
            <div className="inline-flex items-center gap-2 badge-gradient px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-[#142238]" />
              <span className="text-[13px] font-medium text-[#142238]">Origins of Flight</span>
            </div>
            <h2 className="font-bold text-[#111] text-[36px] md:text-[48px] leading-[1.15] tracking-[-0.03em] mb-5">
              Journey of Aviation<br />
              <span className="italic font-light text-[#0066ff]">Past to Present</span>
            </h2>
            <p className="text-[#666] text-[17px] leading-relaxed mb-8">
              Aviation has evolved from early flying experiments to advanced aircraft using modern technologies that improve speed, safety, and efficiency.
            </p>

            <ul className="space-y-4 mb-10 text-left">
              {[
                { icon: '✦', text: 'Early flight experiments led to the first powered flight by the Wright brothers in 1903.' },
                { icon: '✦', text: 'Development of jet engines and commercial aircraft revolutionized global air travel.' },
                { icon: '✦', text: 'Modern aviation uses technologies like GPS navigation, automation, and advanced materials.' },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-[#142238] text-[14px] mt-0.5 shrink-0">{item.icon}</span>
                  <span className="text-[15px] text-[#444] leading-snug">{item.text}</span>
                </li>
              ))}
            </ul>

            <a
              href="#"
              className="inline-flex items-center gap-2 bg-[#142238] text-white font-semibold text-[15px]
                         px-7 py-3.5 rounded-xl hover:bg-[#1e3352] transition-all duration-200 hover:scale-[1.02]"
            >
              Read More
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </motion.div>

          {/* Right: Video presentation */}
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 w-full flex justify-center lg:justify-end relative"
          >
            <div className="relative w-full max-w-[520px] rounded-3xl overflow-hidden mockup-shadow border border-[#142238]/10 bg-gray-100/50 aspect-video lg:aspect-[4/3] flex items-center justify-center">
              {/* Note: User should replace src with the actual video URL */}
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
                src="https://www.pexels.com/download/video/32513690/"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
