import { PARTNERS } from '../lib/site'

// Paleta rotativa para las tarjetas del carrusel (fondo suave + texto saturado).
const COLORS = [
  'bg-andrea/10 text-andrea',
  'bg-acc-green/10 text-acc-green',
  'bg-acc-purple/10 text-acc-purple',
  'bg-acc-cyan/15 text-cyan-600',
  'bg-acc-orange/15 text-orange-600',
  'bg-andrea-light/15 text-andrea',
  'bg-andrea-deep/10 text-andrea-deep',
]

// Un grupo = una copia completa de la lista. El `pr-6` deja el mismo espacio
// final que el `gap-6` interno, para que al desplazar -50% el loop sea exacto.
function PartnersGroup({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <ul className="flex shrink-0 gap-6 pr-6" aria-hidden={ariaHidden}>
      {PARTNERS.map((p, i) => (
        <li
          key={p}
          className={`flex h-14 shrink-0 items-center justify-center rounded-xl px-6 font-display text-sm font-bold whitespace-nowrap shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
            COLORS[i % COLORS.length]
          }`}
        >
          {p}
        </li>
      ))}
    </ul>
  )
}

export default function PartnersStrip() {
  return (
    <section className="border-y border-slate-100 bg-white py-10">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="mb-7 text-center font-sans text-sm font-semibold uppercase tracking-[0.15em] text-slate-400">
          Trabajamos con las principales aseguradoras y clínicas de Chile
        </p>
      </div>

      {/* Carrusel infinito — DEMO: reemplazar nombres por <img> de logos reales */}
      <div className="marquee-group marquee-mask overflow-hidden">
        <div className="marquee-track">
          <PartnersGroup />
          {/* Copia idéntica para el loop sin saltos */}
          <PartnersGroup ariaHidden />
        </div>
      </div>
    </section>
  )
}
