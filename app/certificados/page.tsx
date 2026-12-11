import type { Metadata } from "next";
import { redirect } from "next/navigation";
import VerificarForm from "@/components/VerificarForm";

export const metadata: Metadata = { title: "Verificar un certificado" };

export default async function Certificados({ searchParams }: { searchParams: Promise<{ codigo?: string }> }) {
  const { codigo } = await searchParams;
  const limpio = (codigo ?? "").trim().toUpperCase().replace(/\s+/g, "");
  if (limpio) redirect(`/certificados/${encodeURIComponent(limpio)}`);
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-xl space-y-4 rounded-2xl border border-line bg-white p-6">
        <span className="block text-xs font-semibold text-brand">Verificación de certificado</span>
        <h1 className="text-2xl font-bold text-navy">Verificar un certificado</h1>
        <p className="text-sm text-slate-600">
          Ingresá el código que figura en el certificado (por ejemplo, DIA-AB12-CD34). También podés escanear el código QR del PDF.
        </p>
        <VerificarForm />
      </div>
    </section>
  );
}
