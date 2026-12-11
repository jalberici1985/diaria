"use client";

import { useMemo, useState } from "react";

// Recibe las tarjetas ya renderizadas en el servidor y solo filtra cuáles mostrar.
type Entry = { slug: string; category: string; text: string; card: React.ReactNode };

export default function CourseGrid({ entries, categories }: { entries: Entry[]; categories: readonly string[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return entries.filter((e) => (cat === "all" || e.category === cat) && (!t || e.text.includes(t)));
  }, [entries, q, cat]);

  return (
    <>
      <div className="mb-5 flex flex-col gap-2.5 rounded-2xl border border-line bg-white p-3 sm:flex-row">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar por tema, herramienta o contenido..."
          aria-label="Buscar trayectos"
          className="flex-1 rounded-xl border border-line bg-surf px-3 py-2 text-sm focus:border-brand focus:outline-none"
        />
        <select
          value={cat}
          onChange={(e) => setCat(e.target.value)}
          aria-label="Filtrar por categoría"
          className="rounded-xl border border-line bg-surf px-3 py-2 text-sm font-medium text-slate-700 sm:w-72"
        >
          <option value="all">Todas las categorías</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {list.map((e) => (
          <div key={e.slug} className="flex">
            {e.card}
          </div>
        ))}
        {!list.length && (
          <div className="rounded-2xl border border-line bg-white p-6 text-center lg:col-span-2">
            <p className="text-sm font-semibold text-navy">No se encontraron cursos con esos criterios.</p>
            <button onClick={() => (setQ(""), setCat("all"))} className="mt-2 text-xs font-bold text-brand hover:underline">
              Restablecer filtros
            </button>
          </div>
        )}
      </div>
    </>
  );
}
