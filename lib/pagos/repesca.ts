// Correo de repesca: un recordatorio por persona con los cursos que dejó sin pagar.
// Lo usan el botón del panel de ventas y el envío automático diario (/api/cron/repesca).
import "server-only";
import { and, gte, inArray, isNull, lte, eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { correoActivo, enviarCorreo } from "@/lib/email/enviar";
import { repescaAsunto, repescaHtml, repescaTexto } from "@/lib/email/plantillas";
import { agruparRepesca, cursosComprados, type OrdenVenta } from "./ventas";
import { inscripcionesPorCorreo } from "./ventas-db";
import { SITE_URL } from "@/lib/site";

export type RepescaResult = { enviados: number; fallidos: number; omitidos: number; error?: string };

/** Manda la repesca a las órdenes indicadas (solo las pendientes de cursos que la persona todavía no tiene). */
export async function mandarRepesca(ids: number[]): Promise<RepescaResult> {
  if (!correoActivo()) return { enviados: 0, fallidos: 0, omitidos: 0, error: "Los correos automáticos no están activos (falta configurar Resend)." };
  if (!ids.length) return { enviados: 0, fallidos: 0, omitidos: 0 };
  const elegidas = await db.select().from(schema.orders).where(inArray(schema.orders.id, ids.slice(0, 500)));
  const emails = [...new Set(elegidas.map((o) => o.email))];
  if (!emails.length) return { enviados: 0, fallidos: 0, omitidos: 0 };
  const todas = await db.select().from(schema.orders).where(inArray(schema.orders.email, emails));
  const comprados = cursosComprados(todas as OrdenVenta[], await inscripcionesPorCorreo());
  const grupos = agruparRepesca(elegidas as (typeof elegidas[number] & OrdenVenta)[], comprados);
  let enviados = 0;
  let fallidos = 0;
  for (const g of grupos) {
    const reciente = [...g.ordenes].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())[0];
    const d = {
      name: reciente.name,
      courses: g.cursos.map((c) => c.title),
      link: `${SITE_URL}/carrito?cursos=${g.cursos.map((c) => c.slug).join(",")}`,
      siteUrl: SITE_URL,
    };
    const ok = await enviarCorreo({
      to: g.email,
      subject: repescaAsunto(d),
      text: repescaTexto(d),
      html: repescaHtml(d),
      // un mismo clic repetido no duplica el correo
      idempotencia: `repesca-${g.ordenes.map((o) => o.id).join("-")}-${new Date().toISOString().slice(0, 10)}`,
    });
    if (ok) {
      enviados++;
      await db.update(schema.orders).set({ remindedAt: new Date() }).where(inArray(schema.orders.id, g.ordenes.map((o) => o.id)));
    } else fallidos++;
    if (grupos.length > 1) await new Promise((r) => setTimeout(r, 600)); // límite de envíos por segundo de Resend
  }
  return { enviados, fallidos, omitidos: emails.length - grupos.length };
}

/** Horas que se espera antes de la repesca automática y días hacia atrás que se miran. */
export const REPESCA_ESPERA_HORAS = 24;
export const REPESCA_VENTANA_DIAS = 7;

/** Repesca automática: compras pendientes de hace más de 24 horas (y menos de 7 días) que todavía no recibieron el correo. */
export async function repescaAutomatica(ahora = new Date()) {
  const hasta = new Date(ahora.getTime() - REPESCA_ESPERA_HORAS * 3600_000);
  const desde = new Date(ahora.getTime() - REPESCA_VENTANA_DIAS * 24 * 3600_000);
  const filas = await db
    .select({ id: schema.orders.id })
    .from(schema.orders)
    .where(
      and(
        eq(schema.orders.status, "pendiente"),
        isNull(schema.orders.remindedAt),
        gte(schema.orders.createdAt, desde),
        lte(schema.orders.createdAt, hasta),
      ),
    );
  return mandarRepesca(filas.map((f) => f.id));
}
