import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCart from "@/components/AddToCart";
import CourseTitle from "@/components/CourseTitle";
import { getCourseBySlug } from "@/lib/catalog";
import Price from "@/components/Price";
import { getContent } from "@/content/campus";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params) {
  const c = await getCourseBySlug((await params).slug);
  if (!c) return { title: "Curso" };
  return {
    title: c.title,
    description: c.purpose,
    openGraph: { title: c.title, description: c.purpose, images: c.banner ? [{ url: c.banner, width: 1600, height: 900 }] : undefined },
  };
}

export default async function Programa({ params }: Params) {
  const c = await getCourseBySlug((await params).slug);
  if (!c) notFound();
  const content = getContent(c.slug);

  return (
    <article className="px-4 py-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <Link href="/cursos" className="text-xs font-semibold text-brand hover:underline">
          ← Todos los cursos
        </Link>

        <div className="overflow-hidden rounded-2xl border border-line bg-white">
          {c.banner && (
            <div className="relative aspect-video">
              <Image src={c.banner} alt="" fill priority sizes="(min-width:896px) 896px, 100vw" className="object-cover" />
            </div>
          )}
          <div className="space-y-4 p-5 sm:p-6">
            <span className="inline-block rounded-md bg-mint px-2.5 py-0.5 text-xs font-semibold text-navy">{c.category}</span>
            <CourseTitle as="h1" size="lg">
              {c.title}
            </CourseTitle>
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
                  <Price ars={c.priceArs} usd={c.priceUsd} size="sm" />
                </dd>
              </div>
            </dl>
          </div>
        </div>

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
              {(content?.modules ?? []).map((m, i) => {
                const av = m.steps.find((x) => x.kind === "audiovisual");
                const prac = m.steps.find((x) => x.kind === "practica");
                return (
                  <li key={i} className="rounded-xl border border-line bg-surf p-4">
                    <div className="font-bold text-navy">Módulo {i + 1}: {m.title}</div>
                    <p className="mt-1 text-slate-700">{m.goal}</p>
                    <dl className="mt-3 grid gap-2 text-xs sm:grid-cols-3">
                      <div className="rounded-lg bg-white p-2.5">
                        <dt className="font-semibold text-brand">Para estudiar</dt>
                        <dd className="text-slate-600">
                          Lectura, esquema visual, {av?.kind === "audiovisual" && av.format === "video" ? "video" : "podcast y mapa ilustrado"}, recursos seleccionados y tarjetas de repaso.
                        </dd>
                      </div>
                      <div className="rounded-lg bg-white p-2.5">
                        <dt className="font-semibold text-brand">Para hacer</dt>
                        <dd className="text-slate-600">{prac?.kind === "practica" ? `${prac.entrega.title}: parte ${i + 1} de 4 de tu entregable.` : "Práctica guiada."}</dd>
                      </div>
                      <div className="rounded-lg bg-white p-2.5">
                        <dt className="font-semibold text-brand">Para avanzar</dt>
                        <dd className="text-slate-600">5 tarjetas de evaluación: con 4 correctas se habilita el módulo siguiente.</dd>
                      </div>
                    </dl>
                  </li>
                );
              })}
              {!content &&
                c.modules.map((m, i) => (
                  <li key={m.id} className="rounded-xl border border-line bg-surf p-3.5">
                    <div className="font-bold text-navy">Módulo {i + 1}: {m.title}</div>
                    <p className="mt-1 text-xs text-slate-600">{m.summary}</p>
                  </li>
                ))}
            </ol>
          </section>
          <section className="rounded-xl border border-line p-4">
            <h2 className="mb-2 font-semibold text-navy">Qué te llevás</h2>
            <ul className="grid gap-2 text-slate-700 sm:grid-cols-2">
              <li className="flex gap-2"><span className="text-brand">✓</span>Un entregable propio, construido módulo a módulo y aplicado a tu materia.</li>
              <li className="flex gap-2"><span className="text-brand">✓</span>Herramientas para aplicar en tu práctica: consignas listas para adaptar y listas de control.</li>
              <li className="flex gap-2"><span className="text-brand">✓</span>Una guía descargable de herramientas y recursos seleccionados, con bibliografía verificada.</li>
              <li className="flex gap-2"><span className="text-brand">✓</span>Dos videos y dos podcasts del curso, para ver o escuchar cuando quieras.</li>
              <li className="flex gap-2"><span className="text-brand">✓</span>Un certificado digital con código de verificación y código QR.</li>
              <li className="flex gap-2"><span className="text-brand">✓</span>Cursada asincrónica y autogestionada: empezás cuando quieras y avanzás a tu ritmo.</li>
            </ul>
          </section>
          <div className="grid gap-4 md:grid-cols-2">
            <section className="rounded-xl bg-mint p-4">
              <h2 className="mb-1 font-semibold text-navy">Producto final esperado</h2>
              <p className="text-slate-700">{c.deliverable}</p>
            </section>
            <section className="rounded-xl border border-line bg-surf p-4">
              <h2 className="mb-1 font-semibold text-navy">Acreditación</h2>
              <p className="text-xs text-slate-600">{c.accreditation}</p>
            </section>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-white px-5 py-4">
          <div>
            <span className="block text-[0.7rem] text-slate-500">Arancel de inscripción</span>
            <Price ars={c.priceArs} usd={c.priceUsd} />
          </div>
          <AddToCart slug={c.slug} />
        </div>
      </div>
    </article>
  );
}
