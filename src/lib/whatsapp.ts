import { SITE } from './site'

/** Construye una URL de WhatsApp (wa.me) con el mensaje ya codificado. */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`
}

/** Abre WhatsApp en una pestaña nueva con el mensaje indicado. */
export function openWhatsApp(message: string): void {
  window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
}

/** Mensaje genérico para el botón flotante y CTAs simples. */
export const MENSAJE_GENERICO =
  'Hola Andrea 👋, me gustaría recibir asesoría sobre un seguro de salud.'

/** Mensaje para el CTA de un plan específico. */
export function mensajePlan(plan: string): string {
  return `Hola Andrea 👋, quiero cotizar el plan *${plan}* de seguro de salud.`
}
