import { CATEGORIES } from "@/content/courses";
import { getVisibleCourses } from "@/lib/catalog";
import CourseCard from "./CourseCard";
import CourseGrid from "./CourseGrid";

export default async function Catalog() {
  const courses = await getVisibleCourses();
  const entries = courses.map((c) => ({
    slug: c.slug,
    category: c.category,
    text: [c.title, c.category, c.purpose, c.deliverable, ...c.modules.map((m) => m.title)].join(" ").toLowerCase(),
    card: <CourseCard c={c} />,
  }));
  // solo las categorías que tienen algún curso visible
  const categories = CATEGORIES.filter((cat) => courses.some((c) => c.category === cat));
  return <CourseGrid entries={entries} categories={categories} />;
}
