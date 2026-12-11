import type { Metadata } from "next";
import CourseTitle from "@/components/CourseTitle";
import { certificateByCode } from "@/lib/campus/data";
import { fechaLarga } from "@/lib/campus/certificate-pdf";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Verificación de certificado", robots: { index: false } };

export default async function Verificar({ params }: { params: Promise<{ codigo: string }> }) {
  const { codigo } = await params;
  const row = /^DIA-[A-Z0-9]{4}-[A-Z0-9]{4}$/i.test(codigo) ? await certificateByCode(codigo) : null;
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-xl space-y-4 rounded-2xl border border-line bg-white p-6">
        <span className="block text-xs font-semibold text-brand">Verificación de certificado</span>
        {row ? (
          <>
            <p className="inline-flex items-center gap-2 rounded-full bg-mint px-3 py-1 text-sm font-bold text-brand">✓ Certificado válido</p>
            <h1 className="text-2xl font-bold text-navy">{row.cert.fullName}</h1>
            <p className="text-sm text-slate-600">aprobó el trayecto de formación continua</p>
            <CourseTitle>{row.course.title}</CourseTitle>
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div><dt className="text-slate-500">Carga horaria</dt><dd className="font-semibold text-navy">{row.course.duration}</dd></div>
              <div><dt className="text-slate-500">Fecha de emisión</dt><dd className="font-semibold text-navy">{fechaLarga(row.cert.issuedAt)}</dd></div>
              <div><dt className="text-slate-500">Evaluación final</dt><dd className="font-semibold text-navy">{row.cert.finalScore}%</dd></div>
              <div><dt className="text-slate-500">Código</dt><dd className="font-semibold text-navy">{row.cert.code}</dd></div>
            </dl>
            <p className="text-xs text-slate-500">
              Trayecto de capacitación y actualización profesional continua. No conduce a título de grado ni de posgrado oficial (Leyes 26.206 y 24.521).
            </p>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-navy">No encontramos ese certificado</h1>
            <p className="text-sm text-slate-600">Revisá que el código esté completo, con el formato DIA-XXXX-XXXX.</p>
          </>
        )}
      </div>
    </section>
  );
}
