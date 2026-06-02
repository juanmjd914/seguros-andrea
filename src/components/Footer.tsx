import { Phone, Mail, MapPin, Instagram, Linkedin } from 'lucide-react'
import { SITE } from '../lib/site'

const SERVICIOS = [
  { label: 'Seguro Individual', href: '#planes' },
  { label: 'Seguro Familiar', href: '#planes' },
  { label: 'Seguro Empresarial', href: '#planes' },
  { label: 'Cotización gratuita', href: '#inicio' },
]

export default function Footer() {
  return (
    <footer className="bg-andrea-deep text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Identidad */}
          <div>
            <div className="inline-block rounded-xl bg-white px-4 py-3">
              <img src="/logo.png" alt="Andrea Seguros de Salud" className="h-16 w-auto" />
            </div>
            <p className="mt-4 max-w-xs font-sans text-sm text-white/50">{SITE.slogan}</p>
            <div className="mt-5 flex gap-3">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/60 transition-colors hover:bg-andrea hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/60 transition-colors hover:bg-andrea hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Servicios */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">
              Servicios
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICIOS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="font-sans text-sm text-white/50 transition-colors hover:text-andrea-light"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">
              Contacto
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li className="flex items-center gap-2 font-sans text-sm text-white/50">
                <Phone className="h-4 w-4 text-andrea-light" /> {SITE.telefonoDisplay}
              </li>
              <li className="flex items-center gap-2 font-sans text-sm text-white/50">
                <Mail className="h-4 w-4 text-andrea-light" /> {SITE.email}
              </li>
              <li className="flex items-center gap-2 font-sans text-sm text-white/50">
                <MapPin className="h-4 w-4 text-andrea-light" /> {SITE.ubicacion}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 md:flex-row">
          <p className="font-sans text-xs text-white/30">
            © {new Date().getFullYear()} {SITE.nombre}. Todos los derechos reservados.
          </p>
          <p className="font-sans text-xs text-white/30">
            Desarrollado por{' '}
            <span className="cursor-pointer transition-colors hover:text-andrea-light">
              Techne Creativ
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}
