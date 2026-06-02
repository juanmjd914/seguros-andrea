import { motion } from 'motion/react'
import { ShieldCheck, CheckCircle } from 'lucide-react'
import CotizadorForm from './CotizadorForm'

const TRUST = ['Asesoría gratuita', 'Sin compromiso', '+20 aseguradoras']

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-br from-andrea-sky via-white to-white pt-28 pb-16 md:pt-32 lg:pt-40 lg:pb-24"
    >
      {/* Blobs decorativos */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-acc-cyan/20 blur-3xl" />
      <div className="pointer-events-none absolute top-40 -left-20 h-72 w-72 rounded-full bg-andrea/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
        {/* Columna izquierda — copy */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center lg:text-left"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-andrea/20 bg-white/70 px-4 py-2 font-sans text-xs font-bold uppercase tracking-[0.15em] text-andrea backdrop-blur-sm">
            <ShieldCheck className="h-4 w-4" />
            Corredor de Seguros · Chile
          </span>

          <h1 className="mt-5 font-display text-4xl font-black leading-[1.05] text-andrea-deep sm:text-5xl lg:text-6xl">
            Afíliate, cámbiate o <span className="andrea-gradient-text">contrata</span> tu seguro de
            salud
          </h1>

          <p className="mx-auto mt-5 max-w-xl font-sans text-base leading-relaxed text-slate-600 lg:mx-0 lg:text-lg">
            La tranquilidad y cobertura que buscas en todo Chile, con asesoría personalizada y sin
            costo. Comparamos las mejores opciones del mercado para ti y tu familia.
          </p>

          <ul className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-3 lg:justify-start">
            {TRUST.map((t) => (
              <li key={t} className="flex items-center gap-2 font-sans text-sm font-semibold text-slate-700">
                <CheckCircle className="h-5 w-5 text-acc-green" />
                {t}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Columna derecha — formulario */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center lg:justify-end"
        >
          <CotizadorForm />
        </motion.div>
      </div>
    </section>
  )
}
