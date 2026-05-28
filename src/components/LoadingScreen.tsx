import { motion } from "framer-motion"

function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 1, delay: 2 }}
      className="fixed inset-0 bg-black z-[9999] flex items-center justify-center"
    >

      <motion.h1
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-7xl font-black text-yellow-400"
      >
        Bat'uquecanta
      </motion.h1>

    </motion.div>
  )
}

export default LoadingScreen