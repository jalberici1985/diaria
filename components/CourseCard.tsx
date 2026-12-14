import Image from "next/image";
import Link from "next/link";
import type { CourseWithModules } from "@/lib/catalog";
import Price from "./Price";
import AddToCart from "./AddToCart";
import CourseTitle from "./CourseTitle";

export function Clock() {
  return (
    <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

/** Los cursos son de inicio continuo: se empieza apenas se compra. */
export function InicioInmediato() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-mint px-2 py-0.5 text-[0.7rem] font-bold text-brand">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
      Inicio inmediato
    </span>
  );
}

export default function CourseCard({ c }: { c: CourseWithModules }) {
  return (
    <article className="flex min-w-0 flex-col rounded-2xl border border-line bg-white shadow-sm transition hover:-translate-y-1 hover:border-brand hover:shadow-md">
      <div className="relative m-3 mb-0 aspect-video overflow-hidden rounded-[10px] bg-mint">
        {c.banner && <Image src={c.banner} alt="" fill sizes="(min-width:1024px) 560px, 100vw" className="object-cover" />}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3.5 p-5 pt-4">
        <CourseTitle>{c.title}</CourseTitle>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <Clock />
            {c.duration} · {c.modality}
          </span>
          <InicioInmediato />
        </div>
        <div>
          <span className="text-xs font-bold text-brand">Propósito</span>
          <p className="text-sm leading-relaxed text-slate-600">{c.purpose}</p>
        </div>
        <div>
          <span className="text-xs font-bold text-brand">Contenidos</span>
          <ul className="mt-1 list-disc space-y-1 pl-4 text-sm text-slate-700">
            {c.modules.map((m) => (
              <li key={m.id}>{m.title}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl bg-mint px-3 py-2.5">
          <span className="text-xs font-bold text-navy">Entregable</span>
          <p className="text-sm leading-snug text-slate-800">{c.deliverable}</p>
        </div>
        <Link
          href={`/cursos/${c.slug}`}
          className="group inline-flex items-center gap-1.5 self-start text-sm font-bold text-brand hover:text-navy"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4.5 4.5" strokeLinecap="round" />
          </svg>
          <span className="underline decoration-brand/30 underline-offset-4 group-hover:decoration-navy">Ver programa completo</span>
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
          <Price ars={c.priceArs} usd={c.priceUsd} />
          <AddToCart slug={c.slug} />
        </div>
      </div>
    </article>
  );
}
