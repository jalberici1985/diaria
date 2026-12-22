"use server";
// Panel de cursos: mostrar u ocultar y cambiar precios. Lo cambiado acá queda guardado aparte (admin_*)
// para que la sincronización de cada publicación (scripts/seed.ts) no lo pise.
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { requireAdmin } from "@/lib/auth/session";
import { db, schema } from "@/lib/db";
import { DEFAULTS, SEED_COURSES } from "@/content/courses";

/** Valores del sitio (content/courses.ts) para un curso. */
function base(slug: string) {
  const c = SEED_COURSES.find((x) => x.slug === slug);
  return c ? { priceArs: c.priceArs ?? DEFAULTS.priceArs, priceUsd: c.priceUsd ?? DEFAULTS.priceUsd, hidden: c.borrador } : null;
}

function refrescar(slug: string) {
  revalidatePath("/campus/admin/cursos");
  revalidatePath("/");
  revalidatePath("/cursos");
  revalidatePath(`/cursos/${slug}`);
}

export async function guardarCurso(_prev: string | null, form: FormData): Promise<string | null> {
  await requireAdmin();
  const id = Number(form.get("id"));
  const ars = Number(String(form.get("priceArs") ?? "").replace(/\./g, "").replace(",", "."));
  const usd = Number(String(form.get("priceUsd") ?? "").replace(",", "."));
  const visible = form.get("visible") === "on";
  if (!Number.isInteger(ars) || ars < 1 || ars > 10_000_000) return "El precio en pesos tiene que ser un número entero (sin centavos).";
  if (!Number.isFinite(usd) || usd < 0.01 || usd > 100_000) return "El precio en dólares no es válido.";
  const [c] = await db.select().from(schema.courses).where(eq(schema.courses.id, id));
  if (!c) return "No se encontró el curso.";
  const b = base(c.slug);
  const priceUsd = Math.round(usd * 100) / 100;
  await db
    .update(schema.courses)
    .set({
      priceArs: ars,
      priceUsd,
      hidden: !visible,
      // si coincide con lo del sitio, no hace falta guardarlo aparte
      adminPriceArs: b && b.priceArs === ars ? null : ars,
      adminPriceUsd: b && b.priceUsd === priceUsd ? null : priceUsd,
      adminHidden: b && b.hidden !== undefined && b.hidden === !visible ? null : !visible,
      updatedAt: new Date(),
    })
    .where(eq(schema.courses.id, id));
  refrescar(c.slug);
  return "ok";
}

/** Vuelve a los valores del sitio (content/courses.ts). */
export async function restaurarCurso(id: number) {
  await requireAdmin();
  const [c] = await db.select().from(schema.courses).where(eq(schema.courses.id, id));
  if (!c) return;
  const b = base(c.slug);
  await db
    .update(schema.courses)
    .set({
      adminPriceArs: null,
      adminPriceUsd: null,
      adminHidden: null,
      ...(b ? { priceArs: b.priceArs, priceUsd: b.priceUsd, ...(b.hidden === undefined ? {} : { hidden: b.hidden }) } : {}),
      updatedAt: new Date(),
    })
    .where(eq(schema.courses.id, id));
  refrescar(c.slug);
}

/** Publica un curso en preparación (oculto): pasa a verse en el catálogo y se puede comprar. */
export async function publicarCurso(id: number) {
  await requireAdmin();
  const [c] = await db.select().from(schema.courses).where(eq(schema.courses.id, id));
  if (!c || !c.hidden) return;
  const b = base(c.slug);
  await db
    .update(schema.courses)
    .set({ hidden: false, adminHidden: b && b.hidden === false ? null : false, updatedAt: new Date() })
    .where(eq(schema.courses.id, id));
  refrescar(c.slug);
  revalidatePath("/campus/admin/preparacion");
}
