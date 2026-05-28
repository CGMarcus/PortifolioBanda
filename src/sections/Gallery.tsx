import { motion } from "framer-motion"
import SectionTransition from "../components/SectionTransition"

import foto1 from "../assets/images/Img1.jpeg"
import foto2 from "../assets/images/Img2.jpeg"
import foto3 from "../assets/images/Img3.jpeg"
import foto4 from "../assets/images/Img4.jpeg"
import foto5 from "../assets/images/Img5.jpeg"
import foto6 from "../assets/images/Img6.jpeg"

const images = [foto1, foto2, foto3, foto4, foto5, foto6]

function Gallery() {
  return (
    <SectionTransition>

      <section
        id="galeria"
        className="bg-black text-white py-32 px-6"
      >

        <div className="max-w-7xl mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >

            <p className="text-yellow-400 uppercase tracking-[6px] mb-4">
              Nossa Energia
            </p>

            <h2 className="text-5xl font-black">
              Galeria Cultural
            </h2>

          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="overflow-hidden rounded-3xl group cursor-pointer"
              >

                <img
                  src={image}
                  alt="Banda Bat'uquecanta"
                  className="w-full h-[450px] object-cover group-hover:scale-110 transition duration-700"
                />

              </motion.div>
            ))}

          </div>

        </div>

      </section>

    </SectionTransition>
  )
}

export default Gallery