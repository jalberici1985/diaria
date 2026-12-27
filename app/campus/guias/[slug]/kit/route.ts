import { readFile } from "node:fs/promises";
import path from "node:path";
import { and, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/session";
import { db, schema } from "@/lib/db";
import { guiaPorSlugTodas } from "@/lib/guias";
import { kitDeGuia } from "@/lib/kits";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Descarga del kit de recursos editables (ZIP con Word y Excel) de una guía comprada. Mismas reglas que el PDF.
export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const user = await getSessionUser();
  if (!user) return NextResponse.redirect(new URL("/campus", req.url));
  const g = guiaPorSlugTodas((await params).slug);
  const kit = g ? kitDeGuia(g.slug) : null;
  if (!g?.archivo || !kit) return new NextResponse("No encontramos ese kit.", { status: 404 });
  if (user.role !== "admin") {
    const [c] = await db
      .select({ id: schema.guidePurchases.id })
      .from(schema.guidePurchases)
      .where(and(eq(schema.guidePurchases.userId, user.id), eq(schema.guidePurchases.guideSlug, g.slug)));
    if (!c) return NextResponse.redirect(new URL(`/biblioteca/${g.slug}`, req.url));
  }
  const bytes = await readFile(path.join(process.cwd(), "contenido", "kits", kit.archivo));
  return new NextResponse(new Uint8Array(bytes), {
    headers: {
      "content-type": "application/zip",
      "content-disposition": `attachment; filename="Kit-Guia-DIARIA-${g.numero}.zip"`,
      "cache-control": "private, no-store",
    },
  });
}
