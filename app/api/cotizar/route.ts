import { NextResponse } from "next/server";
import { getActivePromos, getCoursesBySlugs } from "@/lib/catalog";
import { quote } from "@/lib/pricing";
import { mercadoPagoActivo } from "@/lib/pagos/mercadopago";
import { paypalActivo } from "@/lib/pagos/paypal";

// Calcula el total del carrito en el servidor a partir de los cursos elegidos.
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const slugs: string[] = Array.isArray(body?.slugs)
    ? [...new Set<string>(body.slugs.filter((s: unknown) => typeof s === "string"))].slice(0, 50)
    : [];
  const code = typeof body?.code === "string" ? body.code.slice(0, 40) : null;

  const [rows, promos] = await Promise.all([getCoursesBySlugs(slugs), getActivePromos()]);
  const items = rows
    .sort((a, b) => slugs.indexOf(a.slug) - slugs.indexOf(b.slug))
    .map((c) => ({ slug: c.slug, title: c.title, priceArs: c.priceArs, priceUsd: c.priceUsd, banner: c.banner }));
  return NextResponse.json({ ...quote(items, code, promos), pagoArs: mercadoPagoActivo(), pagoUsd: paypalActivo() });
}
