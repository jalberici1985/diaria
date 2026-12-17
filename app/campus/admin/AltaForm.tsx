"use client";
import { useActionState } from "react";
import { crearAlumno, type AltaResult } from "@/app/campus/acciones";
import CopyPrompt from "@/components/campus/CopyPrompt";

export default function AltaForm({ courses }: { courses: { id: number; title: string }[] }) {
  const [res, action, pending] = useActionState<AltaResult, FormData>(crearAlumno, null);
  const field = "w-full rounded-lg border border-line bg-surf px-3 py-2 text-sm text-navy outline-none focus:border-brand";
  return (
    <div className="space-y-4">
      <form action={action} className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block space-y-1">
            <span className="text-xs font-semibold text-slate-600">Nombre y apellido</span>
            <input name="nombre" required className={field} />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-semibold text-slate-600">Correo electrónico</span>
            <input name="correo" type="email" required className={field} />
          </label>
        </div>
        <fieldset className="space-y-1.5">
          <legend className="text-xs font-semibold text-slate-600">Cursos</legend>
          {courses.map((c) => (
            <label key={c.id} className="flex items-center gap-2 text-sm text-navy">
              <input type="checkbox" name="cursos" value={c.id} className="h-4 w-4 accent-[#3B5948]" /> {c.title}
            </label>
          ))}
        </fieldset>
        {res && !res.ok && <p className="text-sm font-semibold text-red-700">{res.error}</p>}
        <button disabled={pending} className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-navy disabled:opacity-60">
          {pending ? "Guardando…" : "Dar de alta y generar enlace"}
        </button>
      </form>
      {res?.ok && (
        <div className="space-y-2 rounded-xl bg-mint p-4">
          {res.enviado ? (
            <p className="text-sm font-semibold text-navy">
              Listo: {res.name} quedó inscripto y le mandamos el correo de bienvenida a {res.email}. Abajo queda una copia por si hace falta
              reenviarlo.
            </p>
          ) : (
            <p className="text-sm font-semibold text-navy">
              Listo: {res.name} quedó inscripto. Mientras no esté el envío automático, copiá este correo de bienvenida y mandáselo desde contacto@diariacapacitacion.com.ar.
              Incluye el enlace para crear su contraseña (vence en 14 días y sirve una sola vez).
            </p>
          )}
          <CopyPrompt title="Asunto" text={res.subject} />
          <CopyPrompt title="Correo de bienvenida" text={res.mail} />
          <CopyPrompt title="Solo el enlace de activación" text={res.link} />
        </div>
      )}
    </div>
  );
}
