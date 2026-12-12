"use client";
import { useActionState } from "react";
import { solicitarArrepentimiento, type ArrepentimientoResult } from "@/app/acciones-publicas";

export default function ArrepentimientoForm({ email }: { email: string }) {
  const [res, action, pending] = useActionState<ArrepentimientoResult, FormData>(solicitarArrepentimiento, null);
  const field = "w-full rounded-lg border border-line bg-surf px-3 py-2 text-sm text-navy outline-none focus:border-brand";
  if (res?.ok)
    return (
      <div className="space-y-3 rounded-2xl border border-brand/30 bg-mint p-5">
        <p className="font-bold text-navy">Solicitud de arrepentimiento recibida.</p>
        <p className="text-sm text-slate-700">Código de identificación:</p>
        <p className="font-mono text-2xl font-bold tracking-wider text-brand">{res.code}</p>
        <p className="text-sm text-slate-700">
          Conviene guardarlo: sirve para hacer el seguimiento. La confirmación de la baja y de la devolución del dinero por el mismo medio de pago
          llega al correo indicado. Para cualquier consulta, escribir a {email} con el código.
        </p>
      </div>
    );
  return (
    <form action={action} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block space-y-1">
          <span className="text-xs font-semibold text-slate-600">Nombre y apellido *</span>
          <input name="nombre" required maxLength={120} autoComplete="name" className={field} />
        </label>
        <label className="block space-y-1">
          <span className="text-xs font-semibold text-slate-600">Correo electrónico usado en la compra *</span>
          <input name="correo" type="email" required maxLength={160} autoComplete="email" className={field} />
        </label>
      </div>
      <label className="block space-y-1">
        <span className="text-xs font-semibold text-slate-600">Curso o cursos a cancelar *</span>
        <input name="cursos" required maxLength={500} className={field} />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block space-y-1">
          <span className="text-xs font-semibold text-slate-600">Fecha de compra (aproximada)</span>
          <input name="fecha" type="date" className={field} />
        </label>
        <label className="block space-y-1">
          <span className="text-xs font-semibold text-slate-600">Número de operación o comprobante (opcional)</span>
          <input name="operacion" maxLength={80} className={field} />
        </label>
      </div>
      <label className="block space-y-1">
        <span className="text-xs font-semibold text-slate-600">Comentario (opcional)</span>
        <textarea name="comentario" rows={3} maxLength={1000} className={field} />
      </label>
      {res && !res.ok && <p className="text-sm font-semibold text-red-700">{res.error}</p>}
      <button disabled={pending} className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-navy disabled:opacity-60">
        {pending ? "Enviando…" : "Enviar solicitud de arrepentimiento"}
      </button>
      <p className="text-xs text-slate-500">No hace falta tener cuenta ni iniciar sesión, ni explicar el motivo.</p>
    </form>
  );
}
