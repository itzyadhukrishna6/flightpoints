import { motion } from 'framer-motion'
import { PlaneTakeoff, PlaneLanding, Calendar, ArrowUpDown, Zap, CalendarDays, Filter, Star, LayoutGrid } from 'lucide-react'

// the SVG components
function AppleIcon(props) {
  return (
    <svg viewBox="0 0 384 512" fill="currentColor" {...props}>
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.3 48.6-.8 90.4-91.2 103.2-125.9-44.1-22.3-61.9-49.4-62.3-84.7zm-86.3-214.3c23.6-28.8 33.7-54.8 24.3-81.4-23.4 3-51.5 16.7-68.5 35.5-16.1 18-29.3 44.8-25.2 71.9 26.2 3.3 49.3-11.4 69.4-26z" />
    </svg>
  )
}

function GooglePlayIcon(props) {
  return (
    <svg viewBox="0 0 512 512" fill="currentColor" {...props}>
      <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
    </svg>
  )
}

function FeatureBox({ icon, title, desc }) {
  return (
    <div className="bg-white border border-gray-100/80 rounded-[20px] p-5 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.03)] hover:shadow-md transition duration-300">
      <div className="w-8 h-8 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-3">
        {icon}
      </div>
      <h3 className="text-gray-900 font-semibold text-[14px] mb-1">{title}</h3>
      <p className="text-gray-500 text-[13px] leading-relaxed">{desc}</p>
    </div>
  )
}

export default function Devices() {
  return (
    <section id="mobile-app" className="py-12 md:py-16 px-4 bg-[#eef4fe] overflow-hidden">
      <div className="max-w-5xl mx-auto bg-white rounded-[2rem] p-4 flex flex-col md:flex-row gap-8 shadow-sm">

        <div className="md:w-[40%] flex justify-center items-center rounded-[1.5rem] bg-[#ffffff] overflow-hidden">
          {/* Background video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            src="https://res.cloudinary.com/dzrl60hnm/video/upload/v1776801646/lpt_vkckef.mp4"
            className="w-full h-auto object-contain pointer-events-none scale-[1.01]"
          />
        </div>

        {/* Right Side: Content */}
        <div className="md:w-[60%] p-6 lg:py-12 lg:px-10 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center rounded-full bg-gray-50 p-1.5 pr-4 mb-6 shadow-sm border border-gray-100">
              <div className="flex -space-x-2 mr-3">
                <img src="https://i.pravatar.cc/100?img=5" className="w-6 h-6 rounded-full border-2 border-white object-cover" alt="user" />
                <img src="https://i.pravatar.cc/100?img=6" className="w-6 h-6 rounded-full border-2 border-white object-cover" alt="user" />
                <img src="https://i.pravatar.cc/100?img=7" className="w-6 h-6 rounded-full border-2 border-white object-cover" alt="user" />
              </div>
              <span className="text-[13px] text-gray-600">Trusted by <span className="font-semibold text-gray-900">Travelers</span></span>
            </div>

            <h2 className="text-[32px] md:text-[42px] font-bold tracking-tight text-gray-900 leading-[1.1] mb-8">
              Flightpoints works <span className="text-[#0066ff] font-light italic">best</span><br />
              <span className="text-[#0066ff] font-light italic">on your phone</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              <FeatureBox
                icon={<CalendarDays className="w-5 h-5" />}
                title="Full Year Availability"
                desc="Plan flights up to 12 months"
              />
              <FeatureBox
                icon={<Filter className="w-5 h-5" />}
                title="Advanced Filters & Alerts"
                desc="Find the best flights instantly."
              />
              <FeatureBox
                icon={<Star className="w-5 h-5" />}
                title="Unlimited Possibilities"
                desc="Explore every 28 programs"
              />
              <FeatureBox
                icon={<LayoutGrid className="w-5 h-5" />}
                title="Seamless Across Devices"
                desc="Use on any device, anytime."
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <button className="bg-[#111] text-white px-4 py-2.5 rounded-xl flex items-center gap-2 hover:bg-black transition transform hover:scale-[1.02]">
                <AppleIcon className="w-6 h-6" />
                <div className="text-left">
                  <div className="text-[9px] leading-none text-gray-300 mb-0.5">Download on the</div>
                  <div className="text-[13px] font-semibold leading-none">App Store</div>
                </div>
              </button>
              <button className="bg-[#111] text-white px-4 py-2.5 rounded-xl flex items-center gap-2 hover:bg-black transition transform hover:scale-[1.02]">
                <GooglePlayIcon className="w-5 h-5" />
                <div className="text-left">
                  <div className="text-[9px] leading-none text-gray-300 mb-0.5">GET IT ON</div>
                  <div className="text-[13px] font-semibold leading-none">Google Play</div>
                </div>
              </button>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  )
}
