"use client";
// Píxel de Meta: mide visitas y compras que vienen de los anuncios (nunca dentro del campus).
// Se informa en Privacidad (punto 6) y en el carrito.
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { PIXEL_ID } from "@/lib/pixel";

export default function MetaPixel() {
  const path = usePathname();
  const primera = useRef(true);
  const activo = !!PIXEL_ID && !path.startsWith("/campus");

  // visita a cada página nueva (la primera la registra el script al cargar)
  useEffect(() => {
    if (!activo) return;
    if (primera.current) {
      primera.current = false;
      return;
    }
    (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq?.("track", "PageView");
  }, [path, activo]);

  if (!activo) return null;

  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL_ID}');fbq('track','PageView');`}
    </Script>
  );
}
