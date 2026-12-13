import Image from "next/image";
import Catalog from "@/components/Catalog";
import Logo from "@/components/Logo";
import Faq from "@/components/Faq";
import HeroCarousel from "@/components/HeroCarousel";
import ProximosCursos from "@/components/ProximosCursos";

export const dynamic = "force-dynamic";

export default function Inicio() {
  return (
    <>
      <HeroCarousel />

      <div className="mx-auto max-w-6xl px-4 pt-6">
        <div className="relative aspect-[21/9] overflow-hidden rounded-2xl border border-line bg-mint">
          <Image
            src="/banners/portada.jpg"
            alt="Docentes trabajando alrededor de una mesa en una sala de profesores"
            fill
            priority
            sizes="(min-width:1152px) 1120px, 100vw"
            className="object-cover"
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
