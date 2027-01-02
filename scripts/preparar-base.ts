// Se ejecuta en cada publicación de Vercel, antes de armar el sitio:
// 1) aplica las migraciones pendientes de drizzle/ (las ya aplicadas se saltean);
// 2) sincroniza el catálogo de los cursos con content/courses.ts (textos, módulos y precios) y el código de prueba.
// Nunca borra datos de alumnos, avances ni certificados.
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";
import { sql } from "drizzle-orm";
import * as schema from "../lib/db/schema";
import { cargarCursos } from "./seed";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("Falta la variable DATABASE_URL en Vercel (Settings → Environment Variables).");
  process.exit(1);
}

const client = postgres(url, { max: 1, prepare: false, onnotice: () => {} });
const db = drizzle(client, { schema });

// Si se publican dos versiones a la vez (vista previa y producción), la segunda espera a que termine la primera.
// La conexión pasa por el «Transaction pooler» de Supabase: un candado de sesión no sirve ahí (cada consulta
// puede ir a otra conexión y el candado no protege nada), por eso el catálogo se carga dentro de UNA transacción
// con un candado de transacción, que se libera solo al terminar. Si aun así falla (corte de red, choque), reintenta.
const CANDADO = 470_122_026;

async function intento() {
  await migrate(db, { migrationsFolder: "./drizzle" });
  console.log("Base de datos: migraciones al día.");
  await db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(${CANDADO})`);
    await cargarCursos(tx);
  });
}

async function main() {
  for (let n = 1; ; n++) {
    try {
      return await intento();
    } catch (e) {
      if (n >= 4) throw e;
      console.warn(`Intento ${n} fallido (${e instanceof Error ? e.message : e}); reintento en ${n * 10} s.`);
      await new Promise((r) => setTimeout(r, n * 10_000));
    }
  }
}

main()
  .catch((e) => {
    console.error("No se pudo preparar la base de datos:", e instanceof Error ? e.message : e);
    process.exit(1);
  })
  .finally(() => client.end());
