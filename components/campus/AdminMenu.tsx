"use client";
// Menú desplegable del administrador: un botón por grupo (Estudiantes, Cursos, Dinero) que abre sus secciones.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MENU_ADMIN, PANEL, grupoDeRuta } from "@/lib/campus/admin-menu";

export default function AdminMenu() {
  const path = usePathname();
  const [abierto, setAbierto] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const actual = grupoDeRuta(path);

  useEffect(() => setAbierto(null), [path]);
  useEffect(() => {
    if (!abierto) return;
    const fuera = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setAbierto(null);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(null);
    document.addEventListener("mousedown", fuera);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", fuera);
      document.removeEventListener("keydown", esc);
    };
  }, [abierto]);

  return (
    <div ref={ref} className="flex flex-wrap items-center gap-1">
      <Link
        href={PANEL}
        className={`rounded-full px-3 py-1.5 font-semibold ${path === PANEL ? "bg-mint text-navy" : "text-slate-600 hover:text-navy"}`}
      >
        Panel
      </Link>
      {MENU_ADMIN.map((g) => (
        <div key={g.id} className="relative">
          <button
            type="button"
            aria-expanded={abierto === g.id}
            aria-haspopup="true"
            onClick={() => setAbierto(abierto === g.id ? null : g.id)}
            className={`flex items-center gap-1 rounded-full px-3 py-1.5 font-semibold ${actual === g.id || abierto === g.id ? "bg-mint text-navy" : "text-slate-600 hover:text-navy"}`}
          >
            {g.label}
            <svg viewBox="0 0 12 12" className={`h-3 w-3 transition-transform ${abierto === g.id ? "rotate-180" : ""}`} aria-hidden="true">
              <path d="M2 4.5 6 8l4-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {abierto === g.id && (
            <div className="absolute left-0 top-full z-40 mt-2 w-72 rounded-2xl border border-line bg-white p-2 shadow-lg">
              {g.secciones.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className={`flex items-start gap-3 rounded-xl px-3 py-2 hover:bg-mint ${path === s.href || path.startsWith(s.href + "/") ? "bg-mint" : ""}`}
                >
                  <span className="text-lg leading-6" aria-hidden="true">{s.icon}</span>
                  <span>
                    <span className="block text-sm font-semibold text-navy">{s.label}</span>
                    <span className="block text-xs text-slate-500">{s.desc}</span>
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
