import Image from "next/image";
import Catalog from "@/components/Catalog";
import Logo from "@/components/Logo";
import Faq from "@/components/Faq";
import ProximosCursos from "@/components/ProximosCursos";
import VerificarForm from "@/components/VerificarForm";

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
            Herramientas digitales, inteligencia artificial e innovación en la práctica docente
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-emerald-50/90 sm:text-base">
            Cursos cortos para docentes de distintos niveles educativos y equipos de gestión académica que quieren incorporar la
            inteligencia artificial y las herramientas digitales con criterio propio. Cada propuesta termina con un recurso, tablero o
            instrumento listo para aplicar en tus clases.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pt-6">
        <div className="relative aspect-[21/9] overflow-hidden rounded-2xl border border-line bg-mint">
          <Image src="/banners/portada.jpg" alt="Docentes trabajando alrededor de una mesa en una sala de profesores" fill priority sizes="(min-width:1152px) 1120px, 100vw" className="object-cover" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" />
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

      <div className="mx-auto max-w-6xl px-4 pb-8">
        <ProximosCursos />
      </div>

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
        <div className="grid gap-6 md:grid-cols-[1.6fr_1fr]">
          <div>
            <span className="block text-xs font-semibold text-brand">Preguntas frecuentes</span>
            <h2 className="mb-4 text-xl font-bold text-navy sm:text-2xl">Cómo funciona</h2>
            <Faq />
          </div>
          <div id="verificar" className="h-fit space-y-3 rounded-2xl border border-line bg-surf p-5">
            <span className="block text-xs font-semibold text-brand">Certificados</span>
            <h2 className="text-lg font-bold text-navy">Verificar un certificado</h2>
            <p className="text-sm text-slate-600">Ingresá el código que figura en el certificado para confirmar que es válido.</p>
            <VerificarForm />
          </div>
        </div>
      </section>
    </>
  );
}
