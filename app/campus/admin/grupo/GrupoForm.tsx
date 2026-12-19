"use client";
import { startTransition, useActionState } from "react";
import { altaGrupo, type GrupoResult } from "@/app/campus/acciones";

export default function GrupoForm({ courses }: { courses: { id: number; title: string }[] }) {
  const [res, action, pending] = useActionState<GrupoResult, FormData>(altaGrupo, null);
  const field = "w-full rounded-lg border border-line bg-surf px-3 py-2 text-sm text-navy outline-none focus:border-brand";
  const descargar = () => {
    if (!res?.ok) return;
    const url = URL.createObjectURL(new Blob([res.csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `alta-${res.organization.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <div className="space-y-4">
      {/* envío manual: así, si hay un error, el formulario conserva lo escrito */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          startTransition(() => action(data));
        }}
        className="space-y-4"
      >
        <label className="block space-y-1">
          <span className="text-xs font-semibold text-slate-600">Empresa o institución</span>
          <input name="institucion" required className={field} placeholder="Por ejemplo: Instituto Superior del Sur" />
        </label>
        <fieldset className="space-y-1.5">
          <legend className="text-xs font-semibold text-slate-600">Cursos</legend>
          {courses.map((c) => (
            <label key={c.id} className="flex items-center gap-2 text-sm text-navy">
              <input type="checkbox" name="cursos" value={c.id} className="h-4 w-4 accent-[#3B5948]" /> {c.title}
            </label>
          ))}
        </fieldset>
        <label className="block space-y-1">
          <span className="text-xs font-semibold text-slate-600">Personas: una por renglón, con nombre y correo</span>
          <textarea
            name="lista"
            required
            rows={8}
            className={`${field} font-mono`}
            placeholder={"Ana Pérez, ana.perez@institucion.edu.ar\nLuis Gómez, lgomez@institucion.edu.ar"}
          />
          <span className="block text-xs text-slate-500">
            Podés pegar dos columnas de Excel (nombre y correo). Los correos repetidos se cargan una sola vez.
          </span>
        </label>
        {res && !res.ok && <p className="text-sm font-semibold text-red-700">{res.error}</p>}
        <button disabled={pending} className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-navy disabled:opacity-60">
          {pending ? "Inscribiendo…" : "Inscribir al grupo y generar enlaces"}
        </button>
      </form>
      {res?.ok && (
        <div className="space-y-3 rounded-xl bg-mint p-4">
          <p className="text-sm font-semibold text-navy">
            Listo: {res.filas.length} {res.filas.length === 1 ? "persona" : "personas"} de {res.organization} en {res.courses.join(" y ")}. Cada persona
            recibió su correo (mirá la columna «Estado»). La planilla tiene los enlaces por si alguien no lo recibió o para el referente de la institución.
          </p>
          <button type="button" onClick={descargar} className="rounded-full bg-brand px-5 py-2 text-sm font-bold text-white hover:bg-navy">
            ⬇️ Descargar planilla con los enlaces (Excel)
          </button>
          <div className="overflow-x-auto rounded-xl border border-line bg-white">
            <table className="w-full text-left text-xs">
              <thead className="bg-surf text-navy">
                <tr>
                  <th className="px-3 py-2">Nombre</th>
                  <th className="px-3 py-2">Correo</th>
                  <th className="px-3 py-2">Estado</th>
                </tr>
              </thead>
              <tbody>
                {res.filas.map((f) => (
                  <tr key={f.email} className="border-t border-line">
                    <td className="px-3 py-2 text-navy">{f.name}</td>
                    <td className="px-3 py-2 text-slate-600">{f.email}</td>
                    <td className="px-3 py-2 text-slate-600">{f.estado}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
