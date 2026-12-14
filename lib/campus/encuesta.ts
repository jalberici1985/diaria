// Encuesta de satisfacción optativa, después del certificado (escala de 1 a 5 y un comentario abierto).
export const PREGUNTAS_ENCUESTA = [
  "El curso cumplió con lo que esperaba.",
  "Los contenidos y los materiales fueron claros y útiles.",
  "Lo que aprendí me sirve para aplicarlo en mi práctica docente.",
  "Recomendaría este curso a otros docentes.",
] as const;

export const ESCALA = ["Muy en desacuerdo", "En desacuerdo", "Ni de acuerdo ni en desacuerdo", "De acuerdo", "Muy de acuerdo"] as const;

export const PREGUNTA_ABIERTA = "¿Qué te gustó más y qué mejorarías o agregarías al curso?";
export const MAX_COMENTARIO = 1500;

/** Valida las respuestas del formulario: cuatro números enteros de 1 a 5 y un comentario de hasta 1500 caracteres. */
export function leerEncuesta(get: (k: string) => unknown) {
  const qs = [1, 2, 3, 4].map((i) => Number(get(`q${i}`)));
  if (qs.some((v) => !Number.isInteger(v) || v < 1 || v > 5)) return null;
  const comment = String(get("comentario") ?? "")
    .trim()
    .slice(0, MAX_COMENTARIO);
  return { q1: qs[0], q2: qs[1], q3: qs[2], q4: qs[3], comment };
}
