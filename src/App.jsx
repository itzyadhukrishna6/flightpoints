import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Logos from './components/Logos'
import Devices from './components/Devices'
import Features from './components/Features'
import PointsDestinations from './components/PointsDestinations'
import WelcomeNote from './components/WelcomeNote'
import Personalize from './components/Personalize'
import FAQ from './components/FAQ'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import Footer from './components/Footer'

import { motion } from 'framer-motion'

export default function App() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="min-h-screen font-[Inter,system-ui,sans-serif]"
    >
      <Navbar />

      <main>
        <Hero />
        <Logos />
        <Features />
        <Devices />
        <PointsDestinations />
        <WelcomeNote />
        <Testimonials />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </motion.div>
  )
}
