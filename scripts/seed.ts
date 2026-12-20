// Carga inicial: los cursos y el código de prueba. Se puede correr más de una vez.
import { drizzle } from "drizzle-orm/postgres-js";
import { eq } from "drizzle-orm";
import postgres from "postgres";
import * as schema from "../lib/db/schema";
import { ACCREDITATION, DEFAULTS, SEED_COURSES } from "../content/courses";

type Db = ReturnType<typeof drizzle<typeof schema>>;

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
      .onConflictDoUpdate({ target: schema.courses.slug, set: { ...values, updatedAt: new Date() } })
      .returning({ id: schema.courses.id });
    await db.delete(schema.courseModules).where(eq(schema.courseModules.courseId, row.id));
    await db
      .insert(schema.courseModules)
      .values(c.modules.map(([title, summary], position) => ({ courseId: row.id, position, title, summary })));
  }
  await db.insert(schema.promoCodes).values({ code: "BIENVENIDA10", rate: "0.10" }).onConflictDoNothing();
  console.log(`Cargados ${SEED_COURSES.length} cursos.`);
}

// Ejecutado directamente (npm run db:seed).
if (process.argv[1]?.endsWith("seed.ts")) {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("Falta DATABASE_URL");
  const client = postgres(url, { max: 1, prepare: false });
  cargarCursos(drizzle(client, { schema })).finally(() => client.end());
}
