"use client";
import { useTransition } from "react";
import { extenderAcceso } from "@/app/campus/acciones";

export default function ExtenderAcceso({ enrollmentId }: { enrollmentId: number }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => start(() => extenderAcceso(enrollmentId))}
      className="ml-1 font-semibold text-brand underline disabled:opacity-50"
    >
      {pending ? "Extendiendo…" : "Extender 6 meses"}
    </button>
  );
}
