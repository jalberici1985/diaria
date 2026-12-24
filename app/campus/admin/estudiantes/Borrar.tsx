"use client";
import { useTransition } from "react";
import { eliminarEstudiante, quitarInscripcion } from "@/app/campus/acciones";

/** Quita un curso a un estudiante (pide confirmación). */
export function QuitarInscripcion({ id, curso, nombre }: { id: number; curso: string; nombre: string }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() =>
        confirm(`¿Quitar «${curso}» a ${nombre}? Se borran su inscripción, su avance, sus entregas y su certificado de ese curso. No se puede deshacer.`) &&
        start(() => quitarInscripcion(id))
      }
      className="ml-2 font-semibold text-rose-700 underline disabled:opacity-50"
    >
      {pending ? "Quitando…" : "Quitar"}
    </button>
  );
}

/** Elimina a un estudiante con todos sus datos (pide confirmación). */
export function EliminarEstudiante({ id, nombre, correo }: { id: number; nombre: string; correo: string }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() =>
        confirm(
          `¿Eliminar a ${nombre} (${correo})? Se borran su cuenta, todas sus inscripciones, su avance, sus entregas y sus certificados. Las compras quedan en Ventas. No se puede deshacer.`,
        ) && start(() => eliminarEstudiante(id))
      }
      className="mt-2 block rounded-full border border-rose-300 px-3 py-1 font-semibold text-rose-700 hover:bg-rose-50 disabled:opacity-50"
    >
      {pending ? "Eliminando…" : "Eliminar estudiante"}
    </button>
  );
}
