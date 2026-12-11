import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCart from "@/components/AddToCart";
import CourseTitle from "@/components/CourseTitle";
import { getCourseBySlug } from "@/lib/catalog";
import Price from "@/components/Price";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params) {
  const c = await getCourseBySlug((await params).slug);
  if (!c) return { title: "Trayecto" };
  return {
    title: c.title,
    description: c.purpose,
    openGraph: { title: c.title, description: c.purpose, images: c.banner ? [{ url: c.banner, width: 1600, height: 900 }] : undefined },
  };
}

export default async function Programa({ params }: Params) {
  const c = await getCourseBySlug((await params).slug);
  if (!c) notFound();

  return (
    <article className="px-4 py-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <Link href="/trayectos" className="text-xs font-semibold text-brand hover:underline">
          ← Todos los trayectos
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
            <ol className="space-y-2.5">
              {c.modules.map((m, i) => (
                <li key={m.id} className="rounded-xl border border-line bg-surf p-3.5">
                  <div className="font-bold text-navy">
                    Módulo {i + 1}: {m.title}
                  </div>
                  <p className="mt-1 text-xs text-slate-600">{m.summary}</p>
                </li>
              ))}
            </ol>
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
