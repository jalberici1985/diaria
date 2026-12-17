import { sql } from "drizzle-orm";
import * as schema from "@/lib/db/schema";
import { MESES_ACCESO, sumarMeses } from "./vigencia";

/** Vencimiento de una inscripción nueva: 6 meses desde hoy. */
export const nuevoVencimiento = () => sumarMeses(new Date(), MESES_ACCESO);

/**
 * Si la persona ya estaba inscripta (vuelve a pagar o la dan de alta otra vez), se renueva el acceso:
 * 6 meses desde hoy, o desde el vencimiento actual si todavía no llegó. El aviso de vencimiento vuelve a cero.
 */
export const renovarAcceso = {
  target: [schema.enrollments.userId, schema.enrollments.courseId],
  set: {
    accessUntil: sql`greatest(coalesce(${schema.enrollments.accessUntil}, ${schema.enrollments.createdAt} + interval '${sql.raw(String(MESES_ACCESO))} months'), now()) + interval '${sql.raw(String(MESES_ACCESO))} months'`,
    expiryNoticeAt: null,
  },
};
