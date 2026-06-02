import { useState } from 'react'
import { Send, ShieldCheck } from 'lucide-react'
import { openWhatsApp } from '../lib/whatsapp'

type FormState = {
  nombre: string
  telefono: string
  email: string
  tipo: string
  mensaje: string
}

const INITIAL: FormState = {
  nombre: '',
  telefono: '',
  email: '',
  tipo: '',
  mensaje: '',
}

const inputBase =
  'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-sans text-sm text-slate-800 placeholder:text-slate-400 transition-all duration-200 focus:border-andrea focus:bg-white focus:outline-none focus:ring-2 focus:ring-andrea/20'

export default function CotizadorForm() {
  const [form, setForm] = useState<FormState>(INITIAL)

  const update =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const msg =
      `Hola Andrea 👋, quiero cotizar un seguro de salud.\n` +
      `• Nombre: ${form.nombre}\n` +
      `• Teléfono: ${form.telefono}\n` +
      `• Email: ${form.email}\n` +
      `• Tipo de plan: ${form.tipo || 'No especificado'}` +
      (form.mensaje ? `\n• Mensaje: ${form.mensaje}` : '')
    openWhatsApp(msg)
  }

  return (
    <div className="w-full max-w-md rounded-3xl bg-white shadow-2xl shadow-andrea-deep/15 ring-1 ring-slate-100">
      {/* Header azul */}
      <div className="rounded-t-3xl bg-gradient-to-br from-andrea to-andrea-deep px-7 py-6 text-center">
        <div className="mb-1 inline-flex items-center gap-2 text-andrea-sky">
          <ShieldCheck className="h-5 w-5" />
          <span className="font-sans text-xs font-bold uppercase tracking-[0.18em]">
            Cotización gratuita
          </span>
        </div>
        <h2 className="font-display text-2xl font-extrabold text-white">Cotiza gratis tu plan</h2>
        <p className="mt-1 font-sans text-sm text-andrea-sky/80">
          Respuesta rápida por WhatsApp, sin compromiso.
        </p>
      </div>

      {/* Formulario */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 px-7 py-6">
        <input
          required
          type="text"
          value={form.nombre}
          onChange={update('nombre')}
          placeholder="Tu nombre completo"
          className={inputBase}
        />
        <input
          required
          type="tel"
          value={form.telefono}
          onChange={update('telefono')}
          placeholder="+56 9 XXXX XXXX"
          className={inputBase}
        />
        <input
          required
          type="email"
          value={form.email}
          onChange={update('email')}
          placeholder="tu@email.cl"
          className={inputBase}
        />
        <select
          required
          value={form.tipo}
          onChange={update('tipo')}
          className={`${inputBase} ${form.tipo === '' ? 'text-slate-400' : ''}`}
        >
          <option value="" disabled>
            Tipo de plan
          </option>
          <option value="Individual">Individual</option>
          <option value="Familiar">Familiar</option>
          <option value="Empresarial">Empresarial</option>
        </select>
        <textarea
          rows={3}
          value={form.mensaje}
          onChange={update('mensaje')}
          placeholder="¿Tienes alguna consulta específica? (opcional)"
          className={`${inputBase} resize-none`}
        />

        <button
          type="submit"
          className="andrea-cta-glow mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-acc-green py-4 font-display font-bold text-white transition-all duration-300 hover:bg-acc-green/90"
        >
          <Send className="h-4 w-4" />
          Cotizar Ahora
        </button>

        <p className="mt-1 text-center font-sans text-xs text-slate-400">
          🔒 Tu información es confidencial y nunca será compartida.
        </p>
      </form>
    </div>
  )
}
