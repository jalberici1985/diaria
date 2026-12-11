import type { MetadataRoute } from "next";
import { getVisibleCourses } from "@/lib/catalog";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const courses = await getVisibleCourses();
  return [
    ...["", "/trayectos", "/institucional", "/contacto"].map((p) => ({ url: `${SITE_URL}${p}` })),
    ...courses.map((c) => ({ url: `${SITE_URL}/trayectos/${c.slug}`, lastModified: c.updatedAt })),
  ];
}
