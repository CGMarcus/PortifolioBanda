import { useState } from "react"
import { FaBars, FaTimes } from "react-icons/fa"

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-yellow-400/20">

      <nav className="max-w-7xl mx-auto px-5 py-3 md:px-6 md:py-4 flex items-center justify-between">

        <h1 className="text-2xl font-bold text-yellow-400">
          Bat'uquecanta
        </h1>

        {/* MENU DESKTOP */}
        <ul className="hidden md:flex gap-8 text-white font-medium">

          <li>
            <a href="#home" className="hover:text-yellow-400 transition">
              Home
            </a>
          </li>

          <li>
            <a href="#sobre" className="hover:text-yellow-400 transition">
              Sobre
            </a>
          </li>

          <li>
            <a href="#galeria" className="hover:text-yellow-400 transition">
              Galeria
            </a>
          </li>

          <li>
            <a href="#eventos" className="hover:text-yellow-400 transition">
              Eventos
            </a>
          </li>

          <li>
            <a href="#contato" className="hover:text-yellow-400 transition">
              Contato
            </a>
          </li>

        </ul>

        {/* BOTÃO MOBILE */}
        <button
          className="md:hidden text-2xl text-yellow-400"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </nav>

      {/* MENU MOBILE */}
      {menuOpen && (
        <div className="md:hidden bg-black border-t border-yellow-400/20">

          <ul className="flex flex-col items-center gap-6 py-8 text-white text-lg">

            <li>
              <a href="#home" onClick={() => setMenuOpen(false)}>
                Home
              </a>
            </li>

            <li>
              <a href="#sobre" onClick={() => setMenuOpen(false)}>
                Sobre
              </a>
            </li>

            <li>
              <a href="#galeria" onClick={() => setMenuOpen(false)}>
                Galeria
              </a>
            </li>

            <li>
              <a href="#eventos" onClick={() => setMenuOpen(false)}>
                Eventos
              </a>
            </li>

            <li>
              <a href="#contato" onClick={() => setMenuOpen(false)}>
                Contato
              </a>
            </li>

          </ul>

        </div>
      )}

    </header>
  )
}

export default Navbar