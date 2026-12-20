"use client";
// Píxel de Meta con aviso de cookies: no se carga hasta que la persona acepta (y nunca dentro del campus).
import Link from "next/link";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CONSENTIMIENTO, EVENTO_CONSENTIMIENTO, PIXEL_ID } from "@/lib/pixel";

export default function MetaPixel() {
  const path = usePathname();
  const [eleccion, setEleccion] = useState<"si" | "no" | null | undefined>(undefined);
  const primera = useRef(true);

  useEffect(() => {
    const leer = () => {
      try {
        const v = localStorage.getItem(CONSENTIMIENTO);
        setEleccion(v === "si" || v === "no" ? v : null);
      } catch {
        setEleccion(null);
      }
    };
    leer();
    window.addEventListener(EVENTO_CONSENTIMIENTO, leer);
    return () => window.removeEventListener(EVENTO_CONSENTIMIENTO, leer);
  }, []);

  const enCampus = path.startsWith("/campus");
  const activo = !!PIXEL_ID && eleccion === "si" && !enCampus;

  // visita a cada página nueva (la primera la registra el script al cargar)
  useEffect(() => {
    if (!activo) return;
    if (primera.current) {
      primera.current = false;
      return;
    }
    (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq?.("track", "PageView");
  }, [path, activo]);

  if (!PIXEL_ID) return null;

  const elegir = (v: "si" | "no") => {
    try {
      localStorage.setItem(CONSENTIMIENTO, v);
    } catch {}
    setEleccion(v);
  };

  return (
    <>
      {activo && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL_ID}');fbq('track','PageView');`}
        </Script>
      )}
      {eleccion === null && !enCampus && (
        <div
          role="dialog"
          aria-label="Aviso de cookies"
          className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-2xl border border-line bg-white p-4 text-sm text-slate-700 shadow-xl sm:bottom-5"
        >
          <p>
            Usamos cookies de medición de Meta (Facebook e Instagram) para saber qué anuncios funcionan. Podés aceptarlas o rechazarlas:
            el sitio funciona igual. Más información en la{" "}
            <Link href="/privacidad" className="font-semibold text-brand underline">
              Política de privacidad
            </Link>
            .
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button onClick={() => elegir("si")} className="rounded-full bg-brand px-4 py-2 font-semibold text-white hover:bg-navy">
              Aceptar
            </button>
            <button onClick={() => elegir("no")} className="rounded-full border border-line px-4 py-2 font-semibold text-navy hover:bg-surf">
              Rechazar
            </button>
          </div>
        </div>
      )}
    </>
  );
}
