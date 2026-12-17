import { NextResponse } from "next/server";
import { and, eq, gt, isNull, lte } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { correoAutomatico, enviarCorreo } from "@/lib/email/enviar";
import { correoVencimiento } from "@/lib/email/plantillas";
import { DIAS_AVISO, fechaLarga } from "@/lib/campus/vigencia";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

/**
 * Aviso por correo a quienes les vence el acceso a un curso en los próximos 30 días (una sola vez por inscripción).
 * Lo llama Vercel una vez por día (vercel.json → crons) con «Authorization: Bearer CRON_SECRET».
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) return new NextResponse("No autorizado", { status: 401 });
  if (!correoAutomatico()) return NextResponse.json({ enviados: 0, nota: "Envío automático desactivado (falta RESEND_API_KEY)." });

  const ahora = new Date();
  const limite = new Date(ahora.getTime() + DIAS_AVISO * 86_400_000);
  const filas = await db
    .select({ id: schema.enrollments.id, hasta: schema.enrollments.accessUntil, name: schema.users.name, email: schema.users.email, course: schema.courses.title, slug: schema.courses.slug })
    .from(schema.enrollments)
    .innerJoin(schema.users, eq(schema.enrollments.userId, schema.users.id))
    .innerJoin(schema.courses, eq(schema.enrollments.courseId, schema.courses.id))
    .where(
      and(
        isNull(schema.enrollments.expiryNoticeAt),
        isNull(schema.enrollments.sampleModule),
        isNull(schema.users.testUntil),
        eq(schema.users.role, "student"),
        gt(schema.enrollments.accessUntil, ahora),
        lte(schema.enrollments.accessUntil, limite),
      ),
    )
    .limit(200);

  let enviados = 0;
  for (const f of filas) {
    const c = correoVencimiento({ name: f.name, course: f.course, fecha: fechaLarga(f.hasta!), courseUrl: `${SITE_URL}/campus/${f.slug}`, siteUrl: SITE_URL });
    if (await enviarCorreo({ to: f.email, ...c })) {
      await db.update(schema.enrollments).set({ expiryNoticeAt: new Date() }).where(eq(schema.enrollments.id, f.id));
      enviados++;
    }
  }
  return NextResponse.json({ revisados: filas.length, enviados });
}
