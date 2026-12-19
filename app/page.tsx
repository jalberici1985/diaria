import Image from "next/image";
import Link from "next/link";
import Catalog from "@/components/Catalog";
import Logo from "@/components/Logo";
import Faq from "@/components/Faq";
import HeroCarousel from "@/components/HeroCarousel";
import ProximosCursos from "@/components/ProximosCursos";
import VideoRecorrido from "@/components/VideoRecorrido";

const ASI_SE_CURSA = [
  { icono: "📱", t: "Desde el celular o la computadora", d: "El curso se hace entero en cualquiera de los dos y retomás donde lo dejaste." },
  { icono: "⏱️", t: "A tu ritmo", d: "Sin horarios fijos: avanzás módulo por módulo cuando te queda cómodo." },
  { icono: "🎓", t: "Con certificado verificable", d: "Al terminar descargás tu certificado con código QR y lo sumás a tu perfil." },
];

export const dynamic = "force-dynamic";

export default function Inicio() {
  return (
    <>
      <HeroCarousel />

      <div className="mx-auto max-w-6xl px-4 pt-6">
        <div className="relative aspect-[21/9] overflow-hidden rounded-2xl border border-line bg-mint lg:aspect-[4/1]">
          <Image
            src="/banners/portada.jpg"
            alt="Docentes trabajando alrededor de una mesa en una sala de profesores"
            fill
            priority
            sizes="(min-width:1152px) 1120px, 100vw"
            className="object-cover lg:object-[50%_33%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent"
          />
          <div className="absolute bottom-2 left-2 origin-bottom-left scale-[0.68] [filter:drop-shadow(0_1px_3px_rgba(0,0,0,0.55))] sm:bottom-5 sm:left-5 sm:scale-100">
            <Logo variant="dark" />
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-4 pt-7 pb-8">
        <span className="block text-xs font-semibold text-brand">Oferta académica</span>
        <h2 className="mb-4 text-xl font-bold text-navy sm:text-2xl">Cursos disponibles</h2>
        <Catalog />
      </section>

      <ProximosCursos />

      <section className="border-t border-line bg-white px-4 py-7">
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-line bg-surf p-4 text-center">
            <div className="flex h-9 items-center justify-center text-2xl font-bold text-brand">100%</div>
            <div className="text-xs font-medium text-slate-600">Con entregable aplicado al aula</div>
          </div>
          <div className="rounded-2xl border border-line bg-surf p-4 text-center">
            <div className="flex h-9 items-center justify-center text-2xl font-bold text-navy">Virtual</div>
            <div className="text-xs font-medium text-slate-600">Cursada asincrónica en Campus</div>
          </div>
          <div className="col-span-2 rounded-2xl border border-line bg-surf p-4 text-center sm:col-span-1">
            <div className="flex h-9 items-center justify-center text-2xl font-bold text-brand">📱 💻</div>
            <div className="text-xs font-medium text-slate-600">Para cursar desde celular o computadora</div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-8">
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-navy p-6 text-white sm:flex-row sm:items-center">
          <div>
            <span className="block text-xs font-semibold text-mint/80">Para instituciones</span>
            <p className="text-lg font-bold">¿Querés capacitar a todo tu equipo docente?</p>
            <p className="text-sm text-mint">Cursos para equipos, propuestas a medida y cursos en colaboración con tu institución.</p>
          </div>
          <Link href="/instituciones" className="shrink-0 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-navy hover:bg-mint">
            Conocé las propuestas →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-8">
        <div className="grid items-center gap-6 rounded-2xl border border-line bg-white p-5 sm:p-8 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-10">
          <div className="md:order-2">
            <span className="block text-xs font-semibold text-brand">Recorrido por el campus</span>
            <h2 className="mb-5 text-xl font-bold text-navy sm:text-2xl">Así se cursa en DIARIA</h2>
            <ul className="space-y-4">
              {ASI_SE_CURSA.map((f) => (
                <li key={f.t} className="flex gap-3">
                  <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mint text-lg">
                    {f.icono}
                  </span>
                  <div>
                    <p className="font-bold text-navy">{f.t}</p>
                    <p className="text-sm text-slate-600">{f.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <VideoRecorrido className="w-full md:order-1" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="max-w-3xl">
          <span className="block text-xs font-semibold text-brand">Preguntas frecuentes</span>
          <h2 className="mb-4 text-xl font-bold text-navy sm:text-2xl">Cómo funciona</h2>
          <Faq />
        </div>
      </section>
    </>
  );
}
