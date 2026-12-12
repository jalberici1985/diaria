"use client";
import { useActionState } from "react";
import { pedirAcceso } from "@/app/acciones-publicas";

export default function RecuperarForm() {
  const [msg, action, pending] = useActionState(pedirAcceso, null);
  const field = "w-full rounded-lg border border-line bg-surf px-3 py-2 text-sm text-navy outline-none focus:border-brand";
  if (msg?.startsWith("Listo")) return <p className="rounded-xl bg-mint p-4 text-sm text-navy">{msg}</p>;
  return (
    <form action={action} className="space-y-3 text-left">
      <label className="block space-y-1">
        <span className="text-xs font-semibold text-slate-600">Correo electrónico con el que te inscribiste</span>
        <input name="correo" type="email" required autoComplete="email" className={field} />
      </label>
      {msg && <p className="text-sm font-semibold text-red-700">{msg}</p>}
      <button disabled={pending} className="w-full rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-navy disabled:opacity-60">
        {pending ? "Enviando…" : "Pedir una contraseña nueva"}
      </button>
    </form>
  );
}
