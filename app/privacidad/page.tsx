import type { Metadata } from "next";
import Link from "next/link";
import { EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Política de privacidad" };

const SECCIONES: { t: string; p: React.ReactNode[] }[] = [
  {
    t: "1. Responsable",
    p: [
      `El responsable de los datos personales que se recogen en este sitio es DIARIA – Capacitación docente. Contacto para cualquier consulta sobre privacidad: ${EMAIL}.`,
    ],
  },
  {
    t: "2. Qué datos recogemos",
    p: [
      "En la inscripción: nombre, apellido, correo electrónico y cursos adquiridos. Los datos de pago los procesa el proveedor de pagos; DIARIA no guarda números de tarjeta.",
      "Durante la cursada: avance en los módulos, respuestas a las tarjetas de evaluación, entregas y resultado de la evaluación final.",
      "Al emitir un certificado: nombre tal como figura en el certificado, curso, fecha de emisión, calificación final y código de verificación.",
      "Al usar el botón de arrepentimiento o pedir una contraseña nueva: los datos que se completan en ese formulario.",
    ],
  },
  {
    t: "3. Para qué los usamos",
    p: [
      "Para gestionar la inscripción y el acceso al campus, registrar el avance, corregir entregas, emitir y verificar certificados, atender consultas y solicitudes, y cumplir obligaciones legales y contables. No vendemos ni cedemos los datos con fines comerciales y no los usamos para publicidad de terceros.",
      "Completar los datos de inscripción es necesario para cursar y obtener el certificado: sin ellos no podemos darte acceso al campus.",
    ],
  },
  {
    t: "4. Verificación pública de certificados",
    p: [
      "Cualquier persona que tenga el código de un certificado puede verificarlo en este sitio. La verificación muestra el nombre, el curso, la carga horaria, la fecha de emisión y la calificación final. Por eso los datos de los certificados se conservan mientras sea necesario para su verificación.",
    ],
  },
  {
    t: "5. Dónde se guardan y quién nos presta servicios",
    p: [
      "Usamos proveedores que tratan los datos por cuenta de DIARIA y con medidas de seguridad: alojamiento del sitio (Vercel, con servidores en San Pablo, Brasil, y en Estados Unidos), base de datos (Supabase, en San Pablo, Brasil) y correo electrónico (Google Workspace). Cuando se habilite el pago en línea, el proveedor de pagos tratará los datos de la operación según su propia política.",
      "Las contraseñas se guardan cifradas: nadie, ni siquiera el equipo de DIARIA, puede verlas.",
    ],
  },
  {
    t: "6. Cookies y almacenamiento en el navegador",
    p: [
      "Usamos una única cookie técnica para mantener la sesión en el campus, y el almacenamiento del navegador para recordar el carrito. No usamos cookies de publicidad ni de seguimiento de terceros.",
    ],
  },
  {
    t: "7. Tus derechos",
    p: [
      `El acceso a los datos personales, su rectificación, actualización o supresión se pueden pedir escribiendo a ${EMAIL}. El acceso es gratuito a intervalos no inferiores a seis meses, salvo que se acredite un interés legítimo (Ley N° 25.326, art. 14). Respondemos los pedidos de acceso dentro de los 10 días corridos y los de rectificación o supresión dentro de los 5 días hábiles.`,
      "La supresión no procede cuando los datos deban conservarse por una obligación legal o para la verificación de un certificado ya emitido.",
      "LA AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de Control de la Ley N° 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.",
    ],
  },
  {
    t: "8. Cambios en esta política",
    p: [
      <>
        Si modificamos esta política, publicaremos la versión actualizada en esta página. Ver también los{" "}
        <Link href="/terminos" className="font-semibold text-brand underline">Términos y Condiciones</Link>.
      </>,
    ],
  },
];

export default function Privacidad() {
  return (
    <section className="px-4 py-8">
      <div className="mx-auto max-w-3xl space-y-5 rounded-2xl border border-line bg-white p-6">
        <span className="block text-xs font-semibold text-brand">Información legal</span>
        <h1 className="text-2xl font-bold text-navy sm:text-3xl">Política de privacidad</h1>
        <p className="text-sm leading-relaxed text-slate-700">
          En DIARIA cuidamos los datos personales de estudiantes y visitantes conforme a la Ley de Protección de los Datos Personales N° 25.326.
        </p>
        {SECCIONES.map((s) => (
          <div key={s.t} className="space-y-2">
            <h2 className="font-semibold text-navy">{s.t}</h2>
            {s.p.map((x, i) => (
              <p key={i} className="text-sm leading-relaxed text-slate-700">{x}</p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
