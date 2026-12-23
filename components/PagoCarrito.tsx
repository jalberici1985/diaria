"use client";
import Link from "next/link";
import { useState, useTransition } from "react";
import { iniciarPagoMP, iniciarPagoPayPal, type InicioPago } from "@/app/carrito/acciones";
import { formatUsd } from "@/lib/pricing";
import { EMAIL } from "@/lib/site";
import { pixel, PIXEL_ID } from "@/lib/pixel";

type Props = { slugs: string[]; promo: string; activo: boolean; activoUsd: boolean; totalUsd: number; totalArs: number };

// Datos de quien compra y botones de pago: Mercado Pago (pesos) y PayPal (dólares, desde el exterior).
// Con ningún pago habilitado, muestra el aviso.
export default function PagoCarrito({ slugs, promo, activo, activoUsd, totalUsd, totalArs }: Props) {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [acepto, setAcepto] = useState(false);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const [via, setVia] = useState<"mp" | "pp">("mp");

  if (!activo && !activoUsd)
    return (
      <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
        El pago en línea se habilita en los próximos días. Mientras tanto, escribinos a {EMAIL} y te inscribimos.
      </p>
    );

  const pagar = (con: "mp" | "pp") =>
    start(async () => {
      setError("");
      setVia(con);
      const r: InicioPago = await (con === "pp" ? iniciarPagoPayPal : iniciarPagoMP)(slugs, promo, nombre, correo);
      if (r.ok) {
        pixel("InitiateCheckout", {
          value: con === "pp" ? totalUsd : totalArs,
          currency: con === "pp" ? "USD" : "ARS",
          num_items: slugs.length,
          content_ids: slugs,
          content_type: "product",
        });
        window.location.href = r.url;
      }
      else setError(r.error);
    });

  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        pagar(activo ? "mp" : "pp");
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
      {PIXEL_ID && (
        <p className="-mt-1 text-xs text-slate-500">
          Este sitio usa el píxel de Meta para medir sus anuncios. Más información en{" "}
          <Link href="/privacidad" className="underline">
            Privacidad
          </Link>
          .
        </p>
      )}
      {activo && (
        <button
          disabled={pending || !acepto}
          className="w-full rounded-full bg-brand py-3 font-bold text-white hover:bg-navy disabled:cursor-not-allowed disabled:opacity-50"
        >
          {pending && via === "mp" ? "Conectando con Mercado Pago…" : "Pagar con Mercado Pago"}
        </button>
      )}
      {activoUsd && (
        <div className="space-y-1.5">
          {activo && <p className="pt-1 text-center text-xs font-semibold text-slate-600">¿Pagás desde el exterior?</p>}
          <button
            type="button"
            onClick={(e) => {
              if (e.currentTarget.form?.reportValidity()) pagar("pp");
            }}
            disabled={pending || !acepto}
            className="w-full rounded-full border-2 border-[#003087] bg-white py-2.5 font-bold text-[#003087] hover:bg-[#003087]/5 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {pending && via === "pp" ? "Conectando con PayPal…" : `Pagar ${formatUsd(totalUsd)} con PayPal`}
          </button>
        </div>
      )}
      {error && (
        <p className="text-sm font-semibold text-rose-700" role="alert">
          {error}
        </p>
      )}
      <p className="text-xs leading-relaxed text-slate-500">
        {activo && "Desde Argentina pagás en pesos con Mercado Pago (tarjeta, dinero en cuenta u otros medios). "}
        {activoUsd && "Desde el exterior pagás en dólares con PayPal, con tu cuenta o con tarjeta. "}
        Con el pago confirmado, la inscripción queda hecha y creás tu contraseña del campus.
      </p>
    </form>
  );
}
