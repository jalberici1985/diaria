import { NextResponse } from "next/server";
import { getVisibleCourses } from "@/lib/catalog";

export const dynamic = "force-dynamic";

// Lista breve de cursos visibles (nombre y dirección), para el asistente de la página.
export async function GET() {
  const list = await getVisibleCourses();
  return NextResponse.json(list.map((c) => ({ slug: c.slug, title: c.title })));
}
