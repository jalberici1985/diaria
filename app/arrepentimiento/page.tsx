import type { Metadata } from "next";
import Link from "next/link";
import { EMAIL } from "@/lib/site";
import ArrepentimientoForm from "./ArrepentimientoForm";

export const metadata: Metadata = { title: "Botón de arrepentimiento" };

export default function Arrepentimiento() {
  return (
    <section className="px-4 py-8">
      <div className="mx-auto max-w-3xl space-y-5 rounded-2xl border border-line bg-white p-6">
        <span className="block text-xs font-semibold text-brand">Derecho del consumidor</span>
        <h1 className="text-2xl font-bold text-navy sm:text-3xl">Botón de arrepentimiento</h1>
        <div className="space-y-2 text-sm leading-relaxed text-slate-700">
          <p>
            Podés revocar tu compra dentro de los <strong>10 días corridos</strong> desde la contratación, sin costo y sin explicar el motivo
            (Ley de Defensa del Consumidor N° 24.240, art. 34, y Código Civil y Comercial, art. 1110).
          </p>
          <p>
            Completá el formulario: al enviarlo vas a recibir en pantalla un <strong>código de identificación</strong> de tu solicitud. Después te
            confirmamos la baja por correo y devolvemos el importe por el mismo medio de pago.
          </p>
        </div>
        <ArrepentimientoForm email={EMAIL} />
        <p className="text-xs text-slate-500">
          También podés pedirlo escribiendo a {EMAIL}. Más información en los{" "}
          <Link href="/terminos" className="font-semibold text-brand underline">Términos y Condiciones</Link>.
        </p>
      </div>
    </section>
  );
}
