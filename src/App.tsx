import { useEffect } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import MarqueeStrip from './components/MarqueeStrip'
import Services from './components/Services'
import Bio from './components/Bio'
import Gallery from './components/Gallery'
import Sede from './components/Sede'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import { useReveal } from './hooks/useReveal'

export default function App() {
  useReveal()

  // Hero immediate reveal on load
  useEffect(() => {
    const reveal = () => {
      document.querySelectorAll('#hero .reveal').forEach(el => el.classList.add('visible'))
    }
    if (document.readyState === 'complete') {
      reveal()
    } else {
      window.addEventListener('load', reveal)
      return () => window.removeEventListener('load', reveal)
    }
  }, [])

  return (
    <>
      <Nav />
      <Hero />
      <MarqueeStrip />
      <Services />
      <Bio />
      <Gallery />
      <Sede />
      <Testimonials />
      <Footer />
    </>
  )
}
