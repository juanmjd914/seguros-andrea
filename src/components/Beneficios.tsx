import { motion } from 'motion/react'
import { ShieldCheck, Lock, HeartHandshake, Clock } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type Beneficio = {
  icon: LucideIcon
  titulo: string
  descripcion: string
  color: string
}

const BENEFICIOS: Beneficio[] = [
  {
    icon: ShieldCheck,
    titulo: 'Cobertura confiable',
    descripcion: 'Las mejores aseguradoras del país respaldando tu salud y la de tu familia.',
    color: 'text-andrea bg-andrea/10',
  },
  {
    icon: Lock,
    titulo: 'Protección de datos',
    descripcion: 'Tu información personal es confidencial y nunca será compartida con terceros.',
    color: 'text-acc-purple bg-acc-purple/10',
  },
  {
    icon: HeartHandshake,
    titulo: 'Atención cercana',
    descripcion: 'Andrea te acompaña en cada paso, resolviendo tus dudas de forma personalizada.',
    color: 'text-acc-green bg-acc-green/10',
  },
  {
    icon: Clock,
    titulo: 'Asesoría sin costo',
    descripcion: 'Orientación 100% gratuita y sin compromiso para que elijas con tranquilidad.',
    color: 'text-acc-orange bg-acc-orange/10',
  },
]

export default function Beneficios() {
  return (
    <section id="beneficios" className="bg-andrea-sky/40 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-sans text-sm font-bold uppercase tracking-[0.18em] text-andrea">
            ¿Por qué elegir a Andrea?
          </span>
          <h2 className="mt-3 font-display text-3xl font-black text-andrea-deep md:text-5xl">
            Seguridad y confianza en cada paso
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFICIOS.map((b, i) => (
            <motion.div
              key={b.titulo}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-3xl bg-white p-7 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${b.color}`}>
                <b.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-andrea-deep">{b.titulo}</h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-slate-600">{b.descripcion}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
