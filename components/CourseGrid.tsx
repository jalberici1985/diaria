"use client";

import { useEffect, useMemo, useState } from "react";

// Cursos por página: la persona puede elegir ver más o todos.
const TAMANIOS = [10, 20, 30, 0] as const; // 0 = todos

// Recibe las tarjetas ya renderizadas en el servidor y solo filtra cuáles mostrar.
type Entry = { slug: string; category: string; text: string; card: React.ReactNode };

export default function CourseGrid({ entries, categories }: { entries: Entry[]; categories: readonly string[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [porPagina, setPorPagina] = useState<number>(20);
  const [pagina, setPagina] = useState(1);
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return entries.filter((e) => (cat === "all" || e.category === cat) && (!t || e.text.includes(t)));
  }, [entries, q, cat]);

  // Al buscar, filtrar o cambiar la cantidad, se vuelve a la primera página.
  useEffect(() => setPagina(1), [q, cat, porPagina]);

  const total = list.length;
  const paginas = porPagina ? Math.max(1, Math.ceil(total / porPagina)) : 1;
  const desde = porPagina ? (pagina - 1) * porPagina : 0;
  const visibles = porPagina ? list.slice(desde, desde + porPagina) : list;

  return (
    <>
      <div className="mb-5 flex flex-col gap-2.5 rounded-2xl border border-line bg-white p-3 sm:flex-row">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar por tema, herramienta o contenido..."
          aria-label="Buscar cursos"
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
      {total > 0 && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            Mostrando {desde + 1}–{desde + visibles.length} de {total} {total === 1 ? "curso" : "cursos"}
          </span>
          <label className="flex items-center gap-1.5">
            Ver
            <select
              value={porPagina}
              onChange={(e) => setPorPagina(Number(e.target.value))}
              className="rounded-lg border border-line bg-white px-2 py-1 text-xs font-semibold text-slate-700"
            >
              {TAMANIOS.map((n) => (
                <option key={n} value={n}>
                  {n || "Todos"}
                </option>
              ))}
            </select>
            por página
          </label>
        </div>
      )}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {visibles.map((e) => (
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
      {paginas > 1 && (
        <nav aria-label="Páginas de cursos" className="mt-6 flex flex-wrap items-center justify-center gap-1.5">
          <button
            onClick={() => setPagina((p) => Math.max(1, p - 1))}
            disabled={pagina === 1}
            className="rounded-lg border border-line bg-white px-3 py-1.5 text-sm font-semibold text-navy disabled:opacity-40"
          >
            ‹ Anterior
          </button>
          {Array.from({ length: paginas }, (_, k) => k + 1).map((n) => (
            <button
              key={n}
              onClick={() => setPagina(n)}
              aria-current={n === pagina ? "page" : undefined}
              className={`h-9 min-w-9 rounded-lg px-2 text-sm font-semibold ${
                n === pagina ? "bg-navy text-white" : "border border-line bg-white text-navy hover:bg-mint"
              }`}
            >
              {n}
            </button>
          ))}
          <button
            onClick={() => setPagina((p) => Math.min(paginas, p + 1))}
            disabled={pagina === paginas}
            className="rounded-lg border border-line bg-white px-3 py-1.5 text-sm font-semibold text-navy disabled:opacity-40"
          >
            Siguiente ›
          </button>
        </nav>
      )}
    </>
  );
}
