"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";
import { pixel } from "@/lib/pixel";

const Carrito = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden>
    <path d="M3 4h2l2.4 11h10.2L20 7H6" />
    <circle cx="9" cy="19" r="1.4" />
    <circle cx="17" cy="19" r="1.4" />
  </svg>
);

// "chico" para las tarjetas del catálogo, "grande" para la ficha del curso, "icono" para el carrusel de la portada.
export default function AddToCart({ slug, size = "chico" }: { slug: string; size?: "chico" | "grande" | "icono" }) {
  const { slugs, add } = useCart();
  if (size === "icono") {
    const ya = slugs.includes(slug);
    const caja = "flex h-10 w-11 shrink-0 items-center justify-center rounded-xl border transition";
    return ya ? (
      <Link href="/carrito" aria-label="Ya está en el carrito: ver el carrito" title="En el carrito" className={`${caja} border-brand bg-mint text-brand`}>
        <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24" aria-hidden>
          <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    ) : (
      <button
        onClick={() => {
          add(slug);
          pixel("AddToCart", { content_ids: [slug], content_type: "product" });
        }}
        aria-label="Agregar al carrito"
        title="Agregar al carrito"
        className={`${caja} border-line bg-white text-navy hover:border-brand hover:bg-mint`}
      >
        <Carrito />
      </button>
    );
  }
  const grande = size === "grande";
  const base = grande
    ? "flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-bold shadow-md transition"
    : "rounded-full px-5 py-2 text-sm font-semibold";
  if (slugs.includes(slug))
    return (
      <Link
        href="/carrito"
        className={`${base} ${grande ? "bg-navy text-white hover:bg-brand" : "border border-brand text-brand hover:bg-mint"}`}
      >
        {grande ? "Finalizar compra →" : "En el carrito · Ver"}
      </Link>
    );
  return (
    <button
      onClick={() => {
        add(slug);
        pixel("AddToCart", { content_ids: [slug], content_type: "product" });
      }}
      className={`${base} ${grande ? "bg-[#2E7D4F] text-white hover:-translate-y-0.5 hover:bg-navy hover:shadow-lg" : "bg-brand text-white hover:bg-navy"}`}
    >
      {grande && (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden>
          <path d="M3 4h2l2.4 11h10.2L20 7H6" />
          <circle cx="9" cy="19" r="1.4" />
          <circle cx="17" cy="19" r="1.4" />
        </svg>
      )}
      Agregar al carrito
    </button>
  );
}
