import { motion } from 'motion/react'
import { Star, Quote } from 'lucide-react'

type Testimonio = { nombre: string; ocupacion: string; texto: string }

// DEMO: testimonios de ejemplo — reemplazar por reseñas reales.
const TESTIMONIOS: Testimonio[] = [
  {
    nombre: 'Carlos Soto',
    ocupacion: 'Docente',
    texto: 'Andrea me guió en todo el proceso de afiliación, resolviendo cada duda al instante.',
  },
  {
    nombre: 'María González',
    ocupacion: 'Ingeniera',
    texto: 'Encontré un plan que se adapta a mi presupuesto y la atención ha sido inmejorable.',
  },
  {
    nombre: 'Ana Ramírez',
    ocupacion: 'Ejecutiva',
    texto: 'El cambio fue rápido y sencillo. Ahora tengo mayor cobertura sin subir mi presupuesto.',
  },
  {
    nombre: 'Luis Castillo',
    ocupacion: 'Enfermero',
    texto: 'Gracias a su asesoría, mi familia tiene atención médica de calidad y siempre cercana.',
  },
  {
    nombre: 'Patricio Herrera',
    ocupacion: 'Contador',
    texto: 'Cotizar fue fácil y claro. La recomiendo por su servicio confiable y transparente.',
  },
  {
    nombre: 'Javier Morales',
    ocupacion: 'Arquitecto',
    texto: 'Me encantó la amplia red de clínicas disponibles en todo Chile. Excelente servicio.',
  },
]

export default function Testimonios() {
  return (
    <section className="bg-gradient-to-br from-andrea to-andrea-deep py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-sans text-sm font-bold uppercase tracking-[0.18em] text-acc-cyan">
            Testimonios
          </span>
          <h2 className="mt-3 font-display text-3xl font-black text-white md:text-5xl">
            Lo que dicen nuestros clientes
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIOS.map((t, i) => (
            <motion.div
              key={t.nombre}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.12 }}
              className="relative rounded-3xl bg-white/10 p-7 ring-1 ring-white/15 backdrop-blur-sm"
            >
              <Quote className="absolute right-6 top-6 h-8 w-8 text-white/15" />
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-acc-orange text-acc-orange" />
                ))}
              </div>
              <p className="mt-4 font-sans text-sm leading-relaxed text-white/90">“{t.texto}”</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-acc-cyan/30 font-display text-sm font-bold text-white">
                  {t.nombre
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-white">{t.nombre}</p>
                  <p className="font-sans text-xs text-andrea-sky/70">{t.ocupacion}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
