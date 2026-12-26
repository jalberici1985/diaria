import Link from "next/link";
import { EMAIL } from "@/lib/site";

const PREGUNTAS: { q: string; a: React.ReactNode }[] = [
  {
    q: "¿Qué son los cursos de DIARIA?",
    a: "Cursos cortos de formación docente continua sobre herramientas digitales, evaluación e inteligencia artificial. Cada uno se centra en una herramienta y termina con un material propio aplicado a tu materia.",
  },
  {
    q: "¿Cómo me inscribo?",
    a: "Elegís uno o más cursos, los agregás al carrito y completás el pago. Después recibís un correo de bienvenida con un enlace para crear tu contraseña e ingresar al campus.",
  },
  {
    q: "¿Cómo puedo pagar?",
    a: (
      <>
        <strong>Desde Argentina</strong>, en pesos con Mercado Pago: tarjeta de crédito o débito, dinero en cuenta y los demás medios que
        ofrece Mercado Pago. Recibís por correo la factura C, a nombre del titular de la cuenta de Mercado Pago con la que pagás. Si la
        necesitás a nombre de una empresa o institución, escribinos a {EMAIL}. <strong>Desde el exterior</strong>, en dólares con PayPal,
        con tu cuenta o con tarjeta. En los dos casos pagás desde el carrito y la inscripción es automática cuando se confirma el pago.
      </>
    ),
  },
  {
    q: "¿Qué contenidos tiene cada curso?",
    a: "Cuatro módulos. Cada uno incluye lectura, esquema visual, video o podcast con mapa ilustrado, una práctica con entrega, autoevaluación, evaluación del módulo, recursos para profundizar y bibliografía actualizada.",
  },
  {
    q: "¿Hay horarios fijos?",
    a: "No. La cursada es asincrónica y autogestionada: empezás cuando quieras y avanzás a tu ritmo. Cada módulo se habilita al aprobar la evaluación del anterior.",
  },
  {
    q: "¿Cuánto tiempo tengo para hacer el curso?",
    a: "Tenés 6 meses de acceso al campus desde tu inscripción. Alcanza de sobra para completarlo a tu ritmo y volver a repasar el material las veces que quieras.",
  },
  {
    q: "¿Los contenidos están actualizados?",
    a: "Sí. Las herramientas digitales y de inteligencia artificial cambian rápido, por eso los cursos se revisan y actualizan de forma periódica: lecturas, consignas, videos y bibliografía. Mientras tengas acceso, ves siempre la versión vigente.",
  },
  {
    q: "¿Puedo hacer el curso desde el celular?",
    a: "Sí. Los cursos están diseñados para hacerse completos tanto desde el celular como desde la computadora: lecturas, videos, podcasts, actividades interactivas, entregas y evaluaciones. Podés empezar en un dispositivo y seguir en otro, porque tu avance queda guardado.",
  },
  {
    q: "¿Cómo obtengo el certificado?",
    a: "Al enviar el entregable final y aprobar la evaluación final descargás un certificado digital en PDF, con código de verificación y código QR. Es formación continua: no conduce a título oficial (Leyes N° 26.206 y 24.521).",
  },
  {
    q: "¿Qué es la Biblioteca?",
    a: (
      <>
        Son guías breves en PDF para aplicar un tema puntual en tus clases. Cada una incluye un kit de 10 recursos editables en Word y Excel (plantillas,
        rúbricas y planillas listas para usar). Las comprás desde el sitio y las descargás cuando quieras desde el campus. Si la llevás junto con su curso,
        la guía tiene precio de combo.{" "}
        <Link href="/biblioteca" className="font-semibold text-brand underline">
          Ver la Biblioteca
        </Link>
        .
      </>
    ),
  },
  {
    q: "¿Ofrecen cursos para instituciones o equipos docentes?",
    a: (
      <>
        Sí. Podemos inscribir a todo un equipo, adaptar un curso a la realidad de tu institución o diseñar juntos un curso propio.{" "}
        <Link href="/instituciones" className="font-semibold text-brand underline">
          Conocé las propuestas para instituciones
        </Link>
        .
      </>
    ),
  },
  {
    q: "¿Cuáles son los términos y condiciones?",
    a: (
      <>
        El acceso es personal e intransferible y el material es para uso propio. Podés arrepentirte de la compra dentro de los 10 días
        corridos (Ley 24.240).{" "}
        <Link href="/terminos" className="font-semibold text-brand underline">
          Leer los términos completos
        </Link>
        .
      </>
    ),
  },
];

export default function Faq() {
  return (
    <div className="space-y-2">
      {PREGUNTAS.map((p) => (
        <details key={p.q} className="group rounded-xl border border-line bg-white p-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-navy">
            {p.q}
            <span className="text-brand transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">{p.a}</p>
        </details>
      ))}
    </div>
  );
}
