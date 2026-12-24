import FichaGuia from "@/components/FichaGuia";
import { GUIAS, GUIA_PRECIO_ARS } from "@/lib/guias";
import { BULK_MIN_ITEMS, BULK_RATE, formatArs } from "@/lib/pricing";

export const metadata = {
  title: "Biblioteca",
  description: "Guías DIARIA: guías paso a paso en PDF sobre inteligencia artificial en la enseñanza y la investigación.",
};

export default function Biblioteca() {
  return (
    <section className="px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <span className="block text-xs font-semibold text-brand">Guías DIARIA</span>
        <h1 className="text-2xl font-bold text-navy sm:text-3xl">Biblioteca</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-700">
          Guías paso a paso en PDF para resolver una tarea concreta de tu trabajo docente o de investigación. Cada una empieza con una
          introducción breve y la base teórica del tema y sigue con pasos, ejemplos y una lista de control.
        </p>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {[`${formatArs(GUIA_PRECIO_ARS)} cada guía`, `${Math.round(BULK_RATE * 100)}% de descuento llevando ${BULK_MIN_ITEMS}`, "PDF para descargar", "Disponible en tu campus", "Licencia de uso personal"].map((t) => (
            <li key={t} className="rounded-full bg-mint px-3 py-1 font-semibold text-navy">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-4 rounded-2xl border border-line bg-white px-4 sm:px-6">
          {GUIAS.map((g) => (
            <FichaGuia key={g.slug} g={g} />
          ))}
        </div>
      </div>
    </section>
  );
}
