import type { Metadata } from "next";
import { EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Términos y Condiciones" };

const SECCIONES: { t: string; p: string }[] = [
  {
    t: "1. Objeto",
    p: "DIARIA ofrece cursos de formación docente continua y actualización profesional en modalidad virtual, asincrónica y autogestionada, a través de su campus en este sitio. Los cursos no conducen a título de grado ni de posgrado oficial en los términos de la Ley de Educación Nacional N° 26.206 y la Ley de Educación Superior N° 24.521.",
  },
  {
    t: "2. Inscripción y acceso",
    p: "La inscripción se completa con el pago del curso. Después del pago se envía un correo de bienvenida con un enlace personal para crear la contraseña del campus. El acceso al campus dura 6 meses desde la inscripción: en ese plazo se puede cursar, repasar el material y descargar el certificado. Los certificados emitidos se pueden verificar en cualquier momento. El acceso es personal e intransferible. Cada estudiante es responsable de resguardar su contraseña y de no compartir su cuenta.",
  },
  {
    t: "3. Precios, pagos y facturación",
    p: `Los precios se informan en pesos argentinos y, para pagos desde el exterior, en dólares estadounidenses. El total se calcula al finalizar la compra. Los descuentos no se acumulan: se aplica el mayor. Los pagos desde Argentina se realizan en pesos con Mercado Pago y los pagos desde el exterior, en dólares con PayPal. Por cada compra pagada con Mercado Pago se emite una factura C a nombre del titular de la cuenta con la que se realizó el pago, que se envía por correo. Para facturar a nombre de una empresa o institución, escribí a ${EMAIL} indicando razón social, CUIT y condición frente al IVA.`,
  },
  {
    t: "4. Derecho de arrepentimiento",
    p: `Conforme a la Ley de Defensa del Consumidor N° 24.240, la compra puede revocarse dentro de los 10 días corridos desde la contratación, sin costo ni necesidad de justificar el motivo. Se solicita con el "Botón de arrepentimiento" que figura al pie de todas las páginas del sitio (no requiere cuenta) o escribiendo a ${EMAIL}. Al enviar la solicitud se recibe un código de identificación. El importe se devuelve por el mismo medio de pago.`,
  },
  {
    t: "5. Cursada, entregas y certificado",
    p: "Cada curso tiene cuatro módulos que se habilitan de manera progresiva al aprobar la evaluación de cada módulo. Las entregas de cada módulo se integran en un entregable final. El certificado digital se emite al enviar el entregable final y aprobar la evaluación final. Incluye un código de verificación que cualquier persona puede consultar en este sitio.",
  },
  {
    t: "6. Propiedad intelectual",
    p: "Los materiales del curso (textos, esquemas, videos, podcasts y guías) son de DIARIA o de sus autores. Se ofrecen para uso personal y para la propia práctica docente. No se permite su reproducción, venta ni distribución sin autorización. Las entregas que realiza cada estudiante son de su autoría.",
  },
  {
    t: "7. Datos personales",
    p: "Los datos se usan solo para gestionar la inscripción, la cursada y la emisión de certificados, conforme a la Ley de Protección de los Datos Personales N° 25.326. El acceso, la rectificación o la supresión de los datos se piden por correo. El detalle está en la Política de privacidad, disponible al pie de todas las páginas.",
  },
  {
    t: "8. Contacto",
    p: `Consultas: ${EMAIL}.`,
  },
];

export default function Terminos() {
  return (
    <section className="px-4 py-8">
      <div className="mx-auto max-w-3xl space-y-5 rounded-2xl border border-line bg-white p-6">
        <span className="block text-xs font-semibold text-brand">Información legal</span>
        <h1 className="text-2xl font-bold text-navy sm:text-3xl">Términos y Condiciones</h1>
        {SECCIONES.map((s) => (
          <div key={s.t} className="space-y-2">
            <h2 className="font-semibold text-navy">{s.t}</h2>
            <p className="text-sm leading-relaxed text-slate-700">{s.p}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
