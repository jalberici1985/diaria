"use client";
import { useTransition } from "react";
import { desactivarPrueba } from "@/app/campus/acciones";

export default function Desactivar({ userId }: { userId: number }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => confirm("¿Cortar el acceso de este usuario de prueba?") && start(() => desactivarPrueba(userId))}
      className="mt-1 text-xs font-semibold text-red-700 underline"
    >
      {pending ? "Desactivando…" : "Desactivar ahora"}
    </button>
  );
}
