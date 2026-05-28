import { motion } from "framer-motion"

const events = [
  {
    title: "Som do Afoxé",
    location: "Campo Grande/MS",
    year: "2024",
  },
  {
    title: "Campão Cultural",
    location: "SETESC-MS",
    year: "2024",
  },
  {
    title: "Oficina de Percussão Sustentável",
    location: "CUFA São Conrado",
    year: "2024",
  },
]

function Events() {
  return (
    <section id="eventos" className="bg-[#0a0a0a] text-white py-32 px-6">

      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >

          <p className="text-yellow-400 uppercase tracking-[6px] mb-4">
            Eventos
          </p>

          <h2 className="text-5xl font-black">
            Por Onde Passamos
          </h2>

        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">

          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-black border border-yellow-400/20 rounded-3xl p-8 hover:border-yellow-400 transition"
            >

              <p className="text-yellow-400 mb-3">
                {event.year}
              </p>

              <h3 className="text-2xl font-bold mb-4">
                {event.title}
              </h3>

              <p className="text-gray-400">
                {event.location}
              </p>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default Events