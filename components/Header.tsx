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
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" aria-label="DIARIA, ir al inicio" className="min-w-0">
          <Logo />
        </Link>

        <nav className="hidden gap-1 rounded-xl border border-line bg-surf p-1 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-lg px-4 py-1.5 text-sm font-semibold ${
                active(n.href) ? "bg-white text-navy shadow-sm" : "text-slate-600 hover:text-navy"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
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
          <Link href="/campus" className="rounded-full bg-navy px-4 py-2 text-xs font-bold text-white hover:bg-brand sm:text-sm">
            Campus
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="rounded-xl border border-line p-2 text-navy md:hidden"
            aria-label="Menú"
            aria-expanded={open}
          >
            ☰
          </button>
        </div>
      </div>
      {open && (
        <div className="space-y-1 border-t border-line bg-white px-4 py-3 md:hidden">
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
