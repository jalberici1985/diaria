"use client";

import { useEffect, useRef, useState } from "react";

// Video vertical del recorrido del campus: arranca solo y sin sonido cuando aparece en pantalla, en repetición,
// con botones para activar la música y para pausar (no se carga hasta que la persona llega a la franja).
export default function VideoRecorrido({
  className = "",
}: {
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [conSonido, setConSonido] = useState(false);
  const [pausado, setPausado] = useState(false);
  const pausaManual = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const quieto = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (quieto) {
      pausaManual.current = true;
      setPausado(true);
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!pausaManual.current) v.play().catch(() => setPausado(true));
        } else if (!v.paused) {
          v.pause();
        }
      },
      { threshold: 0.35 },
    );
    obs.observe(v);
    return () => obs.disconnect();
  }, []);

  const alternarSonido = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setConSonido(!v.muted);
    if (!v.muted && v.paused) {
      pausaManual.current = false;
      v.play().catch(() => {});
    }
  };

  const alternarPausa = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      pausaManual.current = false;
      v.play().catch(() => {});
    } else {
      pausaManual.current = true;
      v.pause();
    }
  };

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-navy ${className}`}
    >
      <video
        ref={ref}
        src="/medios/recorrido-campus.mp4"
        poster="/medios/recorrido-campus.jpg"
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPausado(false)}
        onPause={() => setPausado(true)}
        aria-label="Recorrido por el campus de DIARIA desde el celular: ingreso, portada del curso y módulo 1"
        className="block aspect-[9/16] w-full object-cover"
      />
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/50 to-transparent p-3 pt-10">
        <button
          type="button"
          onClick={alternarSonido}
          aria-pressed={conSonido}
          className="rounded-full bg-white/95 px-4 py-2 text-sm font-bold text-navy shadow hover:bg-mint"
        >
          {conSonido ? "🔇 Silenciar" : "🔊 Activar música"}
        </button>
        <button
          type="button"
          onClick={alternarPausa}
          aria-label={pausado ? "Reproducir el video" : "Pausar el video"}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-navy shadow hover:bg-mint"
        >
          {pausado ? "▶" : "❚❚"}
        </button>
      </div>
    </div>
  );
}
