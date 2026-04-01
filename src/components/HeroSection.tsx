import { motion } from 'framer-motion'
import { FaCheckCircle, FaArrowRight } from 'react-icons/fa'

const HeroSection = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-8">
      <div className="flex flex-col items-center text-center">
        {/* Badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/30 bg-gradient-to-r from-primary/10 to-secondary/10 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <FaCheckCircle className="text-primary" size={16} />
          <span className="text-xs font-bold tracking-[2px] text-primary">ENGINEERING THE FUTURE</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Scalable Tech
          <br />
          for Visionaries
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          We architect responsive web platforms, high-performance full-stack systems, and AI-integrated products designed to scale with your ambition.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-5 items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <button className="bg-primary text-white px-9 py-5 rounded-full font-bold text-base flex items-center gap-3 hover:bg-primary-dark transition-all hover:scale-105 shadow-lg">
            Start Your Project
            <FaArrowRight size={18} />
          </button>
          <button className="border-2 border-primary text-primary px-9 py-5 rounded-full font-bold text-base hover:bg-primary hover:text-white transition-all hover:scale-105">
            View Showcase
          </button>
        </motion.div>
      </div>
    </div>
  )
}

export default HeroSection
