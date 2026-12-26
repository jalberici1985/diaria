// Reseñas públicas de los cursos: reglas puras (validación, firma y promedio). La base está en resenas-datos.ts.
// Nada se publica sin la aprobación del director: toda reseña nueva o editada vuelve a «pendiente».

export const MAX_RESENA = 800;
/** Las estrellas del curso se muestran recién con esta cantidad de reseñas aprobadas. */
export const MIN_RESENAS_PUBLICAS = 3;
/** Días después del certificado en que sale el correo que pide la reseña (y hasta cuándo se intenta). */
export const DIAS_PEDIDO_RESENA = 2;
export const DIAS_MAX_PEDIDO_RESENA = 14;

export const ROLES_RESENA = [
  "Docente de nivel inicial",
  "Docente de nivel primario",
  "Docente de nivel secundario",
  "Docente de nivel superior",
  "Docente universitario/a",
  "Profesional de la salud",
  "Directivo/a o coordinador/a",
  "Estudiante de profesorado o posgrado",
] as const;

/** Firma pública a partir del nombre de la cuenta: nombre y la inicial del apellido («María Gómez» → «María G.»). */
export function firmaCorta(nombre: string) {
  const partes = nombre.replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
  if (!partes.length) return "Estudiante de DIARIA";
  const cap = (s: string) => s.charAt(0).toLocaleUpperCase("es") + s.slice(1).toLocaleLowerCase("es");
  if (partes.length === 1) return cap(partes[0]);
  return `${cap(partes[0])} ${partes[partes.length - 1].charAt(0).toLocaleUpperCase("es")}.`;
}

export type ResenaForm = { rating: number; comment: string; role: string; place: string; anonima: boolean };

/** Valida el formulario: estrellas de 1 a 5, comentario de hasta 800 caracteres, rol de la lista y lugar breve. */
export function leerResena(get: (k: string) => unknown): ResenaForm | null {
  const rating = Number(get("estrellas"));
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return null;
  const limpio = (v: unknown, max: number) =>
    String(v ?? "")
      .replace(/[<>]/g, "")
      .replace(/[ \t]+/g, " ")
      .trim()
      .slice(0, max);
  const role = limpio(get("rol"), 60);
  return {
    rating,
    comment: limpio(get("comentario"), MAX_RESENA),
    role: (ROLES_RESENA as readonly string[]).includes(role) ? role : "",
    place: limpio(get("lugar"), 40),
    anonima: get("anonima") === "si",
  };
}

/** Promedio con un decimal y cantidad. `visible` es falso hasta juntar MIN_RESENAS_PUBLICAS. */
export function resumenResenas(ratings: number[]) {
  const n = ratings.length;
  const promedio = n ? Math.round((ratings.reduce((a, b) => a + b, 0) / n) * 10) / 10 : 0;
  return { n, promedio, visible: n >= MIN_RESENAS_PUBLICAS };
}

/** «4,8» con coma decimal. */
export const promedioTexto = (p: number) => p.toFixed(1).replace(".", ",");

/** Firma completa que se ve en el sitio: «María G. · Docente de nivel superior · Córdoba». */
export const firmaPublica = (r: { displayName: string; role: string; place: string }) => [r.displayName, r.role, r.place].filter(Boolean).join(" · ");
