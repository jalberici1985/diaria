"use server";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { requireAdmin } from "@/lib/auth/session";
import { db, schema } from "@/lib/db";

const refrescar = () => {
  revalidatePath("/campus/admin", "layout");
  revalidatePath("/cursos", "layout");
  revalidatePath("/");
};

/** Aprobar, rechazar o volver a pendiente una reseña. Solo las aprobadas se ven en el sitio. */
export async function moderarResena(id: number, status: "aprobada" | "rechazada" | "pendiente") {
  await requireAdmin();
  await db
    .update(schema.reviews)
    .set({ status, reviewedAt: status === "pendiente" ? null : new Date() })
    .where(eq(schema.reviews.id, id));
  refrescar();
}

/** Respuesta pública de DIARIA debajo de la reseña (vacía para quitarla). */
export async function responderResena(id: number, form: FormData) {
  await requireAdmin();
  const reply = String(form.get("respuesta") ?? "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, 600);
  await db.update(schema.reviews).set({ reply }).where(eq(schema.reviews.id, id));
  refrescar();
}

/** Borra la reseña del todo (insultos, spam o pedido del estudiante). */
export async function borrarResena(id: number) {
  await requireAdmin();
  await db.delete(schema.reviews).where(eq(schema.reviews.id, id));
  refrescar();
}
