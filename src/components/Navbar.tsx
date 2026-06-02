import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X, MessageCircle } from 'lucide-react'
import { openWhatsApp, MENSAJE_GENERICO } from '../lib/whatsapp'

const LINKS = [
  { label: 'Planes', href: '#planes' },
  { label: 'Beneficios', href: '#beneficios' },
  { label: 'Cómo funciona', href: '#pasos' },
  { label: 'Precios', href: '#precios' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 shadow-md backdrop-blur-sm py-2' : 'bg-transparent py-4'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#inicio" className="flex items-center gap-2">
          <img src="/logo.png" alt="Andrea Seguros de Salud" className="h-16 w-auto md:h-20" />
        </a>

        {/* Links desktop */}
        <ul className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-sans text-sm font-medium text-slate-600 transition-colors hover:text-andrea"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA desktop */}
        <button
          onClick={() => openWhatsApp(MENSAJE_GENERICO)}
          className="hidden items-center gap-2 rounded-full bg-acc-green px-5 py-2.5 font-display text-sm font-bold text-white shadow-lg shadow-acc-green/30 transition-all duration-300 hover:bg-acc-green/90 lg:flex"
        >
          <MessageCircle className="h-4 w-4" />
          Cotizar por WhatsApp
        </button>

        {/* Toggle mobile */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-andrea-deep transition-colors hover:bg-andrea-sky lg:hidden"
          aria-label="Abrir menú"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Menú mobile */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden bg-white shadow-lg lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-4">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-3 font-sans text-base font-medium text-slate-700 transition-colors hover:bg-andrea-sky hover:text-andrea"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="mt-2">
                <button
                  onClick={() => {
                    setOpen(false)
                    openWhatsApp(MENSAJE_GENERICO)
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-acc-green px-5 py-3 font-display text-sm font-bold text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  Cotizar por WhatsApp
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
