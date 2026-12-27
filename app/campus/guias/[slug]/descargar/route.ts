import { and, eq, sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/session";
import { db, schema } from "@/lib/db";
import { guiaPorSlugTodas } from "@/lib/guias";
import { guiaConLicencia } from "@/lib/guias-pdf";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Descarga de una guía comprada: solo con sesión y compra registrada (el administrador puede bajarlas todas).
export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const user = await getSessionUser();
  if (!user) return NextResponse.redirect(new URL("/campus", req.url));
  const g = guiaPorSlugTodas((await params).slug);
  if (!g?.archivo) return new NextResponse("No encontramos esa guía.", { status: 404 });

  let codigo = "ADMINISTRADOR";
  if (user.role !== "admin") {
    const [c] = await db
      .select()
      .from(schema.guidePurchases)
      .where(and(eq(schema.guidePurchases.userId, user.id), eq(schema.guidePurchases.guideSlug, g.slug)));
    if (!c) return NextResponse.redirect(new URL(`/biblioteca/${g.slug}`, req.url));
    codigo = c.orderCode;
    await db
      .update(schema.guidePurchases)
      .set({ downloads: sql`${schema.guidePurchases.downloads} + 1`, lastDownloadAt: new Date() })
      .where(eq(schema.guidePurchases.id, c.id));
  }
  const bytes = await guiaConLicencia(g.archivo, { nombre: user.name, correo: user.email, codigo });
  return new NextResponse(Buffer.from(bytes), {
    headers: {
      "content-type": "application/pdf",
      "content-disposition": `attachment; filename="Guia-DIARIA-${g.numero}.pdf"`,
      "cache-control": "private, no-store",
    },
  });
}
