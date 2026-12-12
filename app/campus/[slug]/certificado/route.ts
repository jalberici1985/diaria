import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/session";
import { certificateFor, courseForUser } from "@/lib/campus/data";
import { certificatePdf } from "@/lib/campus/certificate-pdf";
import { EMAIL, PUBLIC_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const user = await getSessionUser();
  if (!user) return NextResponse.redirect(new URL("/campus", req.url));
  const data = await courseForUser(user, slug);
  if (!data) return new NextResponse("No encontrado", { status: 404 });
  const { course } = data;

  const cert = await certificateFor(user.id, course.id);
  const admin = user.role === "admin";
  if (!cert && !admin) return new NextResponse("Todavía no hay un certificado emitido para este curso.", { status: 404 });

  const code = cert?.code ?? "DIA-0000-0000";
  const bytes = await certificatePdf({
    fullName: cert?.fullName ?? "Nombre y Apellido",
    courseTitle: course.title,
    duration: course.duration,
    modality: course.modality,
    finalScore: cert?.finalScore ?? 100,
    issuedAt: cert?.issuedAt ?? new Date(),
    code,
    verifyUrl: `${PUBLIC_URL}/certificados/${code}`,
    site: PUBLIC_URL,
    email: EMAIL,
    preview: !cert,
  });
  return new NextResponse(Buffer.from(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="certificado-diaria-${slug}.pdf"`,
      "Cache-Control": "private, no-store",
    },
  });
}
