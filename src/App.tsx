import { useEffect, useState } from "react"

import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import LoadingScreen from "./components/LoadingScreen"

import Hero from "./sections/Hero"
import About from "./sections/About"
import Gallery from "./sections/Gallery"
import Events from "./sections/Events"

function App() {

  const [loading, setLoading] = useState(true)

  useEffect(() => {

    const timer = setTimeout(() => {
      setLoading(false)
    }, 2500)

    return () => clearTimeout(timer)

  }, [])

  return (
    <>
      {loading && <LoadingScreen />}

      {!loading && (
        <div className="bg-black">
          <Navbar />
          <Hero />
          <About />
          <Gallery />
          <Events />
          <Footer />
        </div>
      )}
    </>
  )
}

export default App