"use client";
import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { completarPaso } from "@/app/campus/acciones";

/** Datos para marcar el paso como completado cuando se exploraron todas las partes de un esquema o mapa. */
export type Avance = { slug: string; stepKey: string; done: boolean };

/**
 * Lleva la cuenta de las partes que se abrieron. Al abrir todas, marca el paso como completado (como las fichas).
 * Sin `avance` (por ejemplo, en una vista previa) solo cuenta.
 */
export function useExplorar(total: number, avance?: Avance) {
  const [vistas, setVistas] = useState<Set<number>>(new Set());
  const [ok, setOk] = useState(avance?.done ?? false);
  const [, start] = useTransition();
  const router = useRouter();
  const ver = (i: number) => setVistas((s) => (s.has(i) ? s : new Set(s).add(i)));

  useEffect(() => {
    if (!avance || ok || vistas.size < total) return;
    setOk(true);
    start(async () => {
      await completarPaso(avance.slug, avance.stepKey);
      router.refresh();
    });
  }, [vistas, total, ok, avance, router]);

  return { vistas, ver, completo: ok || vistas.size >= total };
}

/** Línea de avance: «Exploraste 2 de 5» o «✓ Completado». */
export function Contador({ vistas, total, completo, texto }: { vistas: number; total: number; completo: boolean; texto: string }) {
  return (
    <p className="flex flex-wrap items-center justify-between gap-2 text-sm">
      <span className="text-slate-600">{texto}</span>
      <span
        className={`rounded-full px-3 py-1 text-xs font-bold ${completo ? "bg-brand text-white" : "bg-mint text-brand"}`}
        aria-live="polite"
      >
        {completo ? "✓ Completado" : `Exploraste ${Math.min(vistas, total)} de ${total}`}
      </span>
    </p>
  );
}

/** true cuando el elemento entra en pantalla (una sola vez): sirve para que las partes aparezcan de a una. */
export function useAlVer<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visto, setVisto] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || visto) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setVisto(true), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, [visto]);
  return { ref, visto };
}

/** Clases para que una parte aparezca con un leve desplazamiento, escalonada según su orden (respeta «reducir movimiento»). */
export const aparecer = (visto: boolean) =>
  `motion-safe:transition-all motion-safe:duration-500 ${visto ? "opacity-100 translate-y-0" : "motion-safe:opacity-0 motion-safe:translate-y-3"}`;
