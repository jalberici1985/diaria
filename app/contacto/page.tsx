import Link from "next/link";
import CopyEmail from "@/components/CopyEmail";
import IconoLinkedIn from "@/components/IconoLinkedIn";
import { EMAIL, INSTAGRAM, INSTAGRAM_URL, LINKEDIN_NOMBRE, LINKEDIN_URL } from "@/lib/site";

export const metadata = { title: "Contacto" };

export default function Contacto() {
  return (
    <section className="px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 max-w-3xl">
          <span className="block text-xs font-semibold text-brand">Contacto</span>
          <h1 className="text-2xl font-bold text-navy sm:text-3xl">Escribinos</h1>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Consultas sobre cursos, inscripciones o capacitaciones para equipos docentes, por correo, Instagram o LinkedIn. Si escribís por una
            institución, mirá las{" "}
            <Link href="/instituciones" className="font-semibold text-brand underline hover:text-navy">
              propuestas para instituciones
            </Link>
            .
          </p>
        </div>
        <div className="max-w-3xl space-y-4 rounded-2xl border border-line bg-white p-6">
          <div className="flex items-start gap-3 rounded-2xl border border-brand/20 bg-mint p-4 text-sm leading-relaxed text-slate-700">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="mt-0.5 h-5 w-5 shrink-0 text-brand"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14" strokeLinecap="round" />
              <circle cx="12" cy="17" r="0.6" fill="currentColor" />
            </svg>
            <p>
              Antes de escribirnos, te recomendamos revisar las{" "}
              <Link href="/preguntas-frecuentes" className="font-semibold text-brand underline hover:text-navy">
                preguntas frecuentes
              </Link>
              : ahí respondemos las consultas más habituales sobre inscripción, cursada, certificados y pagos.
            </p>
          </div>
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-line bg-surf p-4 sm:flex-row sm:items-center">
            <div>
              <span className="block text-xs font-semibold text-slate-600">Correo electrónico</span>
              <span className="text-sm font-semibold break-all text-navy sm:text-base">{EMAIL}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-navy"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                Enviar correo
              </a>
              <CopyEmail email={EMAIL} />
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-surf p-4">
            <div>
              <span className="block text-xs font-semibold text-slate-600">Seguinos en Instagram</span>
              <span className="text-base font-semibold text-navy">{INSTAGRAM}</span>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de DIARIA"
              title="Instagram"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-navy text-navy hover:bg-navy hover:text-white"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-surf p-4">
            <div>
              <span className="block text-xs font-semibold text-slate-600">Seguinos en LinkedIn</span>
              <span className="text-base font-semibold text-navy">{LINKEDIN_NOMBRE}</span>
            </div>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de DIARIA"
              title="LinkedIn"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-navy text-navy hover:bg-navy hover:text-white"
            >
              <IconoLinkedIn className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
