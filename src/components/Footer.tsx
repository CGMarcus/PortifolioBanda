import { FaInstagram, FaWhatsapp, FaYoutube } from "react-icons/fa"

function Footer() {
  return (
    <footer id="contato" className="bg-black text-white py-16 px-6 border-t border-yellow-400/10">

      <div className="max-w-7xl mx-auto text-center">

        <h2 className="text-4xl font-black text-yellow-400 mb-6">
          Bat'uquecanta
        </h2>

        <p className="text-gray-400 mb-10 max-w-2xl mx-auto">
          Transformando vidas através da música,
          da ancestralidade e da cultura afro-brasileira.
        </p>

        <div className="flex justify-center gap-6 text-3xl mb-10">

          <a
            href="https://www.instagram.com/institutoprojetolivres_ms/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="hover:text-yellow-400 transition"
          >
            <FaInstagram />
          </a>

          <a
            href="https://wa.me/5567992901639"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="hover:text-yellow-400 transition"
          >
            <FaWhatsapp />
          </a>

          <a
            href="https://www.youtube.com/@ProjetoLivres"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="hover:text-yellow-400 transition"
          >
            <FaYoutube />
          </a>

        </div>

        <p className="text-gray-600 text-sm">
          © 2026 Banda Bat'uquecanta • Todos os direitos reservados
        </p>

      </div>

    </footer>
  )
}

export default Footer