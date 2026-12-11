// Se ejecuta en cada publicación de Vercel, antes de armar el sitio:
// 1) aplica las migraciones pendientes de drizzle/ (las ya aplicadas se saltean);
// 2) sincroniza el catálogo de los 5 cursos con content/courses.ts (textos, módulos y precios) y el código de prueba.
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

async function main() {
  await migrate(db, { migrationsFolder: "./drizzle" });
  console.log("Base de datos: migraciones al día.");
  await cargarCursos(db);
}

main()
  .catch((e) => {
    console.error("No se pudo preparar la base de datos:", e instanceof Error ? e.message : e);
    process.exit(1);
  })
  .finally(() => client.end());
