"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { useCart } from "./CartProvider";
import { NAV } from "@/lib/nav";

export default function Header() {
  const path = usePathname();
  const { slugs, bump } = useCart();
  const [open, setOpen] = useState(false);
  const [saltando, setSaltando] = useState(false);

  // Al agregar un curso, el carrito salta y se pinta de verde un momento.
  useEffect(() => {
    if (!bump) return;
    setSaltando(true);
    const t = setTimeout(() => setSaltando(false), 900);
    return () => clearTimeout(t);
  }, [bump]);
  // Sesión de administrador: el botón del campus pasa a «Modo Administrador» en celeste (cookie de aviso que pone el ingreso)
  const [admin, setAdmin] = useState(false);
  useEffect(() => {
    setAdmin(/(?:^|;\s*)diaria_modo=admin(?:;|$)/.test(document.cookie));
  }, [path]);
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" aria-label="DIARIA, ir al inicio" className="min-w-0 lg:shrink-0">
          <Logo />
        </Link>

        <nav className="hidden gap-0.5 rounded-xl border border-line bg-surf p-1 lg:flex xl:gap-1">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`whitespace-nowrap rounded-lg px-2 py-1.5 text-[13px] font-semibold xl:px-4 xl:text-sm ${
                active(n.href) ? "bg-white text-navy shadow-sm" : "text-slate-600 hover:text-navy"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link
            href="/carrito"
            className={`relative rounded-full border p-2 transition-colors ${saltando ? "carrito-salta border-brand bg-brand text-white" : "border-line text-navy"}`}
            aria-label={`Carrito, ${slugs.length} cursos`}
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path d="M3 4h2l2.4 11h10.2L20 7H6" />
              <circle cx="9" cy="19" r="1.4" />
              <circle cx="17" cy="19" r="1.4" />
            </svg>
            <span className="absolute -top-1 -right-1 flex h-[1.1rem] min-w-[1.1rem] items-center justify-center rounded-full bg-brand text-[0.65rem] font-bold text-white">
              {slugs.length}
            </span>
          </Link>
          <Link
            href="/campus"
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 sm:px-4 text-xs font-bold whitespace-nowrap text-white sm:text-sm ${
              admin ? "bg-sky-500 hover:bg-sky-600" : "bg-navy hover:bg-brand"
            }`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="hidden h-4 w-4 sm:block"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M14 4h5v16h-5M10 8l4 4-4 4M14 12H4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {/* Texto completo donde entra sin partirse; en celular y con el menú completo apretado, solo "Campus" */}
            {admin ? (
              <>
                <span className="sm:hidden lg:inline xl:hidden">Admin</span>
                <span className="hidden sm:inline lg:hidden xl:inline">Modo Administrador</span>
              </>
            ) : (
              <>
                <span className="sm:hidden lg:inline xl:hidden">Campus</span>
                <span className="hidden sm:inline lg:hidden xl:inline">Ingresar al campus</span>
              </>
            )}
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="rounded-xl border border-line p-2 text-navy lg:hidden"
            aria-label="Menú"
            aria-expanded={open}
          >
            ☰
          </button>
        </div>
      </div>
      {open && (
        <div className="space-y-1 border-t border-line bg-white px-4 py-3 lg:hidden">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2 text-sm font-semibold">
              {n.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
