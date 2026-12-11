// Dirección pública del sitio (en Vercel: variable NEXT_PUBLIC_SITE_URL).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

// Cuenta oficial de Instagram (sin @).
export const INSTAGRAM = "diaria.pedagogia";
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM}/`;

// Correo de contacto institucional.
export const EMAIL = "contacto@diariacapacitacion.com.ar";
