import { motion } from 'motion/react'
import { MessageCircle } from 'lucide-react'
import { openWhatsApp, MENSAJE_GENERICO } from '../lib/whatsapp'

export default function WhatsAppFloat() {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 1 }}
      onClick={() => openWhatsApp(MENSAJE_GENERICO)}
      aria-label="Escríbenos por WhatsApp"
      className="andrea-cta-glow group fixed bottom-6 right-6 z-50 flex items-center gap-0 overflow-hidden rounded-full bg-acc-green py-4 pl-4 pr-4 text-white shadow-xl transition-all duration-300 hover:gap-2 hover:pr-5"
    >
      <MessageCircle className="h-6 w-6 shrink-0" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap font-display text-sm font-bold transition-all duration-300 group-hover:max-w-[160px]">
        Escríbenos
      </span>
    </motion.button>
  )
}
