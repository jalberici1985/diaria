import Image from "next/image";
import Link from "next/link";
import { eq } from "drizzle-orm";
import type { SessionUser } from "@/lib/auth/session";
import { db, schema } from "@/lib/db";
import { GUIAS, guiaDisponible, type Guia } from "@/lib/guias";

/** Guías compradas por el estudiante (el administrador ve todas las disponibles). */
export async function guiasDelUsuario(user: SessionUser): Promise<Guia[]> {
  if (user.role === "admin") return GUIAS.filter(guiaDisponible);
  const filas = await db.select().from(schema.guidePurchases).where(eq(schema.guidePurchases.userId, user.id));
  const slugs = new Set(filas.map((f) => f.guideSlug));
  return GUIAS.filter((g) => slugs.has(g.slug) && guiaDisponible(g));
}

export default function MisGuias({ guias }: { guias: Guia[] }) {
  if (!guias.length) return null;
  return (
    <section className="px-4 pb-10">
      <div className="mx-auto max-w-6xl space-y-4">
        <div>
          <h2 className="text-xl font-bold text-navy">Mis guías</h2>
          <p className="text-sm text-slate-600">Cada descarga lleva tu nombre en el pie de página: es una licencia de uso personal.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {guias.map((g) => (
            <div key={g.slug} className="flex gap-4 rounded-2xl border border-line bg-white p-4">
              <div className="relative aspect-[1/1.414] w-24 shrink-0 overflow-hidden rounded-md shadow-sm">
                <Image src={g.portada} alt="" fill sizes="96px" className="object-cover" />
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="text-[0.7rem] font-semibold tracking-wider text-brand">GUÍAS DIARIA · N.º {g.numero}</span>
                <h3 className="text-base font-bold leading-snug text-navy">{g.titulo}</h3>
                <p className="mt-1 text-xs text-slate-500">PDF · {g.paginas} páginas</p>
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-3">
                  <a
                    href={`/campus/guias/${g.slug}/descargar`}
                    className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-navy"
                  >
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Descargar PDF
                  </a>
                  <Link href={`/cursos/${g.curso.slug}`} className="text-xs font-semibold text-brand hover:underline">
                    Curso para profundizar →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
