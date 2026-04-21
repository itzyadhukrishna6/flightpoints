import { motion } from 'framer-motion'
import './Hero.css'

function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
    </svg>
  )
}

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  )
}

function YoutubeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
    </svg>
  )
}

const footerLinks = {
  Links: [
    'Explore', 'Search', 'Alerts', 'Routes', 'Pricing', 'About Us', 'Blogs', 'Flightpoints Get Pro'
  ],
  Programs: [
    'Air Canada Aeroplan', 'Flying Blue', 'Alaska Mileage Plan', 'Emirates Skywards', 'United MileagePlus', 'View all programs →'
  ],
  Resources: [
    'Getting Started', 'Have a promo code?'
  ],
  Comparisons: [
    'Flightpoints vs Point.me', 'Flightpoints vs Seats.aero', 'Flightpoints vs AwardFares', 'Flightpoints vs ExpertFlyer', 'Flightpoints vs Roame', 'Flightpoints vs Award Travel Finder', 'Flightpoints vs PointsYeah', 'View all comparisons →'
  ],
  Support: [
    'Help Center', 'Contact Support', 'Report a Bug', 'Request a Feature'
  ],
  Tools: [
    'Points Calculator', 'Rewards Calculator', 'Points vs Cash', 'Points Heatmap', 'Miles Calculator', 'Map View', 'Telegram'
  ],
  Legal: [
    'Privacy Policy', 'Terms of Service', 'English (US)'
  ]
}

export default function Footer() {
  return (
    <footer className="bg-[#0d1b2e] text-white">
      {/* CTA Banner */}
      <div className="border-b border-white/10 py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[13px] font-semibold text-white/40 uppercase tracking-widest mb-4">

              Join our newsletter
            </p>
            <h2 className="text-[36px] md:text-[52px] font-bold leading-[1.1] tracking-[-0.03em] mb-4">
              Flightpoints
              <br />
              <span className="text-white/50 font-light italic">Updates</span>
            </h2>
            <p className="text-white/60 text-[17px] mb-10 max-w-md mx-auto">
              Get the latest award travel deals and tips delivered to your inbox
            </p>
            <form className="flex flex-col sm:flex-row gap-2 justify-center max-w-[420px] mx-auto w-full">
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full bg-white/5 border border-white/10 text-white placeholder-white/30 text-[15px] px-5 py-3.5 rounded-xl outline-none focus:bg-white/10 focus:border-white/30 transition-all"
                required
              />
              <button
                type="submit"
                className="search-btn-3d shrink-0"
              >
                <span className="search-btn-shine" />
                <span className="search-btn-edge" />
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Links grid */}
      <div className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-x-6 gap-y-12 w-full mb-16">
            {/* Link groups */}
            {Object.entries(footerLinks).map(([group, links]) => (
              <div key={group} className="flex flex-col">
                <h4 className="text-[15px] font-bold text-white mb-6 capitalize">{group}</h4>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link}>
                      {link === 'Flightpoints Get Pro' ? (
                        <a href="#" className="flex items-center gap-2 text-[14px] text-white/60 hover:text-white transition-colors duration-200">
                          Flightpoints
                          <span className="bg-[#333] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-white/10">
                            <svg width="8" height="10" viewBox="0 0 24 24" fill="currentColor">
                              <polygon points="13,2 3,14 12,14 11,22 21,10 12,10" />
                            </svg>
                            Get Pro
                          </span>
                        </a>
                      ) : link === 'English (US)' ? (
                        <button className="mt-1 flex items-center gap-3 px-3.5 py-2 rounded-full border border-white/20 hover:border-white/40 bg-transparent hover:bg-white/5 transition-all text-[#ccc] text-[13px]">
                          <span className="flex items-center gap-2">
                            <span className="text-white/50 text-[11px] font-mono uppercase">us</span>
                            English (US)
                          </span>
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
                        </button>
                      ) : (
                        <a href="#" className="text-[14px] text-[#9a9a9a] hover:text-white transition-colors duration-200">
                          {link}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/10 pt-8 pb-12 md:pb-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
              <p className="text-[13px] text-white/40">
                © {new Date().getFullYear()} Flightpoints. All rights reserved.
              </p>
              <div className="flex gap-5 flex-wrap justify-center">
                {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((l) => (
                  <a key={l} href="#" className="text-[13px] text-white/40 hover:text-white transition-colors">
                    {l}
                  </a>
                ))}
              </div>
            </div>
            
            {/* Social Media */}
            <div className="flex items-center gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-white/10 hover:text-white transition-all duration-300">
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-white/10 hover:text-white transition-all duration-300">
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-white/10 hover:text-white transition-all duration-300">
                <YoutubeIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
