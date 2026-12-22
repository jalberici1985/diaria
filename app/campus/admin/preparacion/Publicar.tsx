"use client";
import { useTransition } from "react";
import { publicarCurso } from "../cursos/acciones";

export default function Publicar({ id, title, listo }: { id: number; title: string; listo: boolean }) {
  const [pend, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pend}
      onClick={() => {
        const aviso = listo ? "" : "\n\nOjo: todavía le faltan cosas del checklist.";
        if (confirm(`¿Publicar «${title}»? Va a aparecer en el catálogo y se va a poder comprar.${aviso}`)) start(() => publicarCurso(id));
      }}
      className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
    >
      {pend ? "Publicando…" : "Publicar en el sitio"}
    </button>
  );
}
