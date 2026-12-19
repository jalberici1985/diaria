"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Lámina de repaso del módulo: recuadro propio, botón para ampliar (se recorre con el dedo o el mouse, con zoom) y botón para descargar.
type Props = {
  titulo: string;
  web: string;
  grande: string;
  curso: string;
  modulo: number;
};

const ZOOMS = [1, 1.75, 2.5];

export default function Lamina({ titulo, web, grande, curso, modulo }: Props) {
  const [abierta, setAbierta] = useState(false);
  const [zoom, setZoom] = useState(0);
  const cerrar = useRef<HTMLButtonElement>(null);
  const caja = useRef<HTMLDivElement>(null);
  const archivo = `DIARIA - ${curso} - Módulo ${modulo}.jpg`;
  const alt = `Lámina de repaso del módulo ${modulo}: ${titulo}`;

  useEffect(() => {
    if (!abierta) return;
    const previo = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    cerrar.current?.focus();
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAbierta(false);
      if (e.key === "+" || e.key === "=")
        setZoom((z) => Math.min(z + 1, ZOOMS.length - 1));
      if (e.key === "-") setZoom((z) => Math.max(z - 1, 0));
    };
    window.addEventListener("keydown", tecla);
    return () => {
      document.body.style.overflow = previo;
      window.removeEventListener("keydown", tecla);
    };
  }, [abierta]);

  // al cambiar el zoom, mantener el centro de lo que se estaba mirando
  const cambiarZoom = (nuevo: number) => {
    const c = caja.current;
    if (!c || nuevo === zoom) return;
    const f = ZOOMS[nuevo] / ZOOMS[zoom];
    const cx = (c.scrollLeft + c.clientWidth / 2) * f;
    const cy = (c.scrollTop + c.clientHeight / 2) * f;
    setZoom(nuevo);
    requestAnimationFrame(() => {
      c.scrollLeft = cx - c.clientWidth / 2;
      c.scrollTop = cy - c.clientHeight / 2;
    });
  };

  const boton =
    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand";

  return (
    <section
      className="mt-6 rounded-2xl border-2 border-sage/50 bg-surf p-3 sm:p-4"
      aria-label="Lámina de repaso"
    >
      <div className="mb-3 flex items-center gap-2 px-1">
        <span
          aria-hidden
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-base shadow-sm ring-1 ring-line"
        >
          📌
        </span>
        <p className="text-sm leading-tight">
          <span className="font-bold text-navy">Lámina de repaso</span>
          <span className="block text-slate-500 sm:ml-1 sm:inline">
            lo central del módulo en una mirada
          </span>
        </p>
      </div>
      <button
        type="button"
        onClick={() => {
          setZoom(0);
          setAbierta(true);
        }}
        className="block w-full cursor-zoom-in overflow-hidden rounded-xl border border-line bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        aria-label={`Ampliar la ${alt.charAt(0).toLowerCase()}${alt.slice(1)}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={web}
          alt={alt}
          loading="lazy"
          className="block h-auto w-full"
        />
      </button>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setZoom(0);
            setAbierta(true);
          }}
          className={`${boton} bg-brand text-white hover:bg-navy`}
        >
          <span aria-hidden>🔍</span>Ampliar
        </button>
        <a
          href={grande}
          download={archivo}
          className={`${boton} border border-line bg-white text-navy hover:border-brand`}
        >
          <span aria-hidden>⬇️</span>Descargar
        </a>
      </div>

      {abierta &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            className="fixed inset-0 z-[100] flex flex-col bg-navy"
          >
            <div className="flex items-center justify-between gap-2 px-3 py-2 text-white">
              <p className="min-w-0 truncate text-sm font-semibold">{titulo}</p>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => cambiarZoom(Math.max(zoom - 1, 0))}
                  disabled={zoom === 0}
                  aria-label="Alejar"
                  className="h-10 w-10 rounded-full bg-white/10 text-xl font-bold hover:bg-white/20 disabled:opacity-40"
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={() =>
                    cambiarZoom(Math.min(zoom + 1, ZOOMS.length - 1))
                  }
                  disabled={zoom === ZOOMS.length - 1}
                  aria-label="Acercar"
                  className="h-10 w-10 rounded-full bg-white/10 text-xl font-bold hover:bg-white/20 disabled:opacity-40"
                >
                  +
                </button>
                <a
                  href={grande}
                  download={archivo}
                  aria-label="Descargar"
                  title="Descargar"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
                >
                  <span aria-hidden>⬇️</span>
                </a>
                <button
                  ref={cerrar}
                  type="button"
                  onClick={() => setAbierta(false)}
                  aria-label="Cerrar"
                  className="h-10 w-10 rounded-full bg-white text-lg font-bold text-navy hover:bg-mint"
                >
                  ✕
                </button>
              </div>
            </div>
            <div
              ref={caja}
              className="flex-1 touch-pan-x touch-pan-y overflow-auto overscroll-contain"
              onDoubleClick={() => cambiarZoom(zoom === 0 ? 1 : 0)}
            >
              <div className="flex min-h-full items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={grande}
                  alt={alt}
                  draggable={false}
                  style={{
                    width: `${ZOOMS[zoom] * 100}%`,
                    maxWidth: zoom === 0 ? "1600px" : "none",
                  }}
                  className={`mx-auto block h-auto flex-none select-none ${zoom === 0 ? "cursor-zoom-in" : "cursor-zoom-out"}`}
                />
              </div>
            </div>
            <p className="px-3 py-2 text-center text-xs text-mint/80">
              Usá + y − para acercar. Recorré la lámina con el dedo o el mouse.
              Tocá dos veces para acercar o volver.
            </p>
          </div>,
          document.body,
        )}
    </section>
  );
}
