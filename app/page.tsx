import Image from "next/image";
import Catalog from "@/components/Catalog";
import Logo from "@/components/Logo";

export const dynamic = "force-dynamic";

export default function Inicio() {
  return (
    <>
      <section className="bg-gradient-to-br from-navy via-[#2F6049] to-brand px-4 py-10 text-white">
        <div className="mx-auto max-w-6xl space-y-3">
          <span className="inline-block rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-xs font-medium text-mint">
            Formación docente continua
          </span>
          <h1 className="max-w-4xl font-display text-3xl font-semibold leading-tight sm:text-[2.6rem]">
            Herramientas digitales, evaluación e IA en la práctica docente
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-emerald-50/90 sm:text-base">
            Cursos cortos dirigidos a docentes de distintos niveles educativos y equipos de gestión académica. Cada propuesta
            termina con un recurso, tablero o instrumento listo para aplicar en tus clases.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pt-6">
        <div className="relative aspect-[21/9] overflow-hidden rounded-2xl border border-line bg-mint">
          <Image src="/banners/portada.jpg" alt="Docentes trabajando alrededor de una mesa en una sala de profesores" fill priority sizes="(min-width:1152px) 1120px, 100vw" className="object-cover" />
          <div className="absolute bottom-2 left-2 origin-bottom-left scale-[0.68] rounded-xl bg-white/92 px-3 py-2 shadow-sm backdrop-blur sm:bottom-5 sm:left-5 sm:scale-100 sm:px-4 sm:py-3">
            <Logo />
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-4 pt-7 pb-8">
        <span className="block text-xs font-semibold text-brand">Oferta académica</span>
        <h2 className="mb-4 text-xl font-bold text-navy sm:text-2xl">Trayectos disponibles</h2>
        <Catalog />
      </section>

      <section className="border-t border-line bg-white px-4 py-7">
        <div className="mx-auto grid max-w-3xl grid-cols-2 gap-4">
          <div className="rounded-2xl border border-line bg-surf p-4 text-center">
            <div className="text-2xl font-bold text-brand">100%</div>
            <div className="text-xs font-medium text-slate-600">Con entregable aplicado al aula</div>
          </div>
          <div className="rounded-2xl border border-line bg-surf p-4 text-center">
            <div className="text-2xl font-bold text-navy">Virtual</div>
            <div className="text-xs font-medium text-slate-600">Cursada asincrónica en Campus</div>
          </div>
        </div>
      </section>
    </>
  );
}
