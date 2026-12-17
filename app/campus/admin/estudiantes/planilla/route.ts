import { getSessionUser } from "@/lib/auth/session";
import { fecha, studentRegistry, toCsv } from "@/lib/campus/admin-data";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getSessionUser();
  if (user?.role !== "admin") return new Response("No autorizado", { status: 403 });
  const students = await studentRegistry();
  const rows: (string | number)[][] = [["Nombre", "Correo", "Alta", "Cuenta", "Curso", "Origen", "Inscripción al curso", "Acceso hasta", "Finalización (certificado)", "Certificado"]];
  for (const s of students) {
    const base = [s.name, s.email, fecha(s.createdAt), s.active ? "Activa" : "Sin activar"];
    if (!s.courses.length) rows.push([...base, "", "", "", "", ""]);
    for (const c of s.courses) rows.push([...base, c.title, c.origin, fecha(c.enrolledAt), fecha(c.accessUntil), c.completedAt ? fecha(c.completedAt) : "", c.certificate ?? ""]);
  }
  return new Response(toCsv(rows), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="estudiantes-diaria-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
