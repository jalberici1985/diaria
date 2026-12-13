// Dirección pública del sitio (en Vercel: variable NEXT_PUBLIC_SITE_URL).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

// Dirección pública definitiva (dominio propio). La usan el certificado (QR y pie) y el registro de certificados,
// para que los códigos siempre apunten al sitio oficial aunque se navegue desde otra dirección.
export const PUBLIC_URL = "https://www.diariacapacitacion.com.ar";

// Cuenta oficial de Instagram (sin @).
export const INSTAGRAM = "diaria.capacitacion";
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM}/`;

// Correo de contacto institucional.
export const EMAIL = "contacto@diariacapacitacion.com.ar";
