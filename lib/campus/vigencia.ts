/** Vigencia del acceso a cada curso: 6 meses desde la inscripción (o desde la última renovación). */
export const MESES_ACCESO = 6;
/** Días antes del vencimiento en que se avisa al estudiante. */
export const DIAS_AVISO = 30;

/** Suma meses sin desbordar a fin de mes (31 de agosto + 6 meses = 28 o 29 de febrero). */
export function sumarMeses(d: Date, meses: number): Date {
  const r = new Date(d.getTime());
  const dia = r.getUTCDate();
  r.setUTCDate(1);
  r.setUTCMonth(r.getUTCMonth() + meses);
  const ultimo = new Date(Date.UTC(r.getUTCFullYear(), r.getUTCMonth() + 1, 0)).getUTCDate();
  r.setUTCDate(Math.min(dia, ultimo));
  return r;
}

/** Hasta cuándo dura el acceso: la fecha guardada o, si no hay, 6 meses desde la inscripción. */
export function accesoHasta(createdAt: Date, accessUntil: Date | null): Date {
  return accessUntil ?? sumarMeses(createdAt, MESES_ACCESO);
}

export type EstadoAcceso = "vigente" | "por-vencer" | "vencido";

export function estadoAcceso(hasta: Date, ahora: Date = new Date()): EstadoAcceso {
  if (hasta.getTime() <= ahora.getTime()) return "vencido";
  if (hasta.getTime() - ahora.getTime() <= DIAS_AVISO * 86_400_000) return "por-vencer";
  return "vigente";
}

/** Fecha en castellano y hora de Argentina, por ejemplo «17 de junio de 2027». */
export function fechaLarga(d: Date): string {
  return d.toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Argentina/Buenos_Aires" });
}
