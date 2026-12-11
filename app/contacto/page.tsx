import CopyEmail from "@/components/CopyEmail";

export const metadata = { title: "Contacto" };

// Pendiente: reemplazar por una dirección con el dominio de DIARIA.
const EMAIL = "javieralberici@gmail.com";
const INSTAGRAM = "diaria.pedagogia";

export default function Contacto() {
  return (
    <section className="px-4 py-8">
      <div className="mx-auto max-w-3xl space-y-4 rounded-2xl border border-line bg-white p-6">
        <div>
          <span className="block text-xs font-semibold text-brand">Contacto</span>
          <h1 className="text-2xl font-bold text-navy sm:text-3xl">Consultas académicas e institucionales</h1>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Para consultas sobre los contenidos, inscripciones o propuestas de capacitación para equipos docentes, escribinos por
            correo electrónico o a través de Instagram.
          </p>
        </div>
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-line bg-surf p-4 sm:flex-row sm:items-center">
          <div>
            <span className="block text-xs font-semibold text-slate-500">Correo electrónico</span>
            <span className="text-base font-semibold text-navy">{EMAIL}</span>
          </div>
          <div className="flex gap-2">
            <a href={`mailto:${EMAIL}`} className="rounded-xl bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-navy">
              Enviar correo
            </a>
            <CopyEmail email={EMAIL} />
          </div>
        </div>
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-line bg-surf p-4 sm:flex-row sm:items-center">
          <div>
            <span className="block text-xs font-semibold text-slate-500">Instagram</span>
            <span className="text-base font-semibold text-navy">@{INSTAGRAM}</span>
          </div>
          <a
            href={`https://www.instagram.com/${INSTAGRAM}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-navy px-4 py-2 text-center text-sm font-bold text-navy hover:bg-navy hover:text-white"
          >
            Abrir perfil
          </a>
        </div>
      </div>
    </section>
  );
}
