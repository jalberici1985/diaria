import Link from "next/link";
import { and, eq, gt, isNull } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { hashToken } from "@/lib/auth/token";
import { EMAIL } from "@/lib/site";
import ActivarForm from "./ActivarForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "Activar cuenta", robots: { index: false } };

export default async function Activar({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const [row] = await db
    .select({ name: schema.users.name, email: schema.users.email })
    .from(schema.accessTokens)
    .innerJoin(schema.users, eq(schema.accessTokens.userId, schema.users.id))
    .where(and(eq(schema.accessTokens.tokenHash, hashToken(token)), isNull(schema.accessTokens.usedAt), gt(schema.accessTokens.expiresAt, new Date())));
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-md space-y-4 rounded-2xl border border-line bg-white p-6 text-center">
        <span className="block text-xs font-semibold text-brand">Campus Virtual DIARIA</span>
        {row ? (
          <>
            <h1 className="text-2xl font-bold text-navy">Bienvenida/o, {row.name.split(" ")[0]}</h1>
            <p className="text-sm text-slate-600">Vas a ingresar con <strong className="text-navy">{row.email}</strong>. Elegí tu contraseña para entrar al campus.</p>
            <ActivarForm token={token} />
          </>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-navy">El enlace venció o ya se usó</h1>
            <p className="text-sm text-slate-600">Pedí uno nuevo en <Link href="/campus/recuperar" className="font-semibold text-brand underline">¿Olvidaste tu contraseña?</Link> o escribinos a {EMAIL}.</p>
          </>
        )}
      </div>
    </section>
  );
}
