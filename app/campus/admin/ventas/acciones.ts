"use server";
// Acciones del panel de ventas: borrar compras (pruebas, pendientes viejas) y mandar el correo de repesca.
import { revalidatePath } from "next/cache";
import { eq, inArray } from "drizzle-orm";
import { requireAdmin } from "@/lib/auth/session";
import { db, schema } from "@/lib/db";
import { correoActivo, enviarCorreo } from "@/lib/email/enviar";
import { repescaAsunto, repescaHtml, repescaTexto } from "@/lib/email/plantillas";
import { agruparRepesca, cursosComprados, type OrdenVenta } from "@/lib/pagos/ventas";
import { inscripcionesPorCorreo } from "@/lib/pagos/ventas-db";
import { SITE_URL } from "@/lib/site";

/** Borra una compra del registro. No toca la inscripción ni la cuenta del estudiante. */
export async function eliminarOrden(id: number) {
  await requireAdmin();
  await db.delete(schema.orders).where(eq(schema.orders.id, id));
  revalidatePath("/campus/admin/ventas");
}

export type RepescaResult = { enviados: number; fallidos: number; omitidos: number; error?: string };

/** Manda un recordatorio por persona con los cursos que dejó sin pagar. */
export async function enviarRepesca(ids: number[]): Promise<RepescaResult> {
  await requireAdmin();
  if (!correoActivo()) return { enviados: 0, fallidos: 0, omitidos: 0, error: "Los correos automáticos no están activos (falta configurar Resend)." };
  if (!ids.length) return { enviados: 0, fallidos: 0, omitidos: 0 };
  const elegidas = await db.select().from(schema.orders).where(inArray(schema.orders.id, ids.slice(0, 500)));
  const emails = [...new Set(elegidas.map((o) => o.email))];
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
  }
  revalidatePath("/campus/admin/ventas");
  return { enviados, fallidos, omitidos: emails.length - grupos.length };
}
