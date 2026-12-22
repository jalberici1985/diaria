import CampusBar from "@/components/campus/CampusBar";
import CursosGrid from "@/components/campus/CursosGrid";
import { requireAdmin } from "@/lib/auth/session";

export const dynamic = "force-dynamic";
export const metadata = { title: "Todos los cursos", robots: { index: false } };

export default async function TodosLosCursos() {
  const user = await requireAdmin();
  return (
    <>
      <CampusBar user={user} />
      <CursosGrid user={user} />
    </>
  );
}
