"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Flechita para volver al inicio de la página. Solo en celulares, y aparece después de bajar un buen tramo.
export default function VolverArriba() {
  const [visible, setVisible] = useState(false);
  const path = usePathname();
  // En la ficha del curso hay una barra de compra pegada abajo: la flechita se ubica por encima.
  const enFicha = /^\/(cursos|biblioteca)\/[^/]+$/.test(path);

  useEffect(() => {
    const revisar = () => setVisible(window.scrollY > 700);
    revisar();
    window.addEventListener("scroll", revisar, { passive: true });
    return () => window.removeEventListener("scroll", revisar);
  }, []);

  return (
    <button
      type="button"
      aria-label="Volver arriba"
      tabIndex={visible ? 0 : -1}
      onClick={() =>
        window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
      }
      className={`fixed right-[1.375rem] z-40 flex h-11 w-11 items-center justify-center rounded-full bg-navy/90 text-white shadow-lg backdrop-blur transition-all duration-300 md:hidden ${
        enFicha ? "bottom-[10.5rem]" : "bottom-24"
      } ${visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4">
        <path d="m6 14 6-6 6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
