// Dirección pública del sitio (en Vercel: variable NEXT_PUBLIC_SITE_URL).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

// Dirección pública definitiva (dominio propio). La usan el certificado (QR y pie) y el registro de certificados,
// para que los códigos siempre apunten al sitio oficial aunque se navegue desde otra dirección.
export const PUBLIC_URL = "https://www.diariacapacitacion.com.ar";

// Cuenta oficial de Instagram (sin @).
export const INSTAGRAM = "diaria.capacitacion";
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM}/`;

// Página de empresa en LinkedIn. LINKEDIN_ORG_ID es el número que aparece en la dirección del panel de administración
// de la página (linkedin.com/company/<número>/admin/): con él, el certificado agregado al perfil muestra el logo de DIARIA.
export const LINKEDIN_URL = "https://www.linkedin.com/company/diaria-capacitacion/";
export const LINKEDIN_NOMBRE = "DIARIA Capacitación";
export const LINKEDIN_ORG_ID = "145624029";

// Correo de contacto institucional.
export const EMAIL = "contacto@diariacapacitacion.com.ar";

/** Pedido de propuesta para instituciones: correo con un borrador listo para completar */
const PROPUESTA_CUERPO = [
  "Hola, equipo de DIARIA:",
  "",
  "Institución:",
  "Nivel educativo:",
  "Cantidad aproximada de docentes:",
  "Qué nos interesa (equipo, a medida o en colaboración):",
  "Temas o necesidades:",
  "Fechas tentativas:",
  "",
  "Nombre y cargo de contacto:",
].join("\n");
/** WhatsApp solo para instituciones, como complemento del mail (por ahora, el celular del director). */
export const WHATSAPP_INSTITUCIONES = `https://wa.me/5491140875035?text=${encodeURIComponent("Hola, quisiera recibir una propuesta de DIARIA para mi institución.")}`;
export const PROPUESTA_HREF = `mailto:${EMAIL}?subject=${encodeURIComponent("Propuesta para instituciones")}&body=${encodeURIComponent(PROPUESTA_CUERPO)}`;
