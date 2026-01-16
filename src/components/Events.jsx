import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { MapPin, Calendar } from 'lucide-react'

const Events = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const events = [
    {
      type: "Run & Breakfast",
      title: "Morning Run & Breakfast",
      date: "Every Saturday, 6:00 AM",
      location: "Cubbon Park, Bangalore",
      description: "Start your weekend right with a refreshing run followed by a hearty breakfast and networking."
    },
    {
      type: "Coffee Rave",
      title: "Coffee Rave Run",
      date: "Every Sunday, 7:00 AM",
      location: "Lalbagh Botanical Garden",
      description: "Run, connect, and fuel up with premium coffee. The perfect blend of fitness and community."
    },
    {
      type: "Run & Breakfast",
      title: "Sunrise Run & Breakfast",
      date: "First Friday of the Month, 6:30 AM",
      location: "Indira Gandhi Musical Fountain Park",
      description: "Monthly special run with extended breakfast and community activities."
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
            <span className="text-white">Upcoming</span>{' '}
            <span className="text-gradient-orange">Events</span>
          </h2>
          <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto">
            Join us for our signature runs and community gatherings
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto">
          {events.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              whileHover={{ y: -5, transition: { duration: 0.3 } }}
              className="card-white rounded-lg sm:rounded-xl overflow-hidden flex flex-col shadow-lg"
            >
              <div className="card-header px-4 py-3">
                <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                  {event.title}
                </h3>
              </div>
              
              <div className="p-4 sm:p-6 flex flex-col flex-1">
                <div className="mb-4">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs sm:text-sm font-semibold ${
                    event.type === "Run & Breakfast" 
                      ? "bg-daudOrange/20 text-daudOrange" 
                      : "bg-daudOrangeLight/20 text-daudOrangeDark"
                  }`}>
                    {event.type}
                  </span>
                </div>
                
                <p className="text-gray-700 text-sm sm:text-base mb-6 flex-1">
                  {event.description}
                </p>
                
                <div className="space-y-3 border-t border-gray-200 pt-4">
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>{event.location}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Events
