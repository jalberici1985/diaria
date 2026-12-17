"use client";
import { useState, useTransition } from "react";
import { generarEnlace } from "@/app/campus/acciones";

export default function NuevoEnlace({ userId }: { userId: number }) {
  const [res, setRes] = useState<{ link: string; enviado: boolean; email: string } | null>(null);
  const [pending, start] = useTransition();
  if (res)
    return (
      <span className="block text-xs">
        {res.enviado && <span className="block font-semibold text-brand">✉️ Enviado por correo a {res.email}</span>}
        <button type="button" onClick={() => navigator.clipboard.writeText(res.link)} className="break-all text-left text-brand underline" title="Copiar">
          {res.link}
        </button>
      </span>
    );
  return (
    <button type="button" disabled={pending} onClick={() => start(async () => setRes(await generarEnlace(userId)))} className="text-xs font-semibold text-brand underline">
      {pending ? "Generando…" : "Nuevo enlace de acceso"}
    </button>
  );
}
