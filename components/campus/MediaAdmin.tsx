"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { guardarMedio } from "@/app/campus/acciones";

/** Solo administrador: pegar el enlace del video o podcast generado en NotebookLM. */
export default function MediaAdmin({ slug, module, current }: { slug: string; module: number; current?: string }) {
  const [url, setUrl] = useState(current ?? "");
  const [msg, setMsg] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const router = useRouter();
  const save = (value: string) =>
    start(async () => {
      const err = await guardarMedio(slug, module, value);
      setMsg(err ?? (value ? "Guardado: los estudiantes ya lo ven." : "Enlace quitado."));
      if (!err) router.refresh();
    });
  return (
    <div className="space-y-2">
      <label className="block text-sm font-bold text-navy" htmlFor={`media-${module}`}>Enlace publicado</label>
      <div className="flex flex-wrap gap-2">
        <input
          id={`media-${module}`}
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://youtu.be/… o https://drive.google.com/file/d/…"
          className="min-w-0 flex-1 rounded-xl border border-line bg-white px-3 py-2 text-sm"
        />
        <button type="button" disabled={pending} onClick={() => save(url)} className="rounded-full bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-navy disabled:opacity-60">
          {pending ? "Guardando…" : "Guardar"}
        </button>
        {current && (
          <button type="button" disabled={pending} onClick={() => { setUrl(""); save(""); }} className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-navy">
            Quitar
          </button>
        )}
      </div>
      {msg && <p className="text-sm text-slate-600" role="status">{msg}</p>}
    </div>
  );
}
