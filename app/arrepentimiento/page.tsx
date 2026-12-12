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
            La compra puede revocarse dentro de los <strong>10 días corridos</strong> desde la contratación, sin costo y sin explicar el motivo
            (art. 34 de la Ley de Defensa del Consumidor N° 24.240 y art. 1110 del Código Civil y Comercial).
          </p>
          <p>
            Al enviar el formulario se muestra en pantalla un <strong>código de identificación</strong> de la solicitud. Después se
            confirma la baja por correo y se devuelve el importe por el mismo medio de pago.
          </p>
        </div>
        <ArrepentimientoForm email={EMAIL} />
        <p className="text-xs text-slate-500">
          También se puede pedir por correo a {EMAIL}. Más información en los{" "}
          <Link href="/terminos" className="font-semibold text-brand underline">Términos y Condiciones</Link>.
        </p>
      </div>
    </section>
  );
}
