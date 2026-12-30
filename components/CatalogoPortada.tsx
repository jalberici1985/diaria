import { CATEGORIES, CURSOS_NUEVOS } from "@/content/courses";
import { miniBanner } from "@/lib/banners";
import { getVisibleCourses } from "@/lib/catalog";
import { ratingsBySlug } from "@/lib/campus/resenas-datos";
import { formatArs, formatUsd } from "@/lib/pricing";
import CatalogoNavegable, { type CursoPortada } from "./CatalogoNavegable";

// Catálogo de la portada: carrusel con todos los cursos y, abajo, fichas chicas agrupadas por área.
// La lista completa con propósito y «Lo que vas a construir» sigue en /cursos.
export default async function CatalogoPortada() {
  const [courses, ratings] = await Promise.all([getVisibleCourses(), ratingsBySlug()]);
  const cursos: CursoPortada[] = courses.map((c) => ({
    slug: c.slug,
    title: c.title,
    category: c.category,
    banner: c.banner,
    // miniatura cuadrada recortada a mano en public/banners/mini/ (el test exige que exista para cada curso)
    mini: c.banner ? miniBanner(c.banner) : null,
    duration: c.duration,
    ars: formatArs(c.priceArs),
    usd: formatUsd(c.priceUsd),
    antesArs: c.listArs ? formatArs(c.listArs) : null,
    nuevo: CURSOS_NUEVOS.includes(c.slug),
    rating: ratings[c.slug] ?? null,
    text: [c.title, c.category, c.purpose, c.deliverable, ...c.modules.map((m) => m.title)].join(" ").toLowerCase(),
  }));
  const categorias = CATEGORIES.filter((cat) => cursos.some((c) => c.category === cat));
  return <CatalogoNavegable cursos={cursos} categorias={categorias} />;
}
