import Image from "next/image";
import { posicionBanner } from "@/lib/banners";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCart from "@/components/AddToCart";
import CourseTitle from "@/components/CourseTitle";
import { getCourseBySlug } from "@/lib/catalog";
import Price from "@/components/Price";
import { finRebaja, formatArs, formatUsd } from "@/lib/pricing";
import { getContent } from "@/content/campus";
import ResenasCurso, { Estrellas } from "@/components/ResenasCurso";
import { approvedReviews } from "@/lib/campus/resenas-datos";
import { PUBLIC_URL } from "@/lib/site";
import ComboCursoGuia from "@/components/ComboCursoGuia";
import { PREFIJO_GUIA, guiaDelCurso, precioGuia } from "@/lib/guias";
import { COMBO_GUIA_ARS, COMBO_GUIA_USD } from "@/lib/pricing";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

// Banners con el logo de la herramienta abajo a la izquierda: la tira se recorta desde abajo para que se vea.

export async function generateMetadata({ params }: Params) {
  const c = await getCourseBySlug((await params).slug);
  if (!c) return { title: "Curso" };
  return {
    title: c.title,
    description: c.purpose,
    openGraph: {
      title: c.title,
      description: c.purpose,
      images: c.banner ? [{ url: c.banner, width: 1600, height: 900 }] : undefined,
    },
  };
}

export default async function Programa({ params }: Params) {
  const c = await getCourseBySlug((await params).slug);
  if (!c) notFound();
  const content = getContent(c.slug);
  // reseñas aprobadas por el director; las estrellas se muestran recién con MIN_RESENAS_PUBLICAS
  const { resumen, conComentario } = await approvedReviews(c.id);
  const guia = guiaDelCurso(c.slug);
  const datosGoogle = resumen.visible
    ? {
        "@context": "https://schema.org",
        "@type": "Course",
        name: c.title,
        description: c.purpose,
        url: `${PUBLIC_URL}/cursos/${c.slug}`,
        provider: { "@type": "Organization", name: "DIARIA Capacitación", url: PUBLIC_URL },
        aggregateRating: { "@type": "AggregateRating", ratingValue: resumen.promedio, ratingCount: resumen.n, bestRating: 5, worstRating: 1 },
      }
    : null;

  return (
    <article className="px-4 pt-8 lg:pb-8">
      {datosGoogle && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datosGoogle).replace(/</g, "\\u003c") }} />}
      <div className="mx-auto max-w-6xl space-y-6">
        <Link href="/cursos" className="text-xs font-semibold text-brand hover:underline">
          ← Todos los cursos
        </Link>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0 space-y-6">
            <div className="overflow-hidden rounded-2xl border border-line bg-white">
              {c.banner && (
                <div className="relative aspect-[3/1] sm:aspect-[4/1]">
                  <Image
                    src={c.banner}
                    alt=""
                    fill
                    priority
                    sizes="(min-width:1024px) 830px, 100vw"
                    className={`object-cover ${posicionBanner(c.banner)}`}
                  />
                </div>
              )}
              <div className="space-y-4 p-5 sm:p-6">
                <span className="inline-block rounded-md bg-mint px-2.5 py-0.5 text-xs font-semibold text-navy">{c.category}</span>
                <CourseTitle as="h1" size="lg">
                  {c.title}
                </CourseTitle>
                {resumen.visible && (
                  <a href="#resenas" className="inline-block hover:underline">
                    <Estrellas promedio={resumen.promedio} n={resumen.n} />
                  </a>
                )}
                <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
                  <div>
                    <dt className="text-xs text-slate-500">Modalidad</dt>
                    <dd className="font-semibold text-navy">{c.modality}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Duración estimada</dt>
                    <dd className="font-semibold text-navy">{c.duration}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Arancel</dt>
                    <dd>
                      <Price ars={c.priceArs} usd={c.priceUsd} listArs={c.listArs} listUsd={c.listUsd} size="sm" />
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {guia && (
              <ComboCursoGuia
                desde="curso"
                cursoSlug={c.slug}
                cursoTitulo={c.title}
                guiaClave={PREFIJO_GUIA + guia.slug}
                guiaTitulo={`guía N.º ${guia.numero} «${guia.titulo}»`}
                portada={guia.portada}
                totalArs={c.priceArs + COMBO_GUIA_ARS}
                totalUsd={Math.round((c.priceUsd + COMBO_GUIA_USD) * 100) / 100}
                ahorroArs={precioGuia().priceArs - COMBO_GUIA_ARS}
              />
            )}

            <div className="space-y-5 rounded-2xl border border-line bg-white p-5 text-sm sm:p-6">
              <section>
                <h2 className="mb-1 font-semibold text-brand">Presentación y propósito</h2>
                <p className="leading-relaxed text-slate-700">{c.rationale}</p>
              </section>
              <div className="grid gap-4 md:grid-cols-2">
                <section className="rounded-xl border border-line bg-surf p-4">
                  <h2 className="mb-1 font-semibold text-navy">Destinatarios</h2>
                  <p className="text-slate-700">{c.audience}</p>
                </section>
                <section className="rounded-xl border border-line bg-surf p-4">
                  <h2 className="mb-1 font-semibold text-navy">Objetivo general</h2>
                  <p className="text-slate-700">{c.objective}</p>
                </section>
              </div>
              <section>
                <h2 className="mb-2 font-semibold text-navy">Estructura modular</h2>
                <ol className="space-y-3">
                  {(content?.modules ?? []).map((m, i) => (
                    <li key={i} className="rounded-xl border border-line bg-surf p-4">
                      <div className="font-bold text-navy">
                        Módulo {i + 1}: {m.title}
                      </div>
                      <p className="mt-1 text-slate-700">{m.goal}</p>
                    </li>
                  ))}
                  {!content &&
                    c.modules.map((m, i) => (
                      <li key={m.id} className="rounded-xl border border-line bg-surf p-3.5">
                        <div className="font-bold text-navy">
                          Módulo {i + 1}: {m.title}
                        </div>
                        <p className="mt-1 text-xs text-slate-600">{m.summary}</p>
                      </li>
                    ))}
                </ol>
              </section>
              <section className="rounded-xl border border-line p-4">
                <h2 className="mb-2 font-semibold text-navy">Qué te llevás</h2>
                <ul className="grid gap-2 text-slate-700 sm:grid-cols-2">
                  <li className="flex gap-2">
                    <span className="text-brand">✓</span>Un entregable propio, construido módulo a módulo y aplicado a tu materia.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-brand">✓</span>Herramientas para aplicar en tu práctica: consignas listas para adaptar y listas de
                    control.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-brand">✓</span>Contenidos vigentes, revisados y actualizados de forma periódica, con bibliografía verificada en cada módulo.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-brand">✓</span>Dos videos y dos podcasts del curso, para ver o escuchar cuando quieras.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-brand">✓</span>Un curso pensado para hacerse completo desde el celular o la computadora.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-brand">✓</span>Un certificado digital con código de verificación y código QR.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-brand">✓</span>Cursada asincrónica y autogestionada: empezás cuando quieras y avanzás a tu ritmo.
                  </li>
                </ul>
              </section>
              {resumen.visible && <ResenasCurso promedio={resumen.promedio} n={resumen.n} resenas={conComentario} />}
            </div>

            <div className="hidden flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-brand/30 bg-mint px-5 py-4 lg:flex">
              <div>
                <span className="block text-[0.7rem] text-slate-500">Arancel de inscripción</span>
                <Price ars={c.priceArs} usd={c.priceUsd} listArs={c.listArs} listUsd={c.listUsd} />
              </div>
              <div className="w-full sm:w-auto">
                <AddToCart slug={c.slug} size="grande" />
              </div>
            </div>
          </div>

          {/* Compra siempre a mano: columna fija al costado en pantallas grandes */}
          <aside className="sticky top-24 hidden space-y-4 rounded-2xl border-2 border-brand/30 bg-white p-5 shadow-lg lg:block">
            <div>
              <span className="block text-[0.7rem] text-slate-500">Arancel de inscripción</span>
              <Price ars={c.priceArs} usd={c.priceUsd} listArs={c.listArs} listUsd={c.listUsd} />
            </div>
            <AddToCart slug={c.slug} size="grande" />
            <ul className="space-y-1.5 text-xs text-slate-600">
              <li>✓ Inicio inmediato</li>
              <li>✓ 6 meses de acceso al campus</li>
              <li>✓ {c.modality}</li>
              <li>✓ {c.duration}</li>
              <li>✓ Certificado digital verificable</li>
            </ul>
          </aside>
        </div>
      </div>

      {/* En celulares, barra de compra pegada abajo mientras se lee el programa */}
      <div className="sticky bottom-0 z-30 -mx-4 mt-6 flex items-center gap-3 border-t border-line bg-white/95 px-4 py-3 shadow-[0_-4px_12px_rgba(0,0,0,0.08)] backdrop-blur lg:hidden">
        <div className="min-w-0 flex-1 leading-tight">
          <span className="block text-base font-extrabold whitespace-nowrap text-navy">{formatArs(c.priceArs)}</span>
          <span className="mt-0.5 block text-xs whitespace-nowrap text-slate-500">
            {c.listArs ? <s className="mr-1 text-slate-400">{formatArs(c.listArs).replace(" ARS", "")}</s> : null}
            {formatUsd(c.priceUsd)}{c.listArs ? "" : " · desde el exterior"}
          </span>
        </div>
        <div className="shrink-0">
          <AddToCart slug={c.slug} size="grande" />
        </div>
      </div>
    </article>
  );
}
