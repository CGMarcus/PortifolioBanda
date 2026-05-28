import { motion } from "framer-motion"
import videoBg from "../assets/videos/background.mp4"

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center overflow-hidden"
    >

      {/* VÍDEO */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src={videoBg} type="video/mp4" />
      </video>

      {/* OVERLAY ESCURO */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* LUZ CINEMATOGRÁFICA */}
      <div className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-yellow-400/20 rounded-full blur-3xl"></div>

      {/* CONTEÚDO */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center px-6 max-w-5xl"
      >

        <p className="uppercase tracking-[8px] text-yellow-400 mb-4 text-sm md:text-base">
          Cultura • Música • Resistência
        </p>

        <h1 className="text-4xl sm:text-5xl md:text-8xl font-black mb-6 leading-tight">
          Banda
          <span className="text-yellow-400 block">
            Bat'uquecanta
          </span>
        </h1>

        <p className="text-base sm:text-lg md:text-2xl text-gray-300 leading-relaxed mb-10 max-w-2xl mx-auto">
          Transformando vidas através da música,
          da ancestralidade e da cultura afro-brasileira.
        </p>

      <a
      href="#sobre"
      className="inline-block bg-yellow-400 text-black px-10 py-4 rounded-full text-lg font-bold hover:scale-105 transition duration-300 shadow-lg shadow-yellow-400/30"
      >
      Conheça Nossa História
      </a>

      </motion.div>

    </section>
  )
}

export default Hero