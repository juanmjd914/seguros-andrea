import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PartnersStrip from './components/PartnersStrip'
import PlanesSalud from './components/PlanesSalud'
import Beneficios from './components/Beneficios'
import Stats from './components/Stats'
import Pasos from './components/Pasos'
import Precios from './components/Precios'
import Testimonios from './components/Testimonios'
import CtaFinal from './components/CtaFinal'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <PartnersStrip />
        <PlanesSalud />
        <Beneficios />
        <Stats />
        <Pasos />
        <Precios />
        <Testimonios />
        <CtaFinal />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
