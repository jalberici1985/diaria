"use client";
import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { completarPaso } from "@/app/campus/acciones";
import { Check } from "./MarkDone";

/**
 * Marca un paso como completado solo: cuando el final de la sección queda a la vista
 * durante un momento (o sea, el estudiante la recorrió hasta abajo).
 */
export default function AutoDone({
  slug,
  stepKey,
  done,
  hint = "Se marca como completado al llegar al final.",
}: {
  slug: string;
  stepKey: string;
  done: boolean;
  hint?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [ok, setOk] = useState(done);
  const [, start] = useTransition();
  const router = useRouter();

  useEffect(() => {
    if (ok || !ref.current) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const obs = new IntersectionObserver(
      ([e]) => {
        clearTimeout(timer);
        if (e.isIntersecting)
          timer = setTimeout(() => {
            obs.disconnect();
            setOk(true);
            start(async () => {
              await completarPaso(slug, stepKey);
              router.refresh();
            });
          }, 1500);
      },
      { threshold: 1 },
    );
    obs.observe(ref.current);
    return () => {
      clearTimeout(timer);
      obs.disconnect();
    };
  }, [ok, slug, stepKey, router]);

  return (
    <div ref={ref} className="mt-5 flex items-center gap-2 border-t border-line pt-4 text-sm">
      {ok ? (
        <span className="inline-flex items-center gap-2 rounded-full bg-mint px-3 py-1 font-semibold text-brand">
          <Check /> Completado
        </span>
      ) : (
        <span className="text-slate-500">{hint}</span>
      )}
    </div>
  );
}
