import type { Metadata } from "next";
import Link from "next/link";
import { EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Política de privacidad" };

const SECCIONES: { t: string; p: React.ReactNode }[] = [
  {
    t: "1. Responsable",
    p: `El responsable de los datos personales que se recogen en este sitio es DIARIA – Capacitación docente. Consultas sobre privacidad: ${EMAIL}.`,
  },
  {
    t: "2. Qué datos recogemos",
    p: "Nombre, apellido, correo electrónico y cursos adquiridos al inscribirse. El avance, las respuestas, las entregas y la evaluación final durante la cursada. Nombre, curso, fecha, calificación y código al emitir un certificado. Los datos de pago los procesa el proveedor de pagos: DIARIA no guarda números de tarjeta.",
  },
  {
    t: "3. Para qué los usamos",
    p: "Para gestionar la inscripción y la cursada, emitir y verificar certificados, atender consultas y cumplir obligaciones legales. Sin los datos de inscripción no es posible acceder al campus. No vendemos ni cedemos los datos ni los usamos para publicidad de terceros.",
  },
  {
    t: "4. Verificación pública de certificados",
    p: "Con el código de un certificado, cualquier persona puede verificarlo en este sitio y ver el nombre, el curso, la carga horaria, la fecha y la calificación. Por eso estos datos se conservan mientras sea necesario para la verificación.",
  },
  {
    t: "5. Dónde se guardan",
    p: "Los datos se alojan en proveedores con medidas de seguridad: Vercel (sitio, San Pablo y Estados Unidos), Supabase (base de datos, San Pablo) y Google Workspace (correo). Las contraseñas se guardan cifradas y nadie puede verlas.",
  },
  {
    t: "6. Cookies",
    p: "Usamos una única cookie técnica para mantener la sesión en el campus y el almacenamiento del navegador para recordar el carrito. No usamos cookies de publicidad ni de seguimiento.",
  },
  {
    t: "7. Derechos sobre los datos",
    p: `El acceso, la rectificación, la actualización o la supresión de los datos se piden a ${EMAIL}. El acceso es gratuito a intervalos no inferiores a seis meses, salvo interés legítimo acreditado (Ley N° 25.326, art. 14). La supresión no procede si los datos deben conservarse por ley o para verificar un certificado emitido. LA AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de Control de la Ley N° 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.`,
  },
  {
    t: "8. Cambios en esta política",
    p: (
      <>
        La versión vigente es siempre la publicada en esta página. Ver también los{" "}
        <Link href="/terminos" className="font-semibold text-brand underline">Términos y Condiciones</Link>.
      </>
    ),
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
            <p className="text-sm leading-relaxed text-slate-700">{s.p}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
