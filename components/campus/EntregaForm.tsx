"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { guardarEntrega } from "@/app/campus/acciones";
import { Check } from "./MarkDone";

// mensajes breves al enviar
const ENVIADA = "✅ ¡Entrega enviada! Queda guardada y la vas a retomar en la consigna final del curso.";
const ENVIADA_FINAL = "🎉 ¡Entregable final enviado! Solo te falta la evaluación final para obtener tu certificado.";

const words = (t: string) => (t.trim().match(/\S+/g) ?? []).length;

type Props = {
  slug: string;
  /** 1 a 4: módulo; 0: integración del cierre */
  module: number;
  maxWords: number;
  initial: string;
  sentAt: string | null;
  /** Entregas cerradas (ya se envió el entregable final) o vista de administrador */
  locked: boolean;
  admin: boolean;
  sendLabel?: string;
};

export default function EntregaForm({ slug, module, maxWords, initial, sentAt, locked, admin, sendLabel = "Enviar entrega" }: Props) {
  const [text, setText] = useState(initial);
  const [editing, setEditing] = useState(!sentAt);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();
  const router = useRouter();
  const n = words(text);
  const over = n > maxWords;

  const act = (submit: boolean) =>
    start(async () => {
      const r = await guardarEntrega(slug, module, text, submit);
      if (!r.ok) return setMsg({ ok: false, text: r.error });
      setMsg({ ok: true, text: submit ? (module === 0 ? ENVIADA_FINAL : ENVIADA) : "Borrador guardado. Podés seguir más tarde." });
      if (submit) setEditing(false);
      router.refresh();
    });

  if (admin)
    return <p className="rounded-xl bg-surf p-3 text-sm text-slate-600">Acá cada estudiante escribe y envía su entrega (máximo {maxWords} palabras). Las entregas enviadas se ven en Administración → Entregas.</p>;

  if (!editing && sentAt)
    return (
      <div className="space-y-3">
        <p className="inline-flex items-center gap-2 rounded-full bg-mint px-3 py-1 text-sm font-semibold text-brand">
          <Check /> Enviada el {new Date(sentAt).toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric" })}
        </p>
        {msg?.ok && (
          <p className="rounded-xl border border-sage/30 bg-mint px-4 py-3 text-sm font-semibold text-brand" role="status">
            {msg.text}
          </p>
        )}
        <div className="whitespace-pre-wrap rounded-xl border border-line bg-white p-4 text-sm leading-relaxed text-slate-800">{initial}</div>
        {!locked && (
          <button type="button" onClick={() => { setText(initial); setEditing(true); setMsg(null); }} className="text-sm font-semibold text-brand underline">
            Corregir y volver a enviar
          </button>
        )}
      </div>
    );

  return (
    <div className="space-y-2">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={10}
        disabled={locked}
        aria-label="Tu entrega"
        placeholder="Escribí o pegá acá tu entrega."
        className="w-full rounded-xl border border-line bg-white p-3 text-sm leading-relaxed focus:border-sage focus:outline-none"
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className={`text-xs font-semibold ${over ? "text-red-700" : "text-slate-500"}`}>{n} / {maxWords} palabras</span>
        <div className="flex flex-wrap gap-2">
          <button type="button" disabled={pending || locked || over} onClick={() => act(false)} className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-navy disabled:opacity-50">
            Guardar borrador
          </button>
          <button type="button" disabled={pending || locked || over || n < 30} onClick={() => act(true)} className="rounded-full bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-navy disabled:opacity-50">
            {pending ? "Guardando…" : sendLabel}
          </button>
        </div>
      </div>
      {msg && <p className={`text-sm ${msg.ok ? "text-brand" : "text-red-700"}`} role="status">{msg.text}</p>}
    </div>
  );
}
