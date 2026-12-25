import Image from "next/image";
import Link from "next/link";
import { GUIAS, GUIA_PRECIO_ARS } from "@/lib/guias";
import { BULK_MIN_ITEMS, BULK_RATE, formatArs } from "@/lib/pricing";

/** Portada: franja angosta que lleva a la Biblioteca, con una fila de portadas como libros en un estante. */
export default function FranjaBiblioteca() {
  const portadas = GUIAS.slice(0, 4);
  return (
    <section aria-labelledby="franja-biblioteca" className="px-4 pb-8">
      <div className="mx-auto grid max-w-6xl items-center gap-6 overflow-hidden rounded-2xl border border-line bg-white p-5 sm:p-7 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="min-w-0">
          <span className="block text-xs font-semibold text-brand">Biblioteca</span>
          <h2 id="franja-biblioteca" className="text-xl font-bold text-navy sm:text-2xl">
            Guías paso a paso para tu trabajo diario
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            PDF para descargar desde tu campus · {formatArs(GUIA_PRECIO_ARS)} · {Math.round(BULK_RATE * 100)}% llevando {BULK_MIN_ITEMS}
          </p>
          <Link
            href="/biblioteca"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-white hover:bg-brand"
          >
            Ver la Biblioteca <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="flex snap-x gap-3 overflow-x-auto pb-1 [scrollbar-width:none] md:gap-0 md:overflow-visible md:pr-2">
          {portadas.map((g, i) => (
            <Link
              key={g.slug}
              href={`/biblioteca/${g.slug}`}
              aria-label={`Guía N.º ${g.numero}: ${g.titulo}`}
              style={{ zIndex: portadas.length - i }}
              className={`relative aspect-[1/1.414] w-24 shrink-0 snap-start overflow-hidden rounded-md shadow-lg ring-1 ring-black/10 transition hover:-translate-y-1.5 hover:shadow-xl sm:w-28 ${i > 0 ? "md:-ml-6" : ""} ${i % 2 ? "md:rotate-2" : "md:-rotate-2"} md:hover:rotate-0`}
            >
              <Image src={g.portada} alt="" fill sizes="112px" className="object-cover" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
