"use server";
// Acciones del panel de ventas: borrar compras (pruebas, pendientes viejas) y mandar el correo de repesca.
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { requireAdmin } from "@/lib/auth/session";
import { db, schema } from "@/lib/db";
import { mandarRepesca, type RepescaResult } from "@/lib/pagos/repesca";

/** Borra una compra del registro. No toca la inscripción ni la cuenta del estudiante. */
export async function eliminarOrden(id: number) {
  await requireAdmin();
  await db.delete(schema.orders).where(eq(schema.orders.id, id));
  revalidatePath("/campus/admin/ventas");
}

/** Manda un recordatorio por persona con los cursos que dejó sin pagar. */
export async function enviarRepesca(ids: number[]): Promise<RepescaResult> {
  await requireAdmin();
  const r = await mandarRepesca(ids);
  revalidatePath("/campus/admin/ventas");
  return r;
}
