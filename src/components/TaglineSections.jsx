import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const TaglineSections = () => {
  const ref1 = useRef(null)
  const ref2 = useRef(null)
  const isInView1 = useInView(ref1, { once: true, margin: "-100px" })
  const isInView2 = useInView(ref2, { once: true, margin: "-100px" })

  return (
    <>
      {/* Run and Network Section */}
      <section ref={ref1} className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-daudOrange/10 via-transparent to-daudOrangeLight/10" />
        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView1 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-8">
              <span className="text-gradient-orange orange-glow">Run</span>{' '}
              <span className="text-white">and</span>{' '}
              <span className="text-gradient-orange orange-glow">Network</span>
            </h2>
            <p className="text-gray-300 text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto">
              Where fitness meets community. Build connections that last beyond the finish line.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Run. Talk. Connect. Coffee. Breakfast. Section */}
      <section ref={ref2} className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[#0f0f0f]">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 lg:gap-8"
          >
            {['Run.', 'Talk.', 'Connect.', 'Coffee.', 'Breakfast.'].map((word, index) => (
              <motion.div
                key={word}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                className="card-white rounded-lg sm:rounded-xl p-6 sm:p-8 text-center shadow-lg"
              >
                <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-daudOrange">
                  {word}
                </h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default TaglineSections
