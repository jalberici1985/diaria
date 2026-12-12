"use client";
import Link from "next/link";
import { useActionState, useState } from "react";
import { ingresar } from "./acciones";

export default function LoginForm() {
  const [error, action, pending] = useActionState(ingresar, null);
  // controlado: así el correo no se borra si la contraseña es incorrecta
  const [usuario, setUsuario] = useState("");
  const field = "w-full rounded-lg border border-line bg-surf px-3 py-2 text-sm text-navy outline-none focus:border-brand";
  return (
    <form action={action} className="space-y-3 text-left">
      <label className="block space-y-1">
        <span className="text-xs font-semibold text-slate-600">Correo electrónico</span>
        <input name="usuario" autoComplete="username" required className={field} value={usuario} onChange={(e) => setUsuario(e.target.value)} />
      </label>
      <label className="block space-y-1">
        <span className="text-xs font-semibold text-slate-600">Contraseña</span>
        <input name="contrasena" type="password" autoComplete="current-password" required className={field} />
      </label>
      {error && <p className="text-sm font-semibold text-red-700">{error}</p>}
      <button disabled={pending} className="w-full rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-navy disabled:opacity-60">
        {pending ? "Ingresando…" : "Ingresar"}
      </button>
      <p className="text-center">
        <Link href="/campus/recuperar" className="text-xs font-semibold text-brand underline">¿Olvidaste tu contraseña?</Link>
      </p>
    </form>
  );
}
