import type { Metadata } from "next";
import Link from "next/link";
import { EMAIL } from "@/lib/site";
import RecuperarForm from "./RecuperarForm";

export const metadata: Metadata = { title: "Recuperar contraseña", robots: { index: false } };

export default function Recuperar() {
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-md space-y-4 rounded-2xl border border-line bg-white p-6 text-center">
        <span className="block text-xs font-semibold text-brand">Campus Virtual DIARIA</span>
        <h1 className="text-2xl font-bold text-navy">¿Olvidaste tu contraseña?</h1>
        <p className="text-sm text-slate-600">
          Indicá tu correo y te enviamos un enlace para crear una contraseña nueva. El enlace sirve una sola vez y vence a los 14 días.
        </p>
        <RecuperarForm />
        <p className="text-xs text-slate-500">
          Si no te llega en un día hábil, escribinos a {EMAIL}. <Link href="/campus" className="font-semibold text-brand underline">Volver al ingreso</Link>
        </p>
      </div>
    </section>
  );
}
