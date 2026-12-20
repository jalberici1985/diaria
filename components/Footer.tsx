import Link from "next/link";
import Logo from "./Logo";
import { NAV } from "@/lib/nav";
import IconoLinkedIn from "@/components/IconoLinkedIn";
import PreferenciasCookies from "@/components/PreferenciasCookies";
import { EMAIL, INSTAGRAM, INSTAGRAM_URL, LINKEDIN_URL } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-auto bg-navy px-4 pt-7 pb-5 text-slate-300">
      <div className="mx-auto max-w-6xl space-y-4">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-4 md:flex-row md:items-center">
          <div className="space-y-2">
            <Logo variant="dark" />
            <p className="text-xs text-slate-400">Formación docente continua en herramientas digitales, IA e innovación educativa.</p>
          </div>
          <nav className="flex flex-wrap gap-4 text-xs font-semibold">
            {NAV.filter((n) => n.href !== "/contacto").map((n) => (
              <Link key={n.href} href={n.href} className="hover:text-white">
                {n.label}
              </Link>
            ))}
            <Link href="/terminos" className="hover:text-white">Términos y Condiciones</Link>
            <Link href="/privacidad" className="hover:text-white">Privacidad</Link>
            <PreferenciasCookies />
            <Link href="/certificados" className="hover:text-white">Verificar certificado</Link>
            <Link href="/arrepentimiento" className="rounded-full border border-white/60 px-3 py-0.5 text-white hover:bg-white hover:text-navy">
              Botón de arrepentimiento
            </Link>
            <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-1.5 hover:text-white">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              {EMAIL}
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-white">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
              {INSTAGRAM}
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-white">
              <IconoLinkedIn className="h-3.5 w-3.5" />
              LinkedIn
            </a>
          </nav>
        </div>
        <p className="text-[0.72rem] leading-relaxed text-slate-400">
          Aviso institucional: los cursos de DIARIA son propuestas de formación continua y actualización profesional no conducentes a
          título de grado ni posgrado oficial (Leyes N° 26.206 y N° 24.521).
        </p>
        <p className="text-[0.72rem] text-slate-400">© {new Date().getFullYear()} DIARIA. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
