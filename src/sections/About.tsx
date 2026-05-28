import { motion } from "framer-motion"
import SectionTransition from "../components/SectionTransition"

function About() {
  return (
    <SectionTransition>

      <section
        id="sobre"
        className="bg-[#111111] text-white py-32 px-6"
      >

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          {/* Texto */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >

            <p className="text-yellow-400 uppercase tracking-[6px] mb-4">
              Quem Somos
            </p>

            <h2 className="text-5xl font-black mb-8 leading-tight">
              Música, Cultura e
              <span className="text-yellow-400"> Resistência</span>
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              A Banda Bat'uquecanta cria sons e batidas através
              de instrumentos recicláveis, promovendo a música
              popular brasileira e fortalecendo a cultura
              afro-brasileira.
            </p>

            <p className="text-gray-400 text-lg leading-relaxed">
              Nossa missão é transformar vidas através da arte,
              da ancestralidade e da educação cultural,
              utilizando a música como ferramenta de impacto social.
            </p>

          </motion.div>

          {/* Cards */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="grid gap-6"
          >

            <div className="bg-black border border-yellow-400/20 p-8 rounded-3xl hover:border-yellow-400 transition">
              <h3 className="text-2xl font-bold text-yellow-400 mb-4">
                Percussão Sustentável
              </h3>

              <p className="text-gray-300">
                Instrumentos recicláveis transformando arte em consciência ambiental.
              </p>
            </div>

            <div className="bg-black border border-yellow-400/20 p-8 rounded-3xl hover:border-yellow-400 transition">
              <h3 className="text-2xl font-bold text-yellow-400 mb-4">
                Cultura Afro-Brasileira
              </h3>

              <p className="text-gray-300">
                Ritmos, ancestralidade e resistência através da música.
              </p>
            </div>

            <div className="bg-black border border-yellow-400/20 p-8 rounded-3xl hover:border-yellow-400 transition">
              <h3 className="text-2xl font-bold text-yellow-400 mb-4">
                Impacto Social
              </h3>

              <p className="text-gray-300">
                Educação cultural e transformação de vidas por meio da arte.
              </p>
            </div>

          </motion.div>

        </div>

      </section>

    </SectionTransition>
  )
}

export default About