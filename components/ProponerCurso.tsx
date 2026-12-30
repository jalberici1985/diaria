import { EMAIL } from "@/lib/site";

/** Recuadro chico para docentes que quieren proponer un curso (reemplazó a «Próximamente» en la portada y en /cursos). */
export default function ProponerCurso({ className = "" }: { className?: string }) {
  return (
    <section className={`px-4 py-6 ${className}`}>
      <a
        href={`mailto:${EMAIL}?subject=${encodeURIComponent("Propuesta de curso")}`}
        className="mx-auto flex max-w-xl items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 text-sm text-slate-700 transition hover:border-brand"
      >
        <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mint text-xl">✉️</span>
        <span className="min-w-0">
          <span className="block font-bold text-navy">¿Sos docente y querés proponer un curso?</span>
          <span className="block break-all text-brand underline">{EMAIL}</span>
        </span>
      </a>
    </section>
  );
}
