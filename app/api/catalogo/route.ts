import { NextResponse } from "next/server";
import { getVisibleCourses } from "@/lib/catalog";

export const dynamic = "force-dynamic";

// Lista breve de cursos visibles (nombre, dirección, área y precio), para el asistente y las sugerencias del carrito.
export async function GET() {
  const list = await getVisibleCourses();
  return NextResponse.json(list.map((c) => ({ slug: c.slug, title: c.title, category: c.category, priceArs: c.priceArs, banner: c.banner })));
}
