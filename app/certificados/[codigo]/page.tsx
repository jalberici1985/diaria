import type { Metadata } from "next";
import CourseTitle from "@/components/CourseTitle";
import { certificateByCode } from "@/lib/campus/data";
import IconoLinkedIn from "@/components/IconoLinkedIn";
import { fechaLarga } from "@/lib/campus/certificate-pdf";
import { LINKEDIN_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

// Título y descripción para la vista previa al compartir en LinkedIn u otras redes
export async function generateMetadata({ params }: { params: Promise<{ codigo: string }> }): Promise<Metadata> {
  const { codigo } = await params;
  const row = /^DIA-[A-Z0-9]{4}-[A-Z0-9]{4}$/i.test(codigo) ? await certificateByCode(codigo) : null;
  const base: Metadata = { title: "Verificación de certificado", robots: { index: false } };
  if (!row) return base;
  const title = `Certificado DIARIA: ${row.course.title}`;
  const description = `${row.cert.fullName} aprobó el curso «${row.course.title}» (${row.course.duration}) de DIARIA, capacitación docente. Certificado verificable ${row.cert.code}.`;
  return {
    ...base,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      locale: "es_AR",
      siteName: "DIARIA",
      images: [
        row.course.banner
          ? { url: row.course.banner, width: 1600, height: 900 }
          : { url: "/banners/portada.jpg", width: 2400, height: 1029 },
      ],
    },
  };
}

export default async function Verificar({ params }: { params: Promise<{ codigo: string }> }) {
  const { codigo } = await params;
  const row = /^DIA-[A-Z0-9]{4}-[A-Z0-9]{4}$/i.test(codigo) ? await certificateByCode(codigo) : null;
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-xl space-y-4 rounded-2xl border border-line bg-white p-6">
        <span className="block text-xs font-semibold text-brand">Verificación de certificado</span>
        {row ? (
          <>
            <p className="inline-flex items-center gap-2 rounded-full bg-mint px-3 py-1 text-sm font-bold text-brand">
              ✓ Certificado válido
            </p>
            <h1 className="text-2xl font-bold text-navy">{row.cert.fullName}</h1>
            <p className="text-sm text-slate-600">aprobó el curso de formación continua</p>
            <CourseTitle>{row.course.title}</CourseTitle>
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-slate-500">Carga horaria</dt>
                <dd className="font-semibold text-navy">{row.course.duration}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Fecha de emisión</dt>
                <dd className="font-semibold text-navy">{fechaLarga(row.cert.issuedAt)}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Evaluación final</dt>
                <dd className="font-semibold text-navy">{row.cert.finalScore}%</dd>
              </div>
              <div>
                <dt className="text-slate-500">Código</dt>
                <dd className="font-semibold text-navy">{row.cert.code}</dd>
              </div>
            </dl>
            <p className="text-xs text-slate-500">
              Capacitación y actualización profesional continua. No conduce a título de grado ni de posgrado oficial (Leyes 26.206 y
              24.521).
            </p>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-navy"
            >
              <IconoLinkedIn className="h-4 w-4 text-[#0A66C2]" />
              DIARIA en LinkedIn
            </a>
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
