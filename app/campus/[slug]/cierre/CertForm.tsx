"use client";
import { useActionState } from "react";
import { emitirCertificado } from "@/app/campus/acciones";

export default function CertForm({ slug, defaultName }: { slug: string; defaultName: string }) {
  const [error, action, pending] = useActionState(emitirCertificado.bind(null, slug), null);
  return (
    <form action={action} className="space-y-3">
      <label className="block space-y-1">
        <span className="text-sm font-semibold text-navy">Nombre y apellido tal como querés que figure en el certificado</span>
        <input name="nombre" defaultValue={defaultName} required minLength={5} maxLength={90} className="w-full rounded-lg border border-line bg-surf px-3 py-2 text-navy outline-none focus:border-brand" />
      </label>
      <p className="text-xs text-slate-500">Revisalo bien: una vez emitido, el certificado no se puede modificar.</p>
      {error && <p className="text-sm font-semibold text-red-700">{error}</p>}
      <button disabled={pending} className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-navy disabled:opacity-60">
        {pending ? "Emitiendo…" : "Emitir mi certificado"}
      </button>
    </form>
  );
}
