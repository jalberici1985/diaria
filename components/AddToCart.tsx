"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export default function AddToCart({ slug }: { slug: string }) {
  const { slugs, add } = useCart();
  if (slugs.includes(slug))
    return (
      <Link href="/carrito" className="rounded-full border border-brand px-5 py-2 text-sm font-semibold text-brand hover:bg-mint">
        En el carrito · Ver
      </Link>
    );
  return (
    <button onClick={() => add(slug)} className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white hover:bg-navy">
      Agregar al carrito
    </button>
  );
}
