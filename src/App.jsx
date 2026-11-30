import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Location from './components/Location'
import Schedule from './components/Schedule'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useRevealOnScroll } from './hooks/useScrollEffects'

export default function App() {
  useRevealOnScroll()

  return (
    <>
      <a href="#nosotros" className="skip-link">
        Saltar al contenido
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Location />
        <Schedule />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
