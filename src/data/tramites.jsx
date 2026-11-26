// Fuente única de los trámites: la usan la sección del inicio, /tramites y /tramites/:slug.
// Los textos entre [CORCHETES] son datos locales que hay que completar con el municipio.

export const WHATSAPP = '542302211567'
export const TELEFONO = '+542302544039'

export const waLink = (mensaje) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`

export const TRAMITES = [
  {
    slug: 'tasas-municipales',
    titulo: 'Tasas municipales',
    resumen: 'Vencimientos, boletas y pagos',
    oficina: 'Rentas municipales',
    palabras: 'pagar boleta vencimiento deuda servicios',
    icon: <><path d="M14 3H6v18h12V7z" /><path d="M14 3v4h4M12 10v7M14 11.5c0-.8-.9-1.5-2-1.5s-2 .7-2 1.5.9 1.2 2 1.5 2 .7 2 1.5-.9 1.5-2 1.5-2-.7-2-1.5" /></>,
  },
  {
    slug: 'licencia-de-conducir',
    titulo: 'Licencia de conducir',
    resumen: 'Oficina de Tránsito: turnos y requisitos',
    oficina: 'Oficina de Tránsito',
    palabras: 'carnet registro manejar renovar renovacion turno cenat',
    icon: <><rect x="3" y="6" width="18" height="13" rx="2" /><circle cx="9" cy="12" r="2" /><path d="M14 11h4M14 14h3" /></>,
    detalle: {
      intro: 'La Oficina de Tránsito emite la Licencia Nacional de Conducir a vecinos con domicilio en Bernardo Larroudé. Elegí tu caso para ver qué tenés que llevar.',
      datos: [
        { label: 'Modalidad', valor: 'Presencial, con turno' },
        { label: 'Duración', valor: '[TIEMPO ESTIMADO]' },
        { label: 'Costo', valor: '[COSTO] + CENAT' },
      ],
      lugar: {
        direccion: '[DIRECCIÓN DE LA OFICINA DE TRÁNSITO]',
        horario: '[DÍAS Y HORARIO DE ATENCIÓN]',
      },
      tipos: [
        {
          id: 'original',
          label: 'Primera licencia',
          requisitos: [
            'DNI con domicilio en Bernardo Larroudé (original y fotocopia)',
            'Tener la edad mínima para la categoría que pedís',
            'Comprobante de pago del CENAT (Certificado Nacional de Antecedentes de Tránsito)',
            'Constancia de grupo sanguíneo y factor',
            'Vehículo en condiciones, con seguro y documentación, para el examen práctico',
          ],
          pasos: [
            'Pedí turno por WhatsApp',
            'Pagá el CENAT online y guardá el comprobante',
            'Hacé el curso de educación vial y el examen teórico',
            'Hacé el examen psicofísico (vista, oído y aptitud física)',
            'Rendí el examen práctico de manejo',
            'Retirá tu licencia',
          ],
        },
        {
          id: 'renovacion',
          label: 'Renovación',
          requisitos: [
            'DNI (original y fotocopia)',
            'Licencia anterior',
            'Comprobante de pago del CENAT',
            'No tener multas impagas',
          ],
          pasos: [
            'Pedí turno por WhatsApp',
            'Pagá el CENAT online y guardá el comprobante',
            'Hacé el examen psicofísico',
            'Retirá tu licencia renovada',
          ],
        },
        {
          id: 'duplicado',
          label: 'Extravío o robo',
          requisitos: [
            'DNI (original y fotocopia)',
            'Denuncia policial de extravío o robo',
            'Comprobante de pago del CENAT',
          ],
          pasos: [
            'Hacé la denuncia en la comisaría',
            'Pedí turno por WhatsApp',
            'Pagá el CENAT online y guardá el comprobante',
            'Retirá el duplicado',
          ],
        },
        {
          id: 'ampliacion',
          label: 'Cambio de categoría',
          requisitos: [
            'DNI (original y fotocopia)',
            'Licencia vigente',
            'Comprobante de pago del CENAT',
            'Vehículo de la nueva categoría, con seguro y documentación',
          ],
          pasos: [
            'Pedí turno por WhatsApp',
            'Pagá el CENAT online y guardá el comprobante',
            'Hacé el examen psicofísico',
            'Rendí el examen teórico y práctico de la nueva categoría',
            'Retirá tu licencia',
          ],
        },
      ],
      faq: [
        {
          p: '¿Puedo tramitarla si vivo en otra localidad?',
          r: 'No. La licencia se tramita en el municipio del domicilio que figura en tu DNI.',
        },
        {
          p: '¿Qué es el CENAT y dónde lo pago?',
          r: 'Es el Certificado Nacional de Antecedentes de Tránsito. Se paga online en el sitio oficial de la Agencia Nacional de Seguridad Vial. Podés traer el comprobante impreso o en el celular.',
        },
        {
          p: '¿Cuánto cuesta?',
          r: '[COSTO DE LA LICENCIA MUNICIPAL], más el CENAT. Consultá el valor actualizado por WhatsApp.',
        },
        {
          p: '¿Cuándo puedo renovarla?',
          r: '[CON CUÁNTOS DÍAS DE ANTICIPACIÓN SE PUEDE RENOVAR].',
        },
      ],
    },
  },
  {
    slug: 'guias-de-ganado',
    titulo: 'Guías de ganado',
    resumen: 'Acreditación para productores',
    oficina: 'Oficina de Guías',
    palabras: 'hacienda productores campo traslado vacunos',
    icon: <><path d="M4 18c2-1 3-4 3-7a5 5 0 0 1 10 0c0 3 1 6 3 7" /><path d="M9 18v2M15 18v2M7 9 4 7M17 9l3-2" /></>,
  },
  {
    slug: 'juzgado-de-faltas',
    titulo: 'Juzgado de Faltas',
    resumen: 'Consultas, actas y audiencias',
    oficina: 'Juzgado de Faltas',
    palabras: 'multa infraccion acta audiencia libre deuda',
    icon: <path d="M12 3v18M5 21h14M5 7h14M7 7l-3 7a3 3 0 0 0 6 0zM17 7l-3 7a3 3 0 0 0 6 0z" />,
  },
  {
    slug: 'accion-social',
    titulo: 'Acción social',
    resumen: 'Programas e inscripciones',
    oficina: 'Área de Acción Social',
    palabras: 'ayuda programas inscripcion asistencia',
    icon: <><path d="M3 11h4l3 3h4a2 2 0 0 0 0-4h-3" /><path d="M7 18h9l5-5-1.5-1.5L15 15M12 3.5a2 2 0 0 1 3 2.6L12 9 9 6.1a2 2 0 0 1 3-2.6z" /></>,
  },
  {
    slug: 'agua-potable',
    titulo: 'Agua potable',
    resumen: 'Planta potabilizadora y horarios',
    oficina: 'Planta potabilizadora',
    palabras: 'agua bidones horarios planta',
    icon: <><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" /><path d="M9 14a3 3 0 0 0 3 3" /></>,
  },
  {
    slug: 'impuesto-inmobiliario',
    titulo: 'Impuesto inmobiliario',
    resumen: 'Cuotas y consultas de Rentas',
    oficina: 'Rentas',
    palabras: 'casa terreno propiedad cuota rentas',
    icon: <path d="M3 20h18M5 20V10l7-5 7 5v10M10 20v-5h4v5" />,
  },
]

export const getTramite = (slug) => TRAMITES.find((t) => t.slug === slug)

const normalizar = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

export const buscarTramites = (q) => {
  const term = normalizar(q.trim())
  if (!term) return TRAMITES
  return TRAMITES.filter((t) => normalizar(`${t.titulo} ${t.resumen} ${t.palabras}`).includes(term))
}
