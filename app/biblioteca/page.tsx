import FichaGuia from "@/components/FichaGuia";
import { GUIAS } from "@/lib/guias";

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
        <div className="mt-4 rounded-2xl border border-line bg-white px-4 sm:px-6">
          {GUIAS.map((g) => (
            <FichaGuia key={g.slug} g={g} />
          ))}
        </div>
      </div>
    </section>
  );
}
