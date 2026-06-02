// =====================================================================
//  DATOS DEL NEGOCIO — DEMO
//  Reemplaza estos valores por los datos REALES de Andrea antes de publicar.
// =====================================================================

export const SITE = {
  nombre: 'Andrea Seguros de Salud',
  slogan: 'Protegemos lo que más importa.',

  // Número de WhatsApp en formato internacional SIN '+', espacios ni guiones.
  whatsappNumber: '56967891234', // DEMO  (+56 9 6789 1234)
  telefonoDisplay: '+56 9 6789 1234', // DEMO

  email: 'contacto@andreaseguros.cl', // DEMO
  horario: 'Lun–Vie 9:00–18:00 hrs',
  ubicacion: 'Santiago, Chile',

  instagram: 'https://instagram.com/andrea.seguros', // DEMO
  linkedin: 'https://linkedin.com/company/andrea-seguros', // DEMO
} as const

// Aseguradoras / clínicas aliadas (DEMO — reemplazar por logos reales)
export const PARTNERS: string[] = [
  'Banmédica',
  'Colmena',
  'Consalud',
  'Cruz Blanca',
  'Nueva Masvida',
  'Vida Tres',
  'Clínica Las Condes',
  'Clínica Dávila',
]

// Métricas (DEMO)
export const STATS = [
  { value: 1500, suffix: '+', label: 'Clientes asesorados' },
  { value: 12, suffix: '', label: 'Años de experiencia' },
  { value: 98, suffix: '%', label: 'Satisfacción' },
  { value: 20, suffix: '+', label: 'Aseguradoras' },
]
