"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { DEFAULTS } from "@/content/courses";
import { BULK_MIN_ITEMS, BULK_RATE, formatArs, formatUsd } from "@/lib/pricing";
import { EMAIL } from "@/lib/site";

// Asistente de la página con opciones cerradas: no usa IA ni servicios externos (costo cero).
// Las respuestas se escriben acá; precios y descuentos salen de las mismas constantes que usa el sitio.

type Opcion = { label: string; ir?: Tema; href?: string };
type Tema = "inicio" | "cursos" | "precios" | "cursada" | "certificados" | "pagos" | "cuenta" | "mail";
type Mensaje = { de: "bot" | "persona"; tema?: Tema; texto?: string };

const DESCUENTO = Math.round(BULK_RATE * 100);

const MENU: Opcion[] = [
  { label: "Conocer los cursos", ir: "cursos" },
  { label: "Precios y descuentos", ir: "precios" },
  { label: "Cómo es la cursada", ir: "cursada" },
  { label: "Certificados", ir: "certificados" },
  { label: "Pagos y factura", ir: "pagos" },
  { label: "Cuenta y contraseña", ir: "cuenta" },
  { label: "Enviar un mail", ir: "mail" },
];
const VOLVER: Opcion = { label: "↩ Volver al inicio", ir: "inicio" };

function Respuesta({ tema, cursos }: { tema: Tema; cursos: { slug: string; title: string }[] | null }) {
  switch (tema) {
    case "inicio":
      return <>¡Hola! 👋 Soy el asistente de DIARIA. ¿Sobre qué querés saber?</>;
    case "cursos":
      return (
        <>
          Estos son los cursos disponibles. Tocá uno para ver su programa completo:
          {cursos === null ? (
            <span className="mt-1 block text-slate-500">Cargando…</span>
          ) : (
            <ul className="mt-2 space-y-1">
              {cursos.map((c) => (
                <li key={c.slug}>
                  <Link href={`/cursos/${c.slug}`} className="font-semibold text-brand underline hover:text-navy">
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <span className="mt-2 block">Cada uno dura {DEFAULTS.duration} y la cursada es en línea, a tu ritmo.</span>
        </>
      );
    case "precios":
      return (
        <>
          Cada curso cuesta <b>{formatArs(DEFAULTS.priceArs)}</b>. Desde el exterior, <b>{formatUsd(DEFAULTS.priceUsd)}</b>.
          <span className="mt-2 block">
            Llevando {BULK_MIN_ITEMS} cursos o más tenés <b>{DESCUENTO}% de descuento</b>, que se aplica solo en el carrito. Los descuentos
            no se suman: se aplica el mayor.
          </span>
        </>
      );
    case "cursada":
      return (
        <>
          Es <b>asincrónica y autogestionada</b>: empezás cuando quieras y avanzás a tu ritmo, sin horarios fijos.
          <span className="mt-2 block">
            Cada curso tiene 4 módulos con lectura, esquema visual, video o podcast, recursos seleccionados y una práctica con entrega. Al
            final de cada módulo respondés 5 tarjetas de evaluación: con 4 correctas se habilita el siguiente.
          </span>
          <span className="mt-2 block">Las 4 entregas forman tu entregable final, aplicado a tu materia.</span>
        </>
      );
    case "certificados":
      return (
        <>
          Al enviar el entregable final y aprobar la evaluación final (10 preguntas, se aprueba con 7) descargás un{" "}
          <b>certificado digital en PDF</b> con código de verificación y código QR.
          <span className="mt-2 block">
            Cualquier persona puede verificarlo en{" "}
            <Link href="/certificados" className="font-semibold text-brand underline">
              Verificar certificado
            </Link>
            . Es formación continua: no conduce a título oficial.
          </span>
        </>
      );
    case "pagos":
      return (
        <>
          En pesos se paga con <b>Mercado Pago</b>. Desde el exterior, en dólares con <b>tarjeta</b>.
          <span className="mt-2 block">
            <b>Factura:</b> pedila por mail dentro de las 24 horas de realizado el pago, con nombre o razón social, CUIT o documento y
            condición frente al IVA.
          </span>
          <span className="mt-2 block">
            Podés arrepentirte de la compra dentro de los 10 días corridos desde el{" "}
            <Link href="/arrepentimiento" className="font-semibold text-brand underline">
              Botón de arrepentimiento
            </Link>
            .
          </span>
        </>
      );
    case "cuenta":
      return (
        <>
          <b>Primer ingreso:</b> después de la compra recibís un correo de bienvenida con un enlace para crear tu contraseña. El enlace
          sirve una sola vez y vence a los 14 días.
          <span className="mt-2 block">
            <b>Ingresar:</b> desde el botón <b>Campus</b>, arriba a la derecha, con tu correo y tu contraseña.
          </span>
          <span className="mt-2 block">
            <b>¿Olvidaste la contraseña o venció el enlace?</b> Pedí uno nuevo en{" "}
            <Link href="/campus/recuperar" className="font-semibold text-brand underline">
              Recuperar contraseña
            </Link>{" "}
            y te lo enviamos por correo.
          </span>
        </>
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
  const enFicha = /^\/cursos\/[^/]+$/.test(path);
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
            {/* Opciones en lista con letras (A, B, C…), sin recuadros */}
            <ul className="space-y-0.5 pt-1">
              {opciones
                .filter((o) => o !== VOLVER)
                .map((o, k) => {
                  const contenido = (
                    <>
                      <span className="w-4 shrink-0 font-bold text-brand">{String.fromCharCode(65 + k)}.</span>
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
