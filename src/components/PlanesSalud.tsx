import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'

type Plan = {
  titulo: string
  descripcion: string
  img: string
  overlay: string
}

// DEMO: imágenes de Unsplash — reemplazar por fotos propias si las hay.
const PLANES: Plan[] = [
  {
    titulo: 'Seguro Individual',
    descripcion:
      'Cobertura personalizada para tus necesidades: hospitalización, consultas, urgencias y exámenes.',
    img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=70',
    overlay: 'from-acc-orange/85',
  },
  {
    titulo: 'Seguro Familiar',
    descripcion:
      'Protege a toda tu familia con un solo plan: cónyuge, hijos y cargas con la mejor cobertura.',
    img: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&q=70',
    overlay: 'from-andrea/85',
  },
  {
    titulo: 'Seguro Empresarial',
    descripcion:
      'Planes de salud para tu equipo. Un beneficio valorado que fideliza y atrae talento.',
    img: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=70',
    overlay: 'from-acc-purple/85',
  },
]

export default function PlanesSalud() {
  return (
    <section id="planes" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-sans text-sm font-bold uppercase tracking-[0.18em] text-andrea">
            Nuestros planes
          </span>
          <h2 className="mt-3 font-display text-3xl font-black text-andrea-deep md:text-5xl">
            Planes de salud <span className="text-andrea">diseñados pensando en ti</span>
          </h2>
          <p className="mt-4 font-sans text-base text-slate-600 md:text-lg">
            Desde seguros individuales hasta planes familiares y corporativos, adaptados a tu
            presupuesto y etapa de vida.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PLANES.map((plan, i) => (
            <motion.a
              key={plan.titulo}
              href="#inicio"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="group relative flex h-80 flex-col justify-end overflow-hidden rounded-3xl shadow-lg transition-transform duration-300 hover:-translate-y-2"
            >
              <img
                src={plan.img}
                alt={plan.titulo}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${plan.overlay} via-andrea-deep/40 to-transparent`} />
              <div className="relative p-7 text-white">
                <h3 className="font-display text-2xl font-extrabold">{plan.titulo}</h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-white/90">
                  {plan.descripcion}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 font-sans text-sm font-bold">
                  Saber más
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
