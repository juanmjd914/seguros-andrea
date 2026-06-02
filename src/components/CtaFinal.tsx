import { motion } from 'motion/react'
import { MessageCircle, Phone, Mail, Clock } from 'lucide-react'
import { openWhatsApp, MENSAJE_GENERICO } from '../lib/whatsapp'
import { SITE } from '../lib/site'

export default function CtaFinal() {
  return (
    <section id="contacto" className="bg-andrea-sky py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-4xl px-5 text-center md:px-8"
      >
        <h2 className="font-display text-3xl font-black text-andrea-deep md:text-5xl">
          ¿Listo para <span className="andrea-gradient-text">proteger tu salud?</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl font-sans text-base text-slate-600 md:text-lg">
          Agenda una asesoría gratuita con Andrea. Sin compromiso, sin letra chica. Solo la
          orientación que necesitas para tomar la mejor decisión.
        </p>

        <button
          onClick={() => openWhatsApp(MENSAJE_GENERICO)}
          className="andrea-cta-glow mx-auto mt-8 flex items-center gap-2 rounded-full bg-acc-green px-8 py-4 font-display text-base font-bold text-white transition-all duration-300 hover:bg-acc-green/90"
        >
          <MessageCircle className="h-5 w-5" />
          Hablar con Andrea por WhatsApp
        </button>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
          <a
            href={`tel:${SITE.telefonoDisplay.replace(/\s/g, '')}`}
            className="flex items-center gap-2 font-sans text-sm font-semibold text-andrea-deep transition-colors hover:text-andrea"
          >
            <Phone className="h-4 w-4 text-andrea" /> {SITE.telefonoDisplay}
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="flex items-center gap-2 font-sans text-sm font-semibold text-andrea-deep transition-colors hover:text-andrea"
          >
            <Mail className="h-4 w-4 text-andrea" /> {SITE.email}
          </a>
          <span className="flex items-center gap-2 font-sans text-sm text-slate-500">
            <Clock className="h-4 w-4 text-andrea" /> {SITE.horario}
          </span>
        </div>
      </motion.div>
    </section>
  )
}
