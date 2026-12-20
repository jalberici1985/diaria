import { asc } from "drizzle-orm";
import CampusBar from "@/components/campus/CampusBar";
import { requireAdmin } from "@/lib/auth/session";
import { db, schema } from "@/lib/db";
import CursoForm from "./CursoForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "Cursos y precios", robots: { index: false } };

export default async function Cursos() {
  const user = await requireAdmin();
  const cursos = await db.select().from(schema.courses).orderBy(asc(schema.courses.position));
  return (
    <>
      <CampusBar user={user} />
      <section className="px-4 py-8">
        <div className="mx-auto max-w-5xl space-y-4">
          <h1 className="text-2xl font-bold text-navy">Cursos y precios</h1>
          <p className="text-sm text-slate-600">
            Mostrá u ocultá cada curso en el sitio y cambiá su precio. Los cambios se ven en el momento y se mantienen aunque se publique
            una versión nueva de la web. Un curso oculto no aparece en el catálogo ni se puede comprar; quienes ya lo compraron lo siguen
            viendo en su campus. El 10% de descuento desde 3 cursos se aplica solo sobre estos precios. Las compras ya hechas conservan el
            precio que pagaron.
          </p>
          {cursos.map((c) => (
            <CursoForm
              key={c.id}
              c={{
                id: c.id,
                title: c.title,
                slug: c.slug,
                priceArs: c.priceArs,
                priceUsd: Number(c.priceUsd),
                hidden: c.hidden,
                cambiado: c.adminPriceArs !== null || c.adminPriceUsd !== null || c.adminHidden !== null,
              }}
            />
          ))}
        </div>
      </section>
    </>
  );
}
