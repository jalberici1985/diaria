import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCart from "@/components/AddToCart";
import { GUIAS, PREFIJO_GUIA, guiaDisponible, guiaPorSlug, precioGuia } from "@/lib/guias";
import { COMBO_GUIA_ARS, COMBO_GUIA_USD, finRebaja, formatArs, formatUsd } from "@/lib/pricing";
import { kitDeGuia } from "@/lib/kits";
import { getCourseBySlug } from "@/lib/catalog";
import ComboCursoGuia from "@/components/ComboCursoGuia";

type Params = { params: Promise<{ slug: string }> };

// Se regenera cada hora: así la rebaja termina sola en la fecha prevista.
export const revalidate = 3600;

export function generateStaticParams() {
  return GUIAS.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Params) {
  const g = guiaPorSlug((await params).slug);
  if (!g) return { title: "Biblioteca" };
  return {
    title: g.titulo,
    description: g.subtitulo || g.descripcion,
    openGraph: { title: g.titulo, description: g.subtitulo || g.descripcion, images: [{ url: g.portada, width: 800, height: 1131 }] },
  };
}

export default async function GuiaPagina({ params }: Params) {
  const g = guiaPorSlug((await params).slug);
  if (!g) notFound();
  const ok = guiaDisponible(g);
  const kit = kitDeGuia(g.slug);
  const pg = precioGuia();
  const curso = ok ? await getCourseBySlug(g.curso.slug) : null;

  return (
    <article className="px-4 py-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <Link href="/biblioteca" className="text-xs font-semibold text-brand hover:underline">
          ← Todas las guías
        </Link>

        <div className="grid items-start gap-6 rounded-2xl border border-line bg-white p-5 sm:p-8 md:grid-cols-[260px_minmax(0,1fr)] md:gap-10">
          <div className="mx-auto w-44 space-y-4 md:sticky md:top-24 md:w-full">
            <div className="relative aspect-[1/1.414] overflow-hidden rounded-md shadow-xl ring-1 ring-black/5">
              <Image src={g.portada} alt={`Portada de la guía N.º ${g.numero}`} fill priority sizes="260px" className="object-cover" />
            </div>
            {ok && (
              <div className="hidden space-y-3 rounded-xl bg-surf p-4 md:block">
                <p className="flex flex-col leading-tight">
                  {pg.listArs ? <span className="mb-0.5 text-[0.7rem] font-bold tracking-wide text-brand uppercase">Precio promocional hasta el {finRebaja()}</span> : null}
                  <span className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-2xl font-extrabold text-navy">{formatArs(pg.priceArs)}</span>
                    {pg.listArs ? <s className="text-sm font-semibold text-slate-400">{formatArs(pg.listArs)}</s> : null}
                  </span>
                  <span className="mt-0.5 text-xs text-slate-500">
                    {formatUsd(pg.priceUsd)} {pg.listUsd ? <s className="text-slate-400">{formatUsd(pg.listUsd)}</s> : null} · pago desde el exterior
                  </span>
                </p>
                <AddToCart slug={PREFIJO_GUIA + g.slug} size="grande" />
              </div>
            )}
          </div>

          <div className="min-w-0 space-y-5">
            <div>
              <span className="text-xs font-semibold tracking-wider text-brand">GUÍAS DIARIA · N.º {g.numero}</span>
              <h1 className="mt-1 text-2xl font-bold leading-tight text-navy sm:text-3xl">{g.titulo}</h1>
              {g.subtitulo && <p className="mt-1 text-slate-600">{g.subtitulo}</p>}
            </div>

            <p className="border-y border-line py-3 text-sm text-slate-600">
              PDF para descargar{kit ? " + kit de 10 recursos editables en Word y Excel" : ""} · Castellano
            </p>

            {!ok && <p className="rounded-xl bg-surf p-4 text-sm font-semibold text-slate-600">Próximamente en la Biblioteca.</p>}

            <section>
              <h2 className="mb-1 font-semibold text-brand">Resumen</h2>
              <p className="text-sm leading-relaxed text-slate-700">{g.descripcion}</p>
            </section>

            <section>
              <h2 className="mb-2 font-semibold text-navy">Qué vas a lograr</h2>
              <ul className="space-y-1.5 text-sm text-slate-700">
                {g.logros.map((l) => (
                  <li key={l} className="flex gap-2">
                    <span className="text-brand">✓</span>
                    {l}
                  </li>
                ))}
              </ul>
            </section>

            {kit && (
              <section className="rounded-xl border-2 border-brand/25 bg-mint/40 p-4">
                <h2 className="font-semibold text-navy">
                  <span aria-hidden="true">🎁 </span>Incluye el {kit.titulo}
                </h2>
                <p className="mt-1 text-sm text-slate-700">
                  Diez recursos editables para usar en tus clases desde el primer día. Se abren con Word y Excel o con Google Docs y Sheets.
                </p>
                <ul className="mt-3 grid gap-1.5 text-sm text-slate-700 sm:grid-cols-2">
                  {kit.recursos.map((r) => (
                    <li key={r.nombre} className="flex gap-2">
                      <span
                        className={`mt-0.5 h-fit shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold ${r.formato === "Excel" ? "bg-emerald-100 text-emerald-800" : "bg-sky-100 text-sky-800"}`}
                      >
                        {r.formato}
                      </span>
                      {r.nombre}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {curso && (
              <ComboCursoGuia
                desde="guia"
                cursoSlug={curso.slug}
                cursoTitulo={curso.title}
                guiaClave={PREFIJO_GUIA + g.slug}
                guiaTitulo={`guía N.º ${g.numero}`}
                portada={g.portada}
                totalArs={curso.priceArs + COMBO_GUIA_ARS}
                totalUsd={Math.round((curso.priceUsd + COMBO_GUIA_USD) * 100) / 100}
                ahorroArs={pg.priceArs - COMBO_GUIA_ARS}
              />
            )}

            <section className="rounded-xl border border-line p-4 text-sm">
              <h2 className="mb-2 font-semibold text-navy">Cómo la recibís</h2>
              <ol className="space-y-1.5 text-slate-700">
                <li>1. Pagás con Mercado Pago o, desde el exterior, con PayPal.</li>
                <li>2. Te llega un correo para entrar al campus (si ya tenés cuenta, usás la tuya).</li>
                <li>3. En «Mis guías» descargás el PDF y el kit cuando quieras.</li>
              </ol>
            </section>

            {/* el curso recomendado se muestra solo si está publicado (si está oculto, el enlace daría error) */}
            {(curso || !ok) && (
            <section className="flex flex-col gap-2 rounded-xl bg-mint p-4 text-sm sm:flex-row sm:items-center sm:justify-between">
              <p className="text-slate-700">
                Para profundizar, te recomendamos el curso <b className="text-navy">{g.curso.titulo}</b>, con videos, actividades prácticas y certificado.
              </p>
              <Link href={`/cursos/${g.curso.slug}`} className="shrink-0 font-bold text-brand hover:underline">
                Ver el curso →
              </Link>
            </section>
            )}
          </div>
        </div>
      </div>

      {/* En celulares, barra de compra pegada abajo mientras se lee la ficha */}
      {ok && (
        <div className="sticky bottom-0 z-30 -mx-4 mt-6 flex items-center gap-3 border-t border-line bg-white/95 px-4 py-3 shadow-[0_-4px_12px_rgba(0,0,0,0.08)] backdrop-blur md:hidden">
          <div className="min-w-0 flex-1 leading-tight">
            <span className="block text-base font-extrabold whitespace-nowrap text-navy">{formatArs(pg.priceArs)}</span>
            <span className="mt-0.5 block text-xs whitespace-nowrap text-slate-500">
              {pg.listArs ? <s className="mr-1 text-slate-400">{formatArs(pg.listArs).replace(" ARS", "")}</s> : null}
              {formatUsd(pg.priceUsd)}{pg.listArs ? "" : " · desde el exterior"}
            </span>
          </div>
          <div className="shrink-0">
            <AddToCart slug={PREFIJO_GUIA + g.slug} size="grande" />
          </div>
        </div>
      )}
    </article>
  );
}
