import Image from "next/image";
import { eq } from "drizzle-orm";
import type { SessionUser } from "@/lib/auth/session";
import { db, schema } from "@/lib/db";
import { GUIAS, GUIAS_TODAS, guiaDisponible, type Guia } from "@/lib/guias";
import { kitDeGuia } from "@/lib/kits";

/** Guías compradas por el estudiante (el administrador ve todas las disponibles). */
export async function guiasDelUsuario(user: SessionUser): Promise<Guia[]> {
  if (user.role === "admin") return GUIAS_TODAS.filter(guiaDisponible);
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
          <p className="text-sm text-slate-600">Cada PDF lleva tu nombre en el pie de página y los kits traen recursos de Word y Excel para editar (también se abren con Google Docs y Sheets). Licencia de uso personal.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {guias.map((g) => (
            <div key={g.slug} className="flex gap-4 rounded-2xl border border-line bg-white p-4">
              <div className="relative aspect-[1/1.414] w-24 shrink-0 self-start overflow-hidden rounded-md shadow-md ring-1 ring-black/5 sm:w-28">
                <Image src={g.portada} alt="" fill sizes="112px" className="object-contain" />
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="text-[0.7rem] font-semibold tracking-wider text-brand">
                  GUÍAS DIARIA · N.º {g.numero}
                  {g.borrador && <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-[0.65rem] tracking-normal text-amber-800">Borrador, oculta al público</span>}
                </span>
                <h3 className="text-base font-bold leading-snug text-navy">{g.titulo}</h3>
                <p className="mt-1 text-xs text-slate-500">
                  PDF · {g.paginas} páginas{kitDeGuia(g.slug) ? ` · ${kitDeGuia(g.slug)!.titulo} (10 recursos editables)` : ""}
                </p>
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
                  {kitDeGuia(g.slug) && (
                    <a
                      href={`/campus/guias/${g.slug}/kit`}
                      className="inline-flex items-center gap-2 rounded-full border border-brand px-4 py-2 text-sm font-bold text-brand hover:bg-mint"
                    >
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Descargar kit (Word y Excel)
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
