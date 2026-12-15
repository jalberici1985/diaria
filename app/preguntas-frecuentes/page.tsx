import Link from "next/link";
import Faq from "@/components/Faq";

export const metadata = { title: "Preguntas frecuentes" };

export default function PreguntasFrecuentes() {
  return (
    <section className="px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl space-y-4">
          <div>
            <span className="block text-xs font-semibold text-brand">Preguntas frecuentes</span>
            <h1 className="text-2xl font-bold text-navy sm:text-3xl">Cómo funciona</h1>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Inscripción, cursada, certificados y pagos. Si no encontrás tu respuesta,{" "}
              <Link href="/contacto" className="font-semibold text-brand underline hover:text-navy">
                escribinos
              </Link>
              .
            </p>
          </div>
          <Faq />
        </div>
      </div>
    </section>
  );
}
