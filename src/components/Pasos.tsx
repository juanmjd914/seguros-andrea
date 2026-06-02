import { motion } from 'motion/react'
import { ClipboardList, Headphones, ShieldCheck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type Paso = { icon: LucideIcon; titulo: string; descripcion: string }

const PASOS: Paso[] = [
  {
    icon: ClipboardList,
    titulo: 'Completa el formulario',
    descripcion: 'Cuéntanos qué buscas en menos de un minuto. Sin papeleo ni complicaciones.',
  },
  {
    icon: Headphones,
    titulo: 'Recibe asesoría gratuita',
    descripcion: 'Andrea compara las mejores opciones del mercado y te orienta sin compromiso.',
  },
  {
    icon: ShieldCheck,
    titulo: 'Activa tu plan',
    descripcion: 'Contrata el seguro ideal con total tranquilidad y comienza a disfrutar tu cobertura.',
  },
]

export default function Pasos() {
  return (
    <section id="pasos" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="font-sans text-sm font-bold uppercase tracking-[0.18em] text-andrea">
            Cómo funciona
          </span>
          <h2 className="mt-3 font-display text-3xl font-black text-andrea-deep md:text-5xl">
            Afiliación rápida en 3 pasos
          </h2>
        </div>

        <div className="relative grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Línea conectora (desktop) */}
          <div className="absolute left-0 right-0 top-8 hidden h-0.5 bg-gradient-to-r from-andrea/20 via-andrea/40 to-andrea/20 md:block" />

          {PASOS.map((paso, i) => (
            <motion.div
              key={paso.titulo}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-andrea text-white shadow-lg shadow-andrea/30">
                <paso.icon className="h-8 w-8" />
                <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-acc-orange font-display text-sm font-black text-white">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-andrea-deep">{paso.titulo}</h3>
              <p className="mt-2 max-w-xs font-sans text-sm leading-relaxed text-slate-600">
                {paso.descripcion}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
