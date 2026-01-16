import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const Founders = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const founders = [
    {
      name: "Aryan Prasad",
      role: "Co-Founder",
      mission: "Building a community where running meets lifestyle, creating connections that go beyond the track.",
      image: "👤"
    },
    {
      name: "Deepak Dang",
      role: "Co-Founder",
      mission: "Transforming how Bangalore runs, one stride at a time. Making fitness accessible and fun.",
      image: "👤"
    }
  ]

  return (
    <section ref={ref} className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            <span className="text-gradient-orange">Meet the</span>{' '}
            <span className="text-white">Visionaries</span>
          </h2>
          <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto">
            The minds behind Daud Training Club
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 max-w-6xl mx-auto">
          {founders.map((founder, index) => (
            <motion.div
              key={founder.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ y: -5, transition: { duration: 0.3 } }}
              className="card-white rounded-lg sm:rounded-xl overflow-hidden shadow-lg"
            >
              <div className="card-header px-6 py-4">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  {founder.name}
                </h3>
                <p className="text-daudOrange font-semibold text-sm sm:text-base mt-1">
                  {founder.role}
                </p>
              </div>
              <div className="p-6 sm:p-8 flex flex-col items-center text-center">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-daudOrange to-daudOrangeLight flex items-center justify-center text-3xl sm:text-4xl mb-6">
                  {founder.image}
                </div>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  {founder.mission}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Founders
