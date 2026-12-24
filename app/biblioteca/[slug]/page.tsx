import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCart from "@/components/AddToCart";
import { GUIAS, GUIA_PRECIO_ARS, GUIA_PRECIO_USD, PREFIJO_GUIA, guiaDisponible, guiaPorSlug } from "@/lib/guias";
import { formatArs, formatUsd } from "@/lib/pricing";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return GUIAS.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Params) {
  const g = guiaPorSlug((await params).slug);
  if (!g) return { title: "Biblioteca" };
  return {
    title: g.titulo,
    description: g.subtitulo,
    openGraph: { title: g.titulo, description: g.subtitulo, images: [{ url: g.portada, width: 800, height: 1131 }] },
  };
}

export default async function GuiaPagina({ params }: Params) {
  const g = guiaPorSlug((await params).slug);
  if (!g) notFound();
  const ok = guiaDisponible(g);
  const ficha: [string, string][] = [
    ["Serie", `Guías DIARIA · N.º ${g.numero}`],
    ["Formato", "PDF para descargar"],
    ["Extensión", g.paginas ? `${g.paginas} páginas` : "A confirmar"],
    ["Edición", "Diciembre 2026"],
    ["Idioma", "Castellano"],
    ["Licencia", "Uso personal, con tu nombre en cada página"],
  ];

  return (
    <article className="px-4 py-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <Link href="/biblioteca" className="text-xs font-semibold text-brand hover:underline">
          ← Todas las guías
        </Link>

        <div className="grid items-start gap-6 rounded-2xl border border-line bg-white p-5 sm:p-8 md:grid-cols-[260px_minmax(0,1fr)] md:gap-10">
          <div className="mx-auto w-48 md:sticky md:top-24 md:w-full">
            <div className="relative aspect-[1/1.414] overflow-hidden rounded-md shadow-xl ring-1 ring-black/5">
              <Image src={g.portada} alt={`Portada de la guía N.º ${g.numero}`} fill priority sizes="260px" className="object-cover" />
            </div>
          </div>

          <div className="min-w-0 space-y-5">
            <div>
              <span className="text-xs font-semibold tracking-wider text-brand">GUÍAS DIARIA · N.º {g.numero}</span>
              <h1 className="mt-1 text-2xl font-bold leading-tight text-navy sm:text-3xl">{g.titulo}</h1>
              <p className="mt-1 text-slate-600">{g.subtitulo}</p>
            </div>

            <dl className="grid grid-cols-1 gap-x-6 border-y border-line py-3 text-sm sm:grid-cols-2">
              {ficha.map(([k, v]) => (
                <div key={k} className="flex gap-3 py-1">
                  <dt className="w-20 shrink-0 text-slate-500">{k}</dt>
                  <dd className="font-medium text-navy">{v}</dd>
                </div>
              ))}
            </dl>

            {ok ? (
              <div className="flex flex-col gap-4 rounded-xl bg-surf p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex flex-col leading-tight">
                  <span className="text-2xl font-extrabold text-navy">{formatArs(GUIA_PRECIO_ARS)}</span>
                  <span className="mt-0.5 text-xs text-slate-500">{formatUsd(GUIA_PRECIO_USD)} · pago desde el exterior</span>
                </p>
                <div className="sm:w-64">
                  <AddToCart slug={PREFIJO_GUIA + g.slug} size="grande" />
                </div>
              </div>
            ) : (
              <p className="rounded-xl bg-surf p-4 text-sm font-semibold text-slate-600">Próximamente en la Biblioteca.</p>
            )}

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

            {g.contenido.length > 0 && (
              <section>
                <h2 className="mb-2 font-semibold text-navy">Contenido</h2>
                <ol className="grid gap-x-6 text-sm text-slate-700 sm:grid-cols-2">
                  {g.contenido.map((c, i) => (
                    <li key={c} className="flex gap-2 border-b border-dashed border-line py-1.5">
                      <span className="w-5 shrink-0 font-bold text-brand">{i + 1}</span>
                      {c}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {g.muestras.length > 0 && (
              <section>
                <h2 className="mb-2 font-semibold text-navy">Vista previa</h2>
                <div className="grid grid-cols-2 gap-3 sm:max-w-md">
                  {g.muestras.map((m, i) => (
                    <div key={m} className="relative aspect-[1/1.414] overflow-hidden rounded-md border border-line shadow-sm">
                      <Image src={m} alt={`Página de muestra ${i + 1}`} fill sizes="220px" className="object-cover object-top" />
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="rounded-xl border border-line p-4 text-sm">
              <h2 className="mb-2 font-semibold text-navy">Cómo la recibís</h2>
              <ol className="space-y-1.5 text-slate-700">
                <li>1. Pagás con Mercado Pago o, desde el exterior, con PayPal.</li>
                <li>2. Te llega un correo para entrar al campus (si ya tenés cuenta, usás la tuya).</li>
                <li>3. En «Mis guías» la descargás en PDF cuando quieras, con tu nombre en el pie de cada página.</li>
              </ol>
            </section>

            <section className="flex flex-col gap-2 rounded-xl bg-mint p-4 text-sm sm:flex-row sm:items-center sm:justify-between">
              <p className="text-slate-700">
                Para profundizar, te recomendamos el curso <b className="text-navy">{g.curso.titulo}</b>, con videos, actividades prácticas y certificado.
              </p>
              <Link href={`/cursos/${g.curso.slug}`} className="shrink-0 font-bold text-brand hover:underline">
                Ver el curso →
              </Link>
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}
