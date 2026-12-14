import { getSessionUser } from "@/lib/auth/session";
import { fecha, surveyList, toCsv } from "@/lib/campus/admin-data";
import { PREGUNTAS_ENCUESTA } from "@/lib/campus/encuesta";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getSessionUser();
  if (user?.role !== "admin") return new Response("No autorizado", { status: 403 });
  const rows: (string | number)[][] = [
    ["Fecha", "Curso", "Nombre", "Correo", ...PREGUNTAS_ENCUESTA.map((_, i) => `P${i + 1}`), "Comentario"],
  ];
  for (const r of await surveyList()) rows.push([fecha(r.createdAt), r.course, r.name, r.email, ...r.q, r.comment]);
  return new Response(toCsv(rows), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="encuestas-diaria-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
