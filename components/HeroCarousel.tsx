"use client";

import Image from "next/image";
import Link from "next/link";
import { BULK_RATE } from "@/lib/pricing";
import { useCallback, useEffect, useRef, useState } from "react";

// Carrusel de la portada: un banner por eje (general, IA, herramientas digitales, beneficios).
// De fondo, la foto de docentes de la portada (oscurecida para que se lea el texto).
// Cambia solo cada 7 segundos, se detiene al tocarlo o pasar el mouse y se desliza con el dedo.
type Slide = {
  label: string;
  title: React.ReactNode;
  text: string;
  /** Versión corta para celulares (si no está, se usa `text`). */
  textoCorto?: string;
  cta: { href: string; label: string };
  /** Segundo botón, con borde (solo en el primer banner). */
  cta2?: { href: string; label: string };
};

const Resaltado = ({ children }: { children: React.ReactNode }) => <span className="text-[#C3E3CF]">{children}</span>;

const SLIDES: Slide[] = [
  {
    label: "Formación docente continua",
    title: (
      <>
        Herramientas digitales, <Resaltado>IA</Resaltado> e innovación en la práctica docente
      </>
    ),
    text: "Cursos cortos para docentes y equipos de gestión académica que quieren incorporar la IA y las herramientas digitales con criterio propio. Cada propuesta termina con un recurso listo para aplicar en tus clases.",
    textoCorto: "Cursos cortos para docentes y equipos de gestión académica, con un recurso listo para aplicar en tus clases.",
    cta: { href: "#cursos", label: "Ver cursos" },
    cta2: { href: "#preguntas", label: "¿Cómo funciona?" },
  },
  {
    label: "Inteligencia artificial",
    title: (
      <>
        La <Resaltado>IA</Resaltado> como aliada, con criterio docente
      </>
    ),
    text: "Planificá, creá materiales y evaluá con Claude, Gemini Notebook y Copilot, sin perder tu mirada.",
    cta: { href: "#cursos", label: "Ver cursos de IA" },
  },
  {
    label: "Herramientas digitales",
    title: (
      <>
        Datos que ayudan a <Resaltado>decidir</Resaltado>
      </>
    ),
    text: "Convertí planillas en tableros de control para seguir la cursada, anticipar el abandono temprano y decidir con datos.",
    cta: { href: "/cursos/indicadores-power-bi", label: "Conocé el curso de Power BI" },
  },
  {
    label: "Beneficios",
    title: (
      <>
        Aprendé a tu ritmo, con <Resaltado>{Math.round(BULK_RATE * 100)}% de descuento</Resaltado>
      </>
    ),
    text: "Llevando 3 cursos o más. Cursada asincrónica, entregable aplicado al aula y certificado verificable.",
    cta: { href: "#cursos", label: "Ver cursos" },
  },
];

const INTERVALO = 7000;

export default function HeroCarousel() {
  const [i, setI] = useState(0);
  const [pausa, setPausa] = useState(false);
  const toque = useRef<number | null>(null);
  const n = SLIDES.length;
  const ir = useCallback((k: number) => setI(((k % n) + n) % n), [n]);

  useEffect(() => {
    if (pausa || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => ir(i + 1), INTERVALO);
    return () => clearTimeout(t);
  }, [i, pausa, ir]);

  return (
    <section
      aria-roledescription="carrusel"
      aria-label="Novedades de DIARIA"
      className="relative overflow-hidden bg-navy text-white"
      onMouseEnter={() => setPausa(true)}
      onMouseLeave={() => setPausa(false)}
      onFocus={() => setPausa(true)}
      onBlur={() => setPausa(false)}
      onTouchStart={(e) => {
        toque.current = e.touches[0].clientX;
        setPausa(true);
      }}
      onTouchEnd={(e) => {
        const inicio = toque.current;
        toque.current = null;
        if (inicio === null) return;
        const dx = e.changedTouches[0].clientX - inicio;
        if (Math.abs(dx) > 40) ir(dx < 0 ? i + 1 : i - 1);
      }}
    >
      <Image src="/banners/portada.jpg" alt="" fill priority sizes="100vw" className="object-cover object-[50%_35%]" />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-[#10201a]/95 via-[#1F3A2E]/85 to-[#1F3A2E]/45 sm:via-[#1F3A2E]/80 sm:to-[#1F3A2E]/35"
      />
      <div
        className="relative flex transition-transform duration-500 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${i * 100}%)` }}
      >
        {SLIDES.map((s, k) => {
          const Titulo = k === 0 ? "h1" : "h2";
          return (
            <div
              key={k}
              role="group"
              aria-roledescription="banner"
              aria-label={`${k + 1} de ${n}`}
              aria-hidden={k !== i}
              inert={k !== i}
              className="flex w-full shrink-0 px-4 pt-4 pb-9 sm:px-14 sm:pt-8 sm:pb-12"
            >
              <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-2.5 sm:gap-3">
                <span className="inline-block rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-xs font-medium text-mint">
                  {s.label}
                </span>
                <Titulo className="max-w-3xl font-display text-[1.35rem] leading-tight font-semibold sm:text-3xl xl:text-[2.2rem]">{s.title}</Titulo>
                {/* En computadora, texto y botón en una misma fila (botón a la derecha). En celular, el botón queda abajo, alineado en todos los banners */}
                <div className="flex w-full flex-1 flex-col items-start gap-4 xl:flex-row xl:justify-between xl:gap-10">
                  <p className="max-w-4xl text-sm leading-relaxed text-emerald-50/90 sm:text-base">
                    {s.textoCorto ? (
                      <>
                        <span className="sm:hidden">{s.textoCorto}</span>
                        <span className="hidden sm:inline">{s.text}</span>
                      </>
                    ) : (
                      s.text
                    )}
                  </p>
                  <div className="mt-auto flex shrink-0 flex-wrap gap-2 xl:mt-0">
                    <Link
                      href={s.cta.href}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm sm:px-5 sm:py-2.5 font-bold whitespace-nowrap text-navy shadow-sm hover:bg-mint"
                    >
                      {s.cta.label} <span aria-hidden="true">→</span>
                    </Link>
                    {s.cta2 && (
                      <Link
                        href={s.cta2.href}
                        className="inline-flex items-center rounded-full border border-white/60 px-4 py-2 sm:px-5 sm:py-2.5 text-sm font-bold whitespace-nowrap text-white hover:bg-white/10"
                      >
                        {s.cta2.label}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <button
        onClick={() => ir(i - 1)}
        aria-label="Banner anterior"
        className="absolute top-1/2 left-3 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-xl hover:bg-white/30 sm:flex"
      >
        ‹
      </button>
      <button
        onClick={() => ir(i + 1)}
        aria-label="Banner siguiente"
        className="absolute top-1/2 right-3 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-xl hover:bg-white/30 sm:flex"
      >
        ›
      </button>

      <div className="absolute inset-x-0 bottom-3.5 flex justify-center gap-2">
        {SLIDES.map((_, k) => (
          <button
            key={k}
            onClick={() => ir(k)}
            aria-label={`Ir al banner ${k + 1}`}
            aria-current={k === i}
            className={`h-2 rounded-full transition-all ${k === i ? "w-6 bg-white" : "w-2 bg-white/40 hover:bg-white/70"}`}
          />
        ))}
      </div>
    </section>
  );
}
