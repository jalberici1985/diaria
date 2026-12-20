"use client";
import { useEffect } from "react";
import { pixel } from "@/lib/pixel";

/** Compra confirmada: avisa a Meta una sola vez por orden en este navegador. */
export default function PixelCompra({ code, value, currency, ids }: { code: string; value: number; currency: string; ids: string[] }) {
  useEffect(() => {
    const k = `diaria_pixel_${code}`;
    try {
      if (localStorage.getItem(k)) return;
    } catch {}
    // el script del píxel carga después de la página: un momento de espera para que el evento no se pierda
    const t = setTimeout(() => {
      const fbq = (window as unknown as { fbq?: unknown }).fbq;
      if (!fbq) return;
      pixel("Purchase", { value, currency, content_ids: ids, content_type: "product", num_items: ids.length });
      try {
        localStorage.setItem(k, "1");
      } catch {}
    }, 1500);
    return () => clearTimeout(t);
  }, [code, value, currency, ids]);
  return null;
}
