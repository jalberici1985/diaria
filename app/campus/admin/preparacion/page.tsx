import { existsSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import { asc, eq } from "drizzle-orm";
import CampusBar from "@/components/campus/CampusBar";
import CourseTitle from "@/components/CourseTitle";
import { requireAdmin } from "@/lib/auth/session";
import { db, schema } from "@/lib/db";
import { getContent } from "@/content/campus";
import { MEDIOS } from "@/content/campus/medios";
import { LAMINAS } from "@/content/campus/laminas";
import { allMedia } from "@/lib/campus/data";
import { formatArs, formatUsd } from "@/lib/pricing";
import Publicar from "./Publicar";
import { PROXIMOS } from "@/content/proximos";

export const dynamic = "force-dynamic";
export const metadata = { title: "Cursos en preparación", robots: { index: false } };

const publico = (p: string) => existsSync(path.join(process.cwd(), "public", p.replace(/^\//, "")));

export default async function Preparacion() {
  const user = await requireAdmin();
  const cursos = await db.select().from(schema.courses).where(eq(schema.courses.hidden, true)).orderBy(asc(schema.courses.position));
  const media = await allMedia();

  return (
    <>
      <CampusBar user={user} />
      <section className="px-4 py-8">
        <div className="mx-auto max-w-5xl space-y-4">
          <div>
            <h1 className="text-2xl font-bold text-navy">Cursos en preparación</h1>
            <p className="text-sm text-slate-600">
              Los cursos ocultos al público: todavía no aparecen en el catálogo ni se pueden comprar. Vos los ves completos en el campus para
              revisarlos. Cuando todo el checklist esté en verde, publicalo desde acá.
            </p>
          </div>
          {!cursos.length && (
            <p className="rounded-2xl border border-line bg-white p-6 text-sm text-slate-600">
              No hay cursos en preparación: todos están publicados. Cuando armemos un curso nuevo, va a aparecer acá oculto hasta que lo publiques.
            </p>
          )}
          {cursos.map((c) => {
            const content = getContent(c.slug);
            const mods = [1, 2, 3, 4];
            const audiovisuales = mods.filter((n) => MEDIOS[c.slug]?.[n] || media[c.slug]?.[n]).length;
            const laminas = mods.filter((n) => LAMINAS[c.slug] && publico(`/laminas/${c.slug}-m${n}.jpg`)).length;
            const checks: [string, boolean, string][] = [
              ["Contenido de los 4 módulos y el cierre", !!content, content ? "Cargado" : "Falta el contenido de cursada"],
              ["Banner del curso", !!c.banner && publico(c.banner), c.banner ? "Cargado" : "Falta el banner"],
              ["Videos y podcasts", audiovisuales === 4, `${audiovisuales} de 4`],
              ["Láminas de repaso", laminas === 4, `${laminas} de 4`],
              ["Precio", c.priceArs > 0 && Number(c.priceUsd) > 0, `${formatArs(c.priceArs)} · ${formatUsd(Number(c.priceUsd))}`],
            ];
            const listo = checks.every((x) => x[1]);
            return (
              <div key={c.id} className="space-y-4 rounded-2xl border border-line bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <CourseTitle>{c.title}</CourseTitle>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${listo ? "bg-mint text-brand" : "bg-amber-100 text-amber-800"}`}>
                    {listo ? "Listo para publicar" : "En preparación"}
                  </span>
                </div>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {checks.map(([nombre, ok, detalle]) => (
                    <li key={nombre} className="flex items-start gap-2 text-sm">
                      <span aria-hidden="true">{ok ? "✅" : "⏳"}</span>
                      <span>
                        <span className="font-semibold text-navy">{nombre}</span>
                        <span className="block text-xs text-slate-500">{detalle}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  <Link href={`/campus/${c.slug}`} className="rounded-full border border-brand px-4 py-2 text-sm font-semibold text-brand hover:bg-mint">
                    Revisarlo en el campus
                  </Link>
                  <Link href="/campus/admin/cursos" className="rounded-full border border-brand px-4 py-2 text-sm font-semibold text-brand hover:bg-mint">
                    Cambiar el precio
                  </Link>
                  <Publicar id={c.id} title={c.title} listo={listo} />
                </div>
              </div>
            );
          })}

          <div className="space-y-3 pt-4">
            <div>
              <h2 className="text-xl font-bold text-navy">Ideas de cursos</h2>
              <p className="text-sm text-slate-600">
                Cursos pensados para más adelante. No se muestran al público ni tienen campus. Cuando arranquemos uno, se arma oculto y aparece arriba con su checklist.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {PROXIMOS.map((c) => (
                <article key={c.title} className="flex flex-col gap-2 rounded-2xl border border-dashed border-brand/40 bg-white p-4">
                  <span className="self-start rounded-full bg-mint px-2.5 py-0.5 text-[0.7rem] font-semibold text-brand">{c.category}</span>
                  <CourseTitle>{c.title}</CourseTitle>
                  <p className="text-sm leading-relaxed text-slate-600">{c.summary}</p>
                  <p className="text-sm text-slate-700">
                    <span className="font-bold text-navy">Lo que se construye:</span> {c.deliverable}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
