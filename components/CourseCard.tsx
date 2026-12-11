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

export default function CourseCard({ c }: { c: CourseWithModules }) {
  return (
    <article className="flex min-w-0 flex-col rounded-2xl border border-line bg-white shadow-sm transition hover:-translate-y-1 hover:border-brand hover:shadow-md">
      <div className="relative m-3 mb-0 aspect-video overflow-hidden rounded-[10px] bg-mint">
        {c.banner && (
          <Image src={c.banner} alt="" fill sizes="(min-width:1024px) 560px, 100vw" className="object-cover" />
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3.5 p-5 pt-4">
        <CourseTitle>{c.title}</CourseTitle>
        <p className="flex items-center gap-1.5 text-xs text-slate-500">
          <Clock />
          {c.duration} · {c.modality}
        </p>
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
        <Link href={`/trayectos/${c.slug}`} className="text-xs font-semibold text-brand underline">
          Ver programa completo
        </Link>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
          <Price ars={c.priceArs} usd={c.priceUsd} />
          <AddToCart slug={c.slug} />
        </div>
      </div>
    </article>
  );
}
