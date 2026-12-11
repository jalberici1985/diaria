import Link from "next/link";
import Logo from "./Logo";
import { NAV } from "@/lib/nav";

export default function Footer() {
  return (
    <footer className="mt-auto bg-navy px-4 pt-7 pb-5 text-slate-300">
      <div className="mx-auto max-w-6xl space-y-4">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-4 md:flex-row md:items-center">
          <div className="space-y-2">
            <Logo variant="dark" />
            <p className="text-xs text-slate-400">Formación docente continua en tecnología educativa, evaluación y gestión académica.</p>
          </div>
          <nav className="flex flex-wrap gap-4 text-xs font-semibold">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="hover:text-white">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="text-[0.72rem] leading-relaxed text-slate-400">
          Aviso institucional: Los cursos de DIARIA constituyen trayectos de formación continua y actualización profesional no
          conducentes a título de grado ni posgrado oficial en los términos de la Ley de Educación Nacional N° 26.206 y la Ley de
          Educación Superior N° 24.521.
        </p>
        <p className="text-[0.72rem] text-slate-500">© {new Date().getFullYear()} DIARIA. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
