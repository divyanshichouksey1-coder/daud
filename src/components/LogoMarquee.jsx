import { motion } from 'framer-motion'

const LogoMarquee = () => {
  const partners = ['FYF', 'Sunburn', 'Forum', 'Manhelm', 'SAB', 'Infinitea', 'Araku', 'DB', 'Social']
  // Duplicate for seamless infinite loop
  const duplicatedPartners = [...partners, ...partners]

  return (
    <section className="py-12 sm:py-16 bg-[#0f0f0f] border-y border-gray-800">
      <div className="mb-8 text-center">
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
          Our Partners in Pace
        </h3>
        <div className="w-24 h-1 bg-gradient-to-r from-daudOrange to-daudOrangeLight mx-auto" />
      </div>

      <div className="overflow-hidden">
        <motion.div
          className="flex gap-8 sm:gap-12 lg:gap-16"
          animate={{
            x: ['0%', '-50%'],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 15,
              ease: "linear",
            },
          }}
        >
          {duplicatedPartners.map((partner, index) => (
            <div
              key={`${partner}-${index}`}
              className="flex-shrink-0"
            >
              <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white/90 hover:text-daudOrange transition-colors whitespace-nowrap">
                {partner}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default LogoMarquee
