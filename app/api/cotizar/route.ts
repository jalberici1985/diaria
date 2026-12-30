import { NextResponse } from "next/server";
import { getActivePromos } from "@/lib/catalog";
import { itemsDelCarrito } from "@/lib/carrito-items";
import { quote } from "@/lib/pricing";
import { mercadoPagoActivo } from "@/lib/pagos/mercadopago";
import { paypalActivo } from "@/lib/pagos/paypal";

// Calcula el total del carrito en el servidor a partir de los cursos y guías elegidos (en items, slug es la clave del carrito).
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const slugs: string[] = Array.isArray(body?.slugs)
    ? [...new Set<string>(body.slugs.filter((s: unknown) => typeof s === "string"))].slice(0, 50)
    : [];
  const code = typeof body?.code === "string" ? body.code.slice(0, 40) : null;

  const [todos, promos] = await Promise.all([itemsDelCarrito(slugs), getActivePromos()]);
  const items = todos.map(({ clave, title, priceArs, priceUsd, listArs, listUsd, banner, tipo, href, cursoSlug }) => ({ slug: clave, title, priceArs, priceUsd, listArs, listUsd, banner, tipo, href, cursoSlug }));
  return NextResponse.json({ ...quote(items, code, promos), pagoArs: mercadoPagoActivo(), pagoUsd: paypalActivo() });
}
