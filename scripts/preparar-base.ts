// Se ejecuta en cada publicación de Vercel, antes de armar el sitio:
// 1) aplica las migraciones pendientes de drizzle/ (las ya aplicadas se saltean);
// 2) sincroniza el catálogo de los cursos con content/courses.ts (textos, módulos y precios) y el código de prueba.
// Nunca borra datos de alumnos, avances ni certificados.
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";
import * as schema from "../lib/db/schema";
import { cargarCursos } from "./seed";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("Falta la variable DATABASE_URL en Vercel (Settings → Environment Variables).");
  process.exit(1);
}

const client = postgres(url, { max: 1, prepare: false, onnotice: () => {} });
const db = drizzle(client, { schema });

// Si se publican dos versiones a la vez (vista previa y producción), la segunda espera a que termine la primera:
// sin esto, las dos aplicaban migraciones y cargaban el catálogo al mismo tiempo y una fallaba.
const CANDADO = 470_122_026;

async function main() {
  await client`select pg_advisory_lock(${CANDADO})`;
  try {
    await migrate(db, { migrationsFolder: "./drizzle" });
    console.log("Base de datos: migraciones al día.");
    await cargarCursos(db);
  } finally {
    await client`select pg_advisory_unlock(${CANDADO})`;
  }
}

main()
  .catch((e) => {
    console.error("No se pudo preparar la base de datos:", e instanceof Error ? e.message : e);
    process.exit(1);
  })
  .finally(() => client.end());
