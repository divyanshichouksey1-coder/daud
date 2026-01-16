import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const Hero = ({ onJoinClick }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 sm:pt-24">
      {/* Animated background with DAUD pattern */}
      <div className="absolute inset-0 bg-[#0a0a0a]">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 100px, rgba(255,107,53,0.03) 100px, rgba(255,107,53,0.03) 200px)`,
        }}>
          <div className="absolute inset-0 text-[200px] font-bold text-orange-500/5 select-none" style={{
            fontFamily: 'monospace',
            writingMode: 'horizontal-tb',
            transform: 'rotate(-45deg)',
            letterSpacing: '2rem',
          }}>
            DAUD DAUD DAUD
          </div>
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
          >
            <span className="text-gradient neon-glow">We Make</span>
            <br />
            <span className="text-white">Running</span>
            <br />
            <span className="text-gradient neon-glow">Sexy</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-8"
          >
            <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-daudOrange mb-4">
              दौड़ run club.
            </p>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto">
              Join Bangalore's most exclusive running collective
            </p>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onJoinClick?.()}
            className="group relative px-8 py-4 bg-gradient-to-r from-daudOrange to-daudOrangeLight text-white font-bold text-lg rounded-full overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Join the Next Run
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-electricYellow to-neonPink opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, repeat: Infinity, repeatType: "reverse", duration: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-400 rounded-full mt-2" />
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
