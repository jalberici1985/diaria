"use client";

import Link from "next/link";
import { COMBO_GUIA_ARS, GRACIAS_RATE } from "@/lib/pricing";
import { precioGuia } from "@/lib/guias";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { DEFAULTS } from "@/content/courses";
import { BULK_MIN_ITEMS, BULK_RATE, finRebaja, formatArs, formatUsd, precioVigente } from "@/lib/pricing";
import { EMAIL } from "@/lib/site";

// Asistente de la página con opciones cerradas: no usa IA ni servicios externos (costo cero).
// Las respuestas se escriben acá; precios y descuentos salen de las mismas constantes que usa el sitio.

type Opcion = { label: string; ir?: Tema; href?: string };
type Tema = "inicio" | "cursos" | "precios" | "cursada" | "certificados" | "pagos" | "cuenta" | "mail";
type Mensaje = { de: "bot" | "persona"; tema?: Tema; texto?: string };

const DESCUENTO = Math.round(BULK_RATE * 100);
/** Precio de un curso hoy (con la rebaja, si rige). */
const pc = precioVigente(DEFAULTS.priceArs, DEFAULTS.priceUsd);

const MENU: Opcion[] = [
  { label: "Conocer los cursos", ir: "cursos" },
  { label: "Precios y descuentos", ir: "precios" },
  { label: "Cómo es la cursada", ir: "cursada" },
  { label: "Certificados", ir: "certificados" },
  { label: "Pagos y factura", ir: "pagos" },
  { label: "Cuenta y contraseña", ir: "cuenta" },
  { label: "Para instituciones", href: "/instituciones" },
  { label: "Enviar un mail", ir: "mail" },
];
const VOLVER: Opcion = { label: "↩ Volver al inicio", ir: "inicio" };

// Lista con viñetas para estructurar las respuestas.
function Lista({ children }: { children: React.ReactNode }) {
  return <ul className="mt-1.5 list-disc space-y-1 pl-4 marker:text-brand">{children}</ul>;
}

function Respuesta({ tema, cursos }: { tema: Tema; cursos: { slug: string; title: string }[] | null }) {
  switch (tema) {
    case "inicio":
      return <>¡Hola! 👋 Te ayudo a encontrar tu próximo curso en DIARIA. ¿Qué querés saber?</>;
    case "cursos":
      return (
        <>
          Cursos disponibles:
          {cursos === null ? (
            <span className="mt-1 block text-slate-500">Cargando…</span>
          ) : (
            <Lista>
              {cursos.map((c) => (
                <li key={c.slug}>
                  <Link href={`/cursos/${c.slug}`} className="font-semibold text-brand underline hover:text-navy">
                    {c.title}
                  </Link>
                </li>
              ))}
            </Lista>
          )}
          <span className="mt-2 block text-slate-500">Cada curso: {DEFAULTS.duration}, en línea y a tu ritmo.</span>
        </>
      );
    case "precios":
      return (
        <>
          Cada curso cuesta <b>{formatArs(pc.priceArs)}</b> ({formatUsd(pc.priceUsd)} desde el exterior)
          {pc.listArs ? <>, precio promocional hasta el {finRebaja()} (antes {formatArs(pc.listArs)})</> : null}. Llevando{" "}
          {BULK_MIN_ITEMS} cursos o más tenés <b>{DESCUENTO}% de descuento</b> automático en el carrito. Cada curso tiene además su{" "}
          <b>combo con la guía relacionada</b> (la guía sale {formatArs(COMBO_GUIA_ARS)} en lugar de {formatArs(precioGuia().priceArs)}) y, con cada compra, te
          llega por correo un código de {Math.round(GRACIAS_RATE * 100)}% para tu próximo curso.
        </>
      );
    case "cursada":
      return (
        <Lista>
          <li>
            <b>A tu ritmo:</b> asincrónica, sin horarios fijos. Empezás cuando quieras y tenés 6 meses de acceso.
          </li>
          <li>
            <b>Desde donde quieras:</b> pensados para cursar desde el celular o la computadora.
          </li>
          <li>
            <b>4 módulos</b> con lectura, esquema visual, video o podcast, recursos y una práctica. Contenidos vigentes, revisados y actualizados.
          </li>
          <li>
            <b>Avance:</b> al final de cada módulo, una evaluación de 5 preguntas habilita el siguiente.
          </li>
          <li>
            <b>Resultado:</b> un entregable propio, aplicado a tu materia.
          </li>
        </Lista>
      );
    case "certificados":
      return (
        <>
          Al completar el curso descargás un <b>certificado digital en PDF</b> con código de verificación y código QR. Se puede verificar en
          línea desde{" "}
          <Link href="/certificados" className="font-semibold text-brand underline">
            Verificar certificado
          </Link>
          .
        </>
      );
    case "pagos":
      return (
        <>
          Desde Argentina pagás en pesos desde el carrito con <b>Mercado Pago</b> (tarjeta, dinero en cuenta u otros medios). Con el pago confirmado, la
          inscripción es automática y creás tu contraseña del campus. Recibís por correo la factura C, a nombre del titular de la cuenta de
          Mercado Pago (si la necesitás a nombre de una empresa o institución, escribinos). Desde el exterior pagás en dólares con{" "}
          <b>PayPal</b>, con tu cuenta o con tarjeta, también desde el carrito.
        </>
      );
    case "cuenta":
      return (
        <Lista>
          <li>
            <b>Primer ingreso:</b> al comprar recibís un correo con un enlace para crear tu contraseña.
          </li>
          <li>
            <b>Ingresar:</b> desde el botón <b>Campus</b>, arriba a la derecha.
          </li>
          <li>
            <b>¿Olvidaste la contraseña?</b> Pedí un enlace nuevo en{" "}
            <Link href="/campus/recuperar" className="font-semibold text-brand underline">
              Recuperar contraseña
            </Link>
            .
          </li>
        </Lista>
      );
    case "mail":
      return (
        <>
          Escribinos a{" "}
          <a href={`mailto:${EMAIL}`} className="font-semibold break-all text-brand underline">
            {EMAIL}
          </a>{" "}
          y te respondemos a la brevedad.
        </>
      );
  }
}

const SIGUIENTES: Record<Tema, Opcion[]> = {
  inicio: MENU,
  cursos: [{ label: "Precios y descuentos", ir: "precios" }, { label: "Ver todos los cursos", href: "/cursos" }, VOLVER],
  precios: [{ label: "Pagos y factura", ir: "pagos" }, { label: "Ir al carrito", href: "/carrito" }, VOLVER],
  cursada: [{ label: "Certificados", ir: "certificados" }, { label: "Conocer los cursos", ir: "cursos" }, VOLVER],
  certificados: [{ label: "Cómo es la cursada", ir: "cursada" }, { label: "Verificar un certificado", href: "/certificados" }, VOLVER],
  pagos: [{ label: "Precios y descuentos", ir: "precios" }, { label: "Enviar un mail", ir: "mail" }, VOLVER],
  cuenta: [{ label: "Ir al campus", href: "/campus" }, { label: "Enviar un mail", ir: "mail" }, VOLVER],
  mail: [{ label: "Preguntas frecuentes", href: "/preguntas-frecuentes" }, VOLVER],
};

export default function Asistente() {
  const path = usePathname();
  const [abierto, setAbierto] = useState(false);
  const [mensajes, setMensajes] = useState<Mensaje[]>([{ de: "bot", tema: "inicio" }]);
  const [cursos, setCursos] = useState<{ slug: string; title: string }[] | null>(null);
  const fin = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fin.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [mensajes, abierto]);

  useEffect(() => {
    if (!abierto || cursos) return;
    fetch("/api/catalogo")
      .then((r) => r.json())
      .then((d) => setCursos(Array.isArray(d) ? d : []))
      .catch(() => setCursos([]));
  }, [abierto, cursos]);

  // El campus tiene su propio entorno: el asistente queda solo en el sitio público.
  if (path.startsWith("/campus")) return null;
  // En la ficha del curso, en celulares, hay una barra de compra abajo: el botón sube.
  const enFicha = /^\/(cursos|biblioteca)\/[^/]+$/.test(path);
  const ultimo = mensajes[mensajes.length - 1];
  const opciones = ultimo.tema ? SIGUIENTES[ultimo.tema] : MENU;

  const elegir = (o: Opcion) => {
    if (o.href) {
      setAbierto(false);
      return;
    }
    if (o.ir === "inicio") {
      setMensajes([{ de: "bot", tema: "inicio" }]);
      return;
    }
    setMensajes((m) => [...m, { de: "persona", texto: o.label }, { de: "bot", tema: o.ir }]);
  };

  return (
    <>
      {abierto && (
        <div
          role="dialog"
          aria-label="Asistente de DIARIA"
          className={`fixed right-3 left-3 z-50 flex max-h-[70vh] flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-2xl sm:left-auto sm:w-[22rem] ${
            enFicha ? "bottom-40 lg:bottom-24" : "bottom-24"
          }`}
        >
          <div className="flex items-center justify-between bg-gradient-to-br from-navy to-brand px-4 py-3 text-white">
            <div>
              <p className="text-[0.85rem] font-bold">Asistente DIARIA</p>
              <p className="text-[0.7rem] text-emerald-50/80">Respuestas rápidas sobre cursos, cursada y pagos</p>
            </div>
            <button
              onClick={() => setAbierto(false)}
              aria-label="Cerrar asistente"
              className="rounded-full p-1.5 text-lg leading-none hover:bg-white/15"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-surf p-3 text-[0.8rem]" aria-live="polite">
            {mensajes.map((m, k) =>
              m.de === "persona" ? (
                <p key={k} className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-brand px-3 py-1.5 text-white">
                  {m.texto}
                </p>
              ) : (
                <div
                  key={k}
                  className="max-w-[92%] rounded-2xl rounded-bl-sm border border-line bg-white px-3 py-2 leading-relaxed text-slate-700"
                >
                  <Respuesta tema={m.tema!} cursos={cursos} />
                </div>
              ),
            )}
            {/* Opciones en lista con viñetas, sin recuadros */}
            <ul className="space-y-0.5 pt-1">
              {opciones
                .filter((o) => o !== VOLVER)
                .map((o) => {
                  const contenido = (
                    <>
                      <span aria-hidden="true" className="shrink-0 font-bold text-brand">
                        •
                      </span>
                      <span className="group-hover:underline">
                        {o.label}
                        {o.href && " →"}
                      </span>
                    </>
                  );
                  const clase =
                    "group flex w-full items-baseline gap-1.5 rounded-lg px-2 py-1.5 text-left text-[0.8rem] font-semibold text-navy hover:bg-mint";
                  return (
                    <li key={o.label}>
                      {o.href ? (
                        <Link href={o.href} onClick={() => elegir(o)} className={clase}>
                          {contenido}
                        </Link>
                      ) : (
                        <button onClick={() => elegir(o)} className={clase}>
                          {contenido}
                        </button>
                      )}
                    </li>
                  );
                })}
            </ul>
            {opciones.includes(VOLVER) && (
              <button
                onClick={() => elegir(VOLVER)}
                className="px-2 text-[0.75rem] font-semibold text-slate-500 hover:text-navy hover:underline"
              >
                {VOLVER.label}
              </button>
            )}
            <div ref={fin} />
          </div>
        </div>
      )}

      <button
        onClick={() => setAbierto((a) => !a)}
        aria-label={abierto ? "Cerrar asistente" : "Abrir asistente de ayuda"}
        aria-expanded={abierto}
        className={`fixed right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-lg ring-4 ring-white/70 transition hover:scale-105 hover:bg-navy ${
          enFicha ? "bottom-24 lg:bottom-6" : "bottom-5 sm:bottom-6"
        }`}
      >
        {abierto ? (
          <span className="text-xl leading-none">✕</span>
        ) : (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.9">
            <path d="M4 5h16v11H9l-5 4z" strokeLinejoin="round" />
            <path d="M8 9.5h8M8 12.5h5" strokeLinecap="round" />
          </svg>
        )}
      </button>
    </>
  );
}
