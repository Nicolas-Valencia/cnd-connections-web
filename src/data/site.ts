// Fuente única de datos del sitio: contacto, precios y paquetes.
// Si cambia un precio, se cambia aquí y se actualiza en todas las páginas.
// Fuente de los precios: ~/.claude/CLAUDE.md (acordados nov. 2026).

export const SITE = {
  name: 'CnD Connections',
  // Dominio supuesto: confirmar con Nicolás antes de publicar.
  url: 'https://cndconnections.com',
  city: 'Armenia, Quindío',
  region: 'Eje Cafetero',
  whatsappNumber: '573016842946',
  whatsappDisplay: '+57 301 684 2946',
  // El dominio cndconnections.com es de Nicolás (Hostinger), pero aún no tiene buzón (sin registros MX, 2026-12-15).
  // Mientras esté vacío, la web no muestra correo. Cuando exista, poner aquí p. ej. 'contacto@cndconnections.com'.
  email: '',
  instagram: 'https://www.instagram.com/cndconnections/',
  instagramHandle: '@cndconnections',
  atendiiaUrl: 'https://atendiia.com',
  atendiiaDemoUrl: 'https://app.atendiia.com/demo',
  founder: 'Nicolás Valencia',
  // Mostrar el texto de "primeros consultorios" (sin cifras de descuento).
  showFoundersNote: true,
};

export function wa(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const cop = (n: number) =>
  '$' + n.toLocaleString('es-CO', { maximumFractionDigits: 0 }).replace(/,/g, '.');

export const MSG = {
  general: 'Hola, vi la página de CnD Connections y quiero hablar de un proyecto.',
  clinica: 'Hola, tengo un consultorio/clínica y quiero saber más de los paquetes de CnD Connections.',
  consultorioDigital: 'Hola, me interesa el paquete Consultorio Digital. ¿Cuándo podemos hablar?',
  clinicaDigital: 'Hola, me interesa el paquete Clínica Digital. ¿Cuándo podemos hablar?',
  atendiia: 'Hola, quiero ver la demostración de AtendiIA en mi consultorio.',
  software: 'Hola, necesito una web o un sistema a la medida. Te cuento mi idea:',
  web: 'Hola, quiero cotizar una página web para mi negocio.',
  diseno: 'Hola, quiero cotizar diseño de marca o manejo de redes.',
  marca: 'Hola, quiero cotizar el diseño de la marca de mi negocio (logo e identidad).',
  redes: 'Hola, quiero cotizar el manejo de las redes sociales de mi negocio.',
  piezas: 'Hola, necesito unas piezas gráficas para mi negocio. Te cuento:',
};

// Paquetes para consultorios y clínicas (línea 1).
export const PACKAGES = [
  {
    id: 'consultorio',
    name: 'Consultorio Digital',
    forWho: 'Un profesional con agenda propia: odontología, dermatología, estética, terapias.',
    setup: 1_200_000,
    monthly: 199_000,
    msg: MSG.consultorioDigital,
    includes: [
      'Página web del consultorio: servicios, ubicación, horarios y botón de WhatsApp',
      'AtendiIA para 1 profesional: agenda citas por WhatsApp las 24 horas',
      'Conexión con la API oficial de WhatsApp de Meta',
      'Implementación en persona: servicios, horarios y pruebas',
      'Capacitación para ti y tu recepción',
      'Mantenimiento de la web y soporte cada mes',
    ],
  },
  {
    id: 'clinica',
    name: 'Clínica Digital',
    forWho: 'Clínicas y centros con 2 a 5 profesionales y varias especialidades.',
    setup: 2_400_000,
    monthly: 319_000,
    msg: MSG.clinicaDigital,
    includes: [
      'Web completa de la clínica: especialidades, equipo, servicios y ubicación',
      'AtendiIA para 2 a 5 profesionales, con la agenda de cada uno',
      'Conexión con la API oficial de WhatsApp de Meta',
      'Implementación en persona con todo tu equipo',
      'Capacitación para profesionales y recepción',
      'Mantenimiento de la web y soporte cada mes',
    ],
  },
] as const;

// Piezas sueltas (para quien ya tiene web o solo quiere el bot).
export const SINGLES = {
  atendiia: { monthly: 149_000, setup: 350_000 },
  webPresencia: 1_000_000,
  webClinica: 2_000_000,
  mantenimiento: 80_000,
  sistemasDesde: 3_000_000,
};

// Canal escrito para trámites (privacidad, etc.): el correo si existe; si no, WhatsApp.
export const writtenChannel = SITE.email
  ? { href: `mailto:${SITE.email}`, label: SITE.email }
  : { href: wa('Hola, quiero hacer una solicitud sobre mis datos personales.'), label: `WhatsApp ${SITE.whatsappDisplay}` };
