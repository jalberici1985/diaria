"use client";
import { useActionState } from "react";
import { activarCuenta } from "@/app/campus/acciones";

export default function ActivarForm({ token }: { token: string }) {
  const [error, action, pending] = useActionState(activarCuenta, null);
  const field = "w-full rounded-lg border border-line bg-surf px-3 py-2 text-sm text-navy outline-none focus:border-brand";
  return (
    <form action={action} className="space-y-3 text-left">
      <input type="hidden" name="token" value={token} />
      <label className="block space-y-1">
        <span className="text-xs font-semibold text-slate-600">Elegí una contraseña (mínimo 10 caracteres)</span>
        <input name="contrasena" type="password" autoComplete="new-password" required minLength={10} className={field} />
      </label>
      <label className="block space-y-1">
        <span className="text-xs font-semibold text-slate-600">Repetila</span>
        <input name="repetir" type="password" autoComplete="new-password" required minLength={10} className={field} />
      </label>
      {error && <p className="text-sm font-semibold text-red-700">{error}</p>}
      <button disabled={pending} className="w-full rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-navy disabled:opacity-60">
        {pending ? "Guardando…" : "Activar mi cuenta"}
      </button>
    </form>
  );
}
