import { motion } from 'motion/react'
import { CheckCircle } from 'lucide-react'
import { openWhatsApp, mensajePlan } from '../lib/whatsapp'

type Plan = {
  nombre: string
  precio: string // DEMO — precios referenciales en CLP
  beneficios: string[]
  destacado?: boolean
}

const PLANES: Plan[] = [
  {
    nombre: 'Esencial',
    precio: '29.990',
    beneficios: [
      'Consultas médicas ambulatorias',
      'Urgencias 24/7',
      'Hospitalización básica',
      'Red de clínicas en convenio',
    ],
  },
  {
    nombre: 'Familiar',
    precio: '54.990',
    destacado: true,
    beneficios: [
      'Todo lo del plan Esencial',
      'Cobertura cónyuge e hijos',
      'Dental básico incluido',
      'Maternidad y pediatría',
      'Reembolsos ágiles',
    ],
  },
  {
    nombre: 'Premium',
    precio: '89.990',
    beneficios: [
      'Todo lo del plan Familiar',
      'Cobertura internacional',
      'Segunda opinión médica',
      'Sin tope anual',
      'Atención preferente',
    ],
  },
]

export default function Precios() {
  return (
    <section id="precios" className="bg-andrea-sky/40 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-sans text-sm font-bold uppercase tracking-[0.18em] text-andrea">
            Planes y tarifas
          </span>
          <h2 className="mt-3 font-display text-3xl font-black text-andrea-deep md:text-5xl">
            Elige tu <span className="text-andrea">plan ideal</span>
          </h2>
          <p className="mt-4 font-sans text-base text-slate-600 md:text-lg">
            Sin letra chica. Cotización sin compromiso. Andrea te guía paso a paso.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:items-center">
          {PLANES.map((plan, i) => (
            <motion.div
              key={plan.nombre}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className={`relative flex flex-col rounded-3xl p-8 ${
                plan.destacado
                  ? 'bg-gradient-to-br from-andrea to-andrea-deep text-white shadow-2xl shadow-andrea/30 md:scale-105'
                  : 'bg-white text-slate-800 shadow-lg'
              }`}
            >
              {plan.destacado && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-acc-orange px-4 py-1 font-display text-xs font-black uppercase tracking-widest text-white">
                  Recomendado
                </span>
              )}

              <h3
                className={`font-display text-2xl font-black ${
                  plan.destacado ? 'text-white' : 'text-andrea-deep'
                }`}
              >
                {plan.nombre}
              </h3>

              <div className="mt-4 flex items-end gap-1">
                <span className={`font-sans text-lg font-semibold ${plan.destacado ? 'text-andrea-sky' : 'text-slate-400'}`}>
                  $
                </span>
                <span
                  className={`font-display font-black leading-none ${
                    plan.destacado ? 'text-5xl text-white' : 'text-4xl text-andrea'
                  }`}
                >
                  {plan.precio}
                </span>
                <span className={`mb-1 font-sans text-sm ${plan.destacado ? 'text-andrea-sky/80' : 'text-slate-400'}`}>
                  /mes
                </span>
              </div>

              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {plan.beneficios.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 font-sans text-sm">
                    <CheckCircle
                      className={`mt-0.5 h-4 w-4 shrink-0 ${plan.destacado ? 'text-acc-cyan' : 'text-acc-green'}`}
                    />
                    <span className={plan.destacado ? 'text-white/90' : 'text-slate-600'}>{b}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => openWhatsApp(mensajePlan(plan.nombre))}
                className={`mt-7 w-full rounded-full py-3.5 font-display font-bold transition-all duration-300 ${
                  plan.destacado
                    ? 'bg-white text-andrea hover:bg-andrea-sky'
                    : 'bg-andrea text-white hover:bg-andrea-deep'
                }`}
              >
                Cotizar Plan
              </button>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center font-sans text-xs text-slate-400">
          * Precios referenciales en CLP. La prima final se determina según edad, región y
          condiciones de salud. Cotización personalizada sin costo.
        </p>
      </div>
    </section>
  )
}
