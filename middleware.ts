import { NextResponse, type NextRequest } from "next/server";
import { redireccionDominio } from "@/lib/dominio";

// Redirección permanente de la dirección vieja de Vercel al dominio propio.
export function middleware(req: NextRequest) {
  const destino = redireccionDominio(req.headers.get("host"), req.nextUrl.pathname, req.nextUrl.search);
  return destino ? NextResponse.redirect(destino, 308) : NextResponse.next();
}

export const config = { matcher: "/((?!_next/static|_next/image).*)" };
