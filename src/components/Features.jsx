import { PlaneTakeoff, Mail, MessageSquare, Tag, Briefcase, Globe, Plane } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Features() {
  return (
    <section className="py-24 px-4 bg-white font-['Inter',sans-serif]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#f4f8fe] px-3 py-1 rounded-full mb-6 border border-blue-50">
            <div className="w-1.5 h-1.5 rounded-full bg-[#0066ff]"></div>
            <span className="text-[13px] font-semibold text-gray-900 tracking-wide">Features</span>
          </div>
          <h2 className="text-[40px] md:text-[56px] font-bold text-gray-900 tracking-tight leading-[1.05] mb-5">
            Award Flights<br />
            <span className="text-[#0066ff] font-light italic">Made Easy</span>
          </h2>
          <p className="text-gray-500 text-[17px] md:text-[19px] leading-relaxed px-4">
            Flightpoints helps you get the most value from your miles, wherever you are<br className="hidden md:block" /> and wherever you want to go.
          </p>
        </motion.div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Card 1: Never Miss Award Seats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white border md:text-left border-gray-100 rounded-[2.5rem] p-4 shadow-[0_2px_20px_-8px_rgba(0,0,0,0.06)] flex flex-col h-full hover:shadow-xl transition duration-300"
          >
            <div className="bg-[#f8f9fa] rounded-[2rem] p-6 mb-6 flex-1 flex flex-col justify-center relative overflow-hidden h-[260px]">
              <div className="relative w-full max-w-[280px] mx-auto z-20 translate-y-2">
                {/* Main Notification */}
                <div className="bg-white p-3.5 rounded-[1.25rem] shadow-[0_15px_30px_-10px_rgba(0,0,0,0.1)] border border-gray-50 flex items-center gap-3 relative z-30">
                  <div className="relative shrink-0">
                    <div className="w-12 h-12 bg-[#0066ff] rounded-[10px] flex items-center justify-center">
                      <PlaneTakeoff className="w-6 h-6 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-[11px] font-bold flex items-center justify-center rounded-full border-2 border-white shadow-sm">2</div>
                  </div>
                  <div className="flex-1 min-w-0 pr-2">
                    <div className="font-bold text-gray-900 text-[13px] truncate">Award Seat Found: LAX ➔ JFK</div>
                    <div className="text-gray-500 text-[12px] leading-[1.3] line-clamp-2 mt-0.5">A new award seat just opened on your tracked route.</div>
                  </div>
                </div>

                {/* Stacked shadows for notification stack effect */}
                <div className="bg-white/80 p-3 rounded-[1.25rem] shadow-sm border border-white mx-3 absolute top-4 left-0 right-0 z-20 h-full backdrop-blur-sm transform translate-y-1"></div>
                <div className="bg-white/50 p-3 rounded-[1.25rem] shadow-sm mx-6 absolute top-8 left-0 right-0 z-10 h-full backdrop-blur-md transform translate-y-1"></div>
              </div>
            </div>

            <div className="px-3 pb-5">
              <div className="flex flex-wrap gap-2 mb-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 text-[12px] font-semibold text-gray-800">
                  <Mail className="w-3.5 h-3.5 text-[#ff8a00]" /> Email
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 text-[12px] font-semibold text-gray-800">
                  <MessageSquare className="w-3.5 h-3.5 text-[#ff8a00]" /> SMS
                </div>
              </div>
              <h3 className="text-[22px] font-bold text-gray-900 mb-3 tracking-tight">Never Miss Award Seats</h3>
              <p className="text-gray-500 text-[15.5px] leading-[1.6]">
                Get notified instantly when award seats open with our unlimited alerts. Track any airline or route automatically
              </p>
            </div>
          </motion.div>

          {/* Card 2: One Search, 28+ Programs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white border md:text-left border-gray-100 rounded-[2.5rem] p-4 shadow-[0_2px_20px_-8px_rgba(0,0,0,0.06)] flex flex-col h-full hover:shadow-xl transition duration-300"
          >
            <div className="bg-[#f8f9fa] rounded-[2rem] p-6 mb-6 flex-1 flex flex-col justify-center relative overflow-hidden h-[260px]">

              {/* Floating Pills */}
              <div className="relative w-full h-[180px] mx-auto z-20 -mx-4 transform rotate-[-2deg]">
                <div className="absolute top-2 left-6 bg-white px-3 py-2 rounded-full shadow-sm text-[13px] font-medium text-gray-800 flex items-center gap-2 border border-gray-100/80">
                  Aeromexico
                </div>
                <div className="absolute top-0 right-2 bg-white px-3 py-2 rounded-full shadow-sm text-[13px] font-medium text-gray-800 flex items-center gap-2 border border-gray-100/80">
                  <div className="w-4 h-4 rounded-full bg-[#ef4444] text-white flex items-center justify-center text-[10px] font-bold">🍁</div>
                  Air Canada Aer...
                </div>
                <div className="absolute top-14 -left-4 bg-white px-3 py-2 rounded-full shadow-sm text-[13px] font-medium text-gray-800 flex items-center gap-2 border border-gray-100/80">
                  <div className="w-4 h-4 rounded-full bg-red-600 text-white flex items-center justify-center text-[10px] font-bold">Q</div>
                  Qantas Freque...
                </div>
                <div className="absolute top-16 right-[-20px] bg-white px-3 py-2 rounded-full shadow-sm text-[13px] font-medium text-gray-800 flex items-center gap-2 border border-gray-100/80">
                  <div className="w-4 h-4 rounded-full bg-[#5c0632] flex items-center justify-center"><Plane className="w-2.5 h-2.5 text-white" /></div>
                  Qatar Airways...
                </div>
                <div className="absolute bottom-6 left-0 bg-white px-3 py-2 rounded-full shadow-sm text-[13px] font-medium text-gray-800 flex items-center gap-2 border border-gray-100/80">
                  <div className="w-4 h-4 rounded-full bg-red-600 text-white flex items-center justify-center text-[10px] font-bold">V</div>
                  Virgin Australia...
                </div>
                <div className="absolute bottom-4 right-8 bg-white px-3 py-2 rounded-full shadow-sm text-[13px] font-medium text-blue-900 flex items-center gap-2 border border-gray-100/80 italic">
                  <span className="font-bold">SAS</span> EuroBonus
                </div>
              </div>

              {/* Fade edges */}
              <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#f8f9fa] to-transparent z-30"></div>
              <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#f8f9fa] to-transparent z-30"></div>
            </div>

            <div className="px-3 pb-5">
              <div className="flex gap-2 mb-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 text-[12px] font-semibold text-gray-800">
                  <Tag className="w-3.5 h-3.5 text-[#0066ff] fill-[#0066ff]" /> Best Deals
                </div>
              </div>
              <h3 className="text-[22px] font-bold text-gray-900 mb-3 tracking-tight">One Search, 28+ Programs</h3>
              <p className="text-gray-500 text-[15.5px] leading-[1.6]">
                Instantly compare award flights across airlines and filter by cabin, route, or region to find better redemptions faster.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Instant Live Results */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white border md:text-left border-gray-100 rounded-[2.5rem] p-4 shadow-[0_2px_20px_-8px_rgba(0,0,0,0.06)] flex flex-col h-full hover:shadow-xl transition duration-300"
          >
            <div className="bg-[#f8f9fa] rounded-[2rem] p-6 mb-6 flex-1 flex flex-col justify-center relative overflow-hidden h-[260px]">

              {/* Destination Cards */}
              <div className="relative w-full h-[180px] mx-auto z-20 my-auto flex justify-center">
                {/* Card Eiffel */}
                <div className="absolute left-0 lg:left-4 top-8 w-36 bg-white p-2.5 rounded-[1rem] shadow-md transform -rotate-6 z-10 hover:rotate-0 transition duration-300">
                  <img src="https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=300&q=80" className="w-full h-24 object-cover rounded-[0.75rem] mb-2.5" alt="Paris" />
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-red-50 rounded-full flex items-center justify-center text-[10px] border border-red-100">🍁</div>
                    <div className="text-[9px] text-gray-500 leading-tight">Starting from<br /><span className="text-gray-900 font-bold text-[14px]">5000 pts</span></div>
                  </div>
                  {/* ECONOMY Tag */}
                  <div className="absolute -left-3 top-8 bg-green-50 text-green-700 px-2 py-1 rounded-md text-[9px] font-bold border border-green-100 flex items-center gap-1.5 shadow-sm transform -rotate-3">
                    <Tag className="w-3 h-3 fill-green-700" /> ECONOMY CLASS
                  </div>
                </div>

                {/* Card Beach */}
                <div className="absolute right-0 lg:right-2 top-2 w-36 bg-white p-2.5 rounded-[1rem] shadow-lg transform rotate-6 z-20 hover:rotate-12 transition duration-300">
                  <img src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=300&q=80" className="w-full h-24 object-cover rounded-[0.75rem] mb-2.5" alt="Beach" />
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-red-50 rounded-full flex items-center justify-center text-[10px] border border-red-100">🍁</div>
                    <div className="text-[9px] text-gray-500 leading-tight">Starting from<br /><span className="text-[14px] text-green-600 font-bold">80000 pts</span></div>
                  </div>
                  {/* BUSINESS Tag */}
                  <div className="absolute -right-6 top-16 bg-blue-50 text-blue-700 px-2 py-1 rounded-md text-[9px] font-bold border border-blue-100 flex items-center gap-1.5 shadow-sm transform rotate-3">
                    <Briefcase className="w-3 h-3 fill-blue-700" /> BUSINESS CLASS
                  </div>
                </div>
              </div>

            </div>

            <div className="px-3 pb-5">
              <div className="flex gap-2 mb-4">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 text-[12px] font-semibold text-gray-800">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#10b981]"></div> Live Data
                </div>
              </div>
              <h3 className="text-[22px] font-bold text-gray-900 mb-3 tracking-tight">Instant Live Results</h3>
              <p className="text-gray-500 text-[15.5px] leading-[1.6]">
                See real-time flight results instantly: no refreshes, no waiting, and no outdated data.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
