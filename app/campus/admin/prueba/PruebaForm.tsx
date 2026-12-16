"use client";
import { useActionState } from "react";
import { crearUsuarioPrueba, type PruebaResult } from "@/app/campus/acciones";
import CopyPrompt from "@/components/campus/CopyPrompt";

export default function PruebaForm({ courses }: { courses: { id: number; title: string }[] }) {
  const [res, action, pending] = useActionState<PruebaResult, FormData>(crearUsuarioPrueba, null);
  const field = "w-full rounded-lg border border-line bg-surf px-3 py-2 text-sm text-navy outline-none focus:border-brand";
  const campus = typeof window === "undefined" ? "" : `${window.location.origin}/campus`;
  return (
    <div className="space-y-4">
      <form action={action} className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block space-y-1 sm:col-span-2">
            <span className="text-xs font-semibold text-slate-600">Curso</span>
            <select name="curso" required className={field} defaultValue={courses.find((c) => /power bi/i.test(c.title))?.id}>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-semibold text-slate-600">Módulo de muestra</span>
            <select name="modulo" className={field} defaultValue="1">
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  Módulo {n}
                </option>
              ))}
            </select>
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-semibold text-slate-600">Duración del acceso</span>
            <select name="dias" className={field} defaultValue="7">
              {[1, 3, 7, 14, 30].map((d) => (
                <option key={d} value={d}>
                  {d === 1 ? "1 día" : `${d} días`}
                </option>
              ))}
            </select>
          </label>
          <label className="block space-y-1 sm:col-span-2">
            <span className="text-xs font-semibold text-slate-600">Para quién es (optativo, solo lo ves vos)</span>
            <input name="para" className={field} placeholder="Por ejemplo: Instituto Superior del Sur" />
          </label>
        </div>
        {res && !res.ok && <p className="text-sm font-semibold text-red-700">{res.error}</p>}
        <button disabled={pending} className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-navy disabled:opacity-60">
          {pending ? "Creando…" : "Crear usuario de prueba"}
        </button>
      </form>
      {res?.ok && (
        <div className="space-y-2 rounded-xl bg-mint p-4">
          <p className="text-sm font-semibold text-navy">
            Listo. Copiá estos datos ahora: la contraseña no se vuelve a mostrar. Acceso a «{res.curso}», módulo {res.modulo}, hasta el{" "}
            {new Date(res.vence).toLocaleDateString("es-AR")}.
          </p>
          <CopyPrompt
            title="Datos para mandar"
            text={`Ingresá al campus de DIARIA: ${campus}\nUsuario: ${res.usuario}\nContraseña: ${res.contrasena}\n\nVas a ver la portada del curso «${res.curso}» y el módulo ${res.modulo} completo. El acceso vence el ${new Date(res.vence).toLocaleDateString("es-AR")}.`}
          />
        </div>
      )}
    </div>
  );
}
