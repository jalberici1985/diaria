import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/session";
import { courseForUser } from "@/lib/campus/data";
import { guiaPdf } from "@/lib/campus/guia-pdf";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

/** Guía descargable de herramientas y recursos del curso (solo para quien lo cursa y para el administrador). */
export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const user = await getSessionUser();
  if (!user) return NextResponse.redirect(new URL("/campus", req.url));
  const data = await courseForUser(user, slug);
  if (!data) return new NextResponse("No encontrado", { status: 404 });
  const bytes = await guiaPdf(data.course.title, data.content, SITE_URL);
  return new NextResponse(Buffer.from(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="guia-diaria-${slug}.pdf"`,
      "Cache-Control": "private, no-store",
    },
  });
}
