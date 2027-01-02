// Carga inicial: los cursos y el código de prueba. Se puede correr más de una vez.
import { drizzle } from "drizzle-orm/postgres-js";
import { PROMOS } from "../content/promos";
import { eq, sql } from "drizzle-orm";
import postgres from "postgres";
import * as schema from "../lib/db/schema";
import { ACCREDITATION, DEFAULTS, SEED_COURSES } from "../content/courses";

// Sirve tanto la base como una transacción abierta (preparar-base.ts carga todo dentro de una).
type Db = Pick<ReturnType<typeof drizzle<typeof schema>>, "insert" | "delete">;

export async function cargarCursos(db: Db) {
  for (const [i, c] of SEED_COURSES.entries()) {
    const values = {
      slug: c.slug,
      category: c.category,
      title: c.title,
      duration: DEFAULTS.duration,
      modality: DEFAULTS.modality,
      purpose: c.purpose,
      deliverable: c.deliverable,
      rationale: c.rationale,
      audience: c.audience,
      objective: c.objective,
      accreditation: ACCREDITATION,
      banner: c.banner,
      priceArs: c.priceArs ?? DEFAULTS.priceArs,
      priceUsd: c.priceUsd ?? DEFAULTS.priceUsd,
      position: i,
      // borrador: oculto al público; sin el campo, se respeta lo que haya en la base (cursos ocultos a mano)
      ...(c.borrador === undefined ? {} : { hidden: c.borrador }),
    };
    const [row] = await db
      .insert(schema.courses)
      .values(values)
      .onConflictDoUpdate({
        target: schema.courses.slug,
        set: {
          ...values,
          // lo cambiado desde el panel de administración tiene prioridad sobre content/courses.ts
          priceArs: sql`coalesce(${schema.courses.adminPriceArs}, excluded.price_ars)`,
          priceUsd: sql`coalesce(${schema.courses.adminPriceUsd}, excluded.price_usd)`,
          // sin «borrador» en content/courses.ts se mantiene la visibilidad que ya tenía
          hidden:
            c.borrador === undefined
              ? sql`coalesce(${schema.courses.adminHidden}, ${schema.courses.hidden})`
              : sql`coalesce(${schema.courses.adminHidden}, excluded.hidden)`,
          updatedAt: new Date(),
        },
      })
      .returning({ id: schema.courses.id });
    await db.delete(schema.courseModules).where(eq(schema.courseModules.courseId, row.id));
    await db
      .insert(schema.courseModules)
      .values(c.modules.map(([title, summary], position) => ({ courseId: row.id, position, title, summary })));
  }
  await db.insert(schema.promoCodes).values({ code: "BIENVENIDA10", rate: "0.10" }).onConflictDoNothing();
  for (const p of PROMOS) {
    const v = { rate: p.rate.toFixed(3), active: p.activo ?? true, expiresAt: p.hasta ? new Date(p.hasta) : null };
    await db.insert(schema.promoCodes).values({ code: p.code, ...v }).onConflictDoUpdate({ target: schema.promoCodes.code, set: v });
  }
  console.log(`Cargados ${SEED_COURSES.length} cursos.`);
}

// Ejecutado directamente (npm run db:seed).
if (process.argv[1]?.endsWith("seed.ts")) {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("Falta DATABASE_URL");
  const client = postgres(url, { max: 1, prepare: false });
  cargarCursos(drizzle(client, { schema })).finally(() => client.end());
}
