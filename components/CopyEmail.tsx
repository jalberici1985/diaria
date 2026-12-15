"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard?.writeText(email).catch(() => {});
        setDone(true);
        setTimeout(() => setDone(false), 3000);
      }}
      className="whitespace-nowrap rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold text-slate-700 hover:border-navy"
    >
      {done ? "✅ Copiada" : "📋 Copiar dirección"}
    </button>
  );
}
