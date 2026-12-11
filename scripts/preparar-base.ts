// Se ejecuta en cada publicación de Vercel, antes de armar el sitio:
// 1) aplica las migraciones pendientes de drizzle/ (las ya aplicadas se saltean);
// 2) si la base está vacía, carga los 5 cursos y el código de prueba.
// Nunca borra datos de alumnos, avances ni certificados.
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import { count } from "drizzle-orm";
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
  const [{ n }] = await db.select({ n: count() }).from(schema.courses);
  if (n === 0) await cargarCursos(db);
  else console.log(`Base de datos: ${n} cursos ya cargados, no se tocan.`);
}

main()
  .catch((e) => {
    console.error("No se pudo preparar la base de datos:", e instanceof Error ? e.message : e);
    process.exit(1);
  })
  .finally(() => client.end());
