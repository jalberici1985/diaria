"use client";
import Link from "next/link";
import { useState, useTransition } from "react";
import { iniciarPagoMP } from "@/app/carrito/acciones";
import { EMAIL } from "@/lib/site";

// Datos de quien compra y botón de Mercado Pago. Con el pago todavía no habilitado, muestra el aviso.
export default function PagoCarrito({ slugs, promo, activo }: { slugs: string[]; promo: string; activo: boolean }) {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [acepto, setAcepto] = useState(false);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();

  if (!activo)
    return (
      <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
        El pago en línea se habilita en los próximos días. Mientras tanto, escribinos a {EMAIL} y te inscribimos.
      </p>
    );

  const pagar = () =>
    start(async () => {
      setError("");
      const r = await iniciarPagoMP(slugs, promo, nombre, correo);
      if (r.ok) window.location.href = r.url;
      else setError(r.error);
    });

  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        pagar();
      }}
    >
      <p className="text-sm font-semibold text-navy">Tus datos</p>
      <input
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        required
        minLength={5}
        maxLength={90}
        autoComplete="name"
        placeholder="Nombre y apellido"
        aria-label="Nombre y apellido"
        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
      />
      <input
        value={correo}
        onChange={(e) => setCorreo(e.target.value)}
        required
        type="email"
        autoComplete="email"
        placeholder="Correo electrónico"
        aria-label="Correo electrónico"
        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
      />
      <p className="-mt-1 text-xs text-slate-500">Con este correo vas a ingresar al campus.</p>
      <label className="flex items-start gap-2 text-xs leading-relaxed text-slate-600">
        <input type="checkbox" checked={acepto} onChange={(e) => setAcepto(e.target.checked)} required className="mt-0.5" />
        <span>
          Acepto los{" "}
          <Link href="/terminos" className="font-semibold text-brand underline">
            Términos y Condiciones
          </Link>
          .
        </span>
      </label>
      <button
        disabled={pending || !acepto}
        className="w-full rounded-full bg-brand py-3 font-bold text-white hover:bg-navy disabled:cursor-not-allowed disabled:opacity-50"
      >
        {pending ? "Conectando con Mercado Pago…" : "Pagar con Mercado Pago"}
      </button>
      {error && (
        <p className="text-sm font-semibold text-rose-700" role="alert">
          {error}
        </p>
      )}
      <p className="text-xs leading-relaxed text-slate-500">
        Pagás en Mercado Pago con tarjeta, dinero en cuenta u otros medios. Con el pago confirmado, la inscripción queda hecha y creás tu
        contraseña del campus.
      </p>
    </form>
  );
}
