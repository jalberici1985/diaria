"use client";
import { useState } from "react";

export default function CopyPrompt({ title, text }: { title: string; text: string }) {
  const [ok, setOk] = useState(false);
  return (
    <div className="overflow-hidden rounded-xl border border-navy/20 bg-navy text-slate-100">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-sage">{title}</span>
        <button
          type="button"
          onClick={async () => {
            await navigator.clipboard.writeText(text);
            setOk(true);
            setTimeout(() => setOk(false), 1800);
          }}
          className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold hover:bg-white/20"
        >
          {ok ? "✅ Copiada" : "📋 Copiar"}
        </button>
      </div>
      <pre className="whitespace-pre-wrap px-4 py-3 font-sans text-sm leading-relaxed">{text}</pre>
    </div>
  );
}
