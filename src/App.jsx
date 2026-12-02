import { useState } from 'react'
import About from './components/About.jsx'
import Areas from './components/Areas.jsx'
import Contact from './components/Contact.jsx'
import Faq from './components/Faq.jsx'
import Footer from './components/Footer.jsx'
import Formacion from './components/Formacion.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Nav from './components/Nav.jsx'
import Process from './components/Process.jsx'
import WhatsAppFab from './components/WhatsAppFab.jsx'
import { useReveal } from './hooks/useReveal.js'

export default function App() {
  // Área elegida en "Servicios": se preselecciona en el formulario de contacto.
  const [area, setArea] = useState('')
  useReveal()

  const consultAbout = (areaId) => {
    setArea(areaId)
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Nav />
      <main id="contenido">
        <Hero />
        <Marquee />
        <Areas onConsult={consultAbout} />
        <About />
        <Formacion />
        <Process />
        <Faq />
        <Contact area={area} onAreaChange={setArea} />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
