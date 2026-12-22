"use client";
import { useState, useTransition } from "react";
import { generarEnlace } from "@/app/campus/acciones";

export default function NuevoEnlace({ userId }: { userId: number }) {
  const [link, setLink] = useState<string | null>(null);
  const [pending, start] = useTransition();
  if (link)
    return (
      <button type="button" onClick={() => navigator.clipboard.writeText(link)} className="break-all text-left text-xs text-brand underline" title="Copiar">
        {link}
      </button>
    );
  return (
    <button type="button" disabled={pending} onClick={() => start(async () => setLink(await generarEnlace(userId)))} className="text-xs font-semibold text-brand underline">
      {pending ? "Generando…" : "Nuevo enlace de acceso"}
    </button>
  );
}
