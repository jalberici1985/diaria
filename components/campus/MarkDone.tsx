"use client";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { completarPaso } from "@/app/campus/acciones";

export default function MarkDone({ slug, stepKey, done, label = "Marcar como completado" }: { slug: string; stepKey: string; done: boolean; label?: string }) {
  const [pending, start] = useTransition();
  const router = useRouter();
  if (done)
    return (
      <span className="inline-flex items-center gap-2 rounded-full bg-mint px-4 py-2 text-sm font-semibold text-brand">
        <Check /> Completado
      </span>
    );
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => start(async () => { await completarPaso(slug, stepKey); router.refresh(); })}
      className="inline-flex items-center gap-2 rounded-full border-2 border-brand px-4 py-2 text-sm font-semibold text-brand hover:bg-brand hover:text-white disabled:opacity-60"
    >
      <span className="h-4 w-4 rounded-full border-2 border-current" /> {pending ? "Guardando…" : label}
    </button>
  );
}

export function Check({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="currentColor" aria-hidden>
      <path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z" clipRule="evenodd" />
    </svg>
  );
}
