import { getSessionUser } from "@/lib/auth/session";
import { certificateRegistry, fecha, toCsv } from "@/lib/campus/admin-data";
import { PUBLIC_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getSessionUser();
  if (user?.role !== "admin") return new Response("No autorizado", { status: 403 });
  const rows = await certificateRegistry();
  const csv = toCsv([
    ["Código", "Nombre en el certificado", "Correo", "Curso", "Carga horaria", "Fecha de emisión", "Nota final (%)", "Verificación"],
    ...rows.map((r) => [r.code, r.fullName, r.email, r.course, r.duration, fecha(r.issuedAt), r.finalScore, `${PUBLIC_URL}/certificados/${r.code}`]),
  ]);
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="certificados-diaria-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
