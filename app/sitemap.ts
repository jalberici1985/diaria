import { GUIAS } from "@/lib/guias";
import type { MetadataRoute } from "next";
import { getVisibleCourses } from "@/lib/catalog";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const courses = await getVisibleCourses();
  return [
    ...["", "/cursos", "/biblioteca", "/instituciones", "/institucional", "/preguntas-frecuentes", "/contacto", "/terminos", "/privacidad", "/arrepentimiento"].map((p) => ({ url: `${SITE_URL}${p}` })),
    ...courses.map((c) => ({ url: `${SITE_URL}/cursos/${c.slug}`, lastModified: c.updatedAt })),
    ...GUIAS.map((g) => ({ url: `${SITE_URL}/biblioteca/${g.slug}` })),
  ];
}
