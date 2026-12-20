"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";
import { pixel } from "@/lib/pixel";

// "chico" para las tarjetas del catálogo, "grande" para la ficha del curso.
export default function AddToCart({ slug, size = "chico" }: { slug: string; size?: "chico" | "grande" }) {
  const { slugs, add } = useCart();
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
