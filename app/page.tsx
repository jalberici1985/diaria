import Link from "next/link";
import CatalogoPortada from "@/components/CatalogoPortada";
import Faq from "@/components/Faq";
import FranjaBiblioteca from "@/components/FranjaBiblioteca";
import HeroCarousel from "@/components/HeroCarousel";
import ProponerCurso from "@/components/ProponerCurso";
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

      <section id="cursos" className="scroll-mt-20 pt-8">
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-3 px-4 pb-3">
          <div>
            <span className="block text-xs font-semibold text-brand">Oferta académica</span>
            <h2 className="text-xl font-bold text-navy sm:text-2xl">Cursos disponibles</h2>
            <p className="text-xs text-slate-500 sm:hidden">Deslizá para ver todos los cursos</p>
          </div>
          <Link href="/cursos" className="shrink-0 text-sm font-bold text-brand hover:text-navy">
            Ver la lista completa →
          </Link>
        </div>
        <CatalogoPortada />
      </section>

      {/* sigue la franja blanca de «Explorá por área» */}
      <ProponerCurso className="bg-white pb-10" />

      <FranjaBiblioteca />

      <section className="border-t-4 border-sage bg-white px-4 py-10">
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

      {/* Para instituciones y recorrido: una sola franja gris con la línea salvia arriba */}
      <div className="border-t-4 border-sage py-10">
      <section className="mx-auto max-w-6xl px-4">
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
      </div>

      <section id="preguntas" className="scroll-mt-20 border-t-4 border-sage bg-white px-4 py-10">
        <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <span className="block text-xs font-semibold text-brand">Preguntas frecuentes</span>
          <h2 className="mb-4 text-xl font-bold text-navy sm:text-2xl">Cómo funciona</h2>
          <Faq />
        </div>
        </div>
      </section>
    </>
  );
}
