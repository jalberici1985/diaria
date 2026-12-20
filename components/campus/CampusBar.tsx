import Link from "next/link";
import type { SessionUser } from "@/lib/auth/session";
import { cambiarVista, salir } from "@/app/campus/acciones";
import { vistaEstudiante } from "@/lib/campus/vista";

export default async function CampusBar({ user }: { user: SessionUser }) {
  const admin = user.role === "admin";
  const vista = admin && (await vistaEstudiante());
  const gestion = admin && !vista;
  return (
    <>
      {vista && (
        <div className="bg-amber-100 text-amber-900">
          <form
            action={cambiarVista.bind(null, "administrador")}
            className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-2 gap-y-1 px-4 py-2 text-sm"
          >
            <span>
              👁️ Estás en <strong>vista estudiante</strong>: ves el curso como lo ve un estudiante.
            </span>
            <span aria-hidden>·</span>
            <button className="font-semibold underline">Volver a vista administrador</button>
          </form>
        </div>
      )}
      <div className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-sm">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href="/campus" className="font-bold text-navy">
              Campus DIARIA
            </Link>
            <Link href="/campus" className="text-slate-600 hover:text-navy">
              Mis cursos
            </Link>
            {gestion && (
              <Link href="/campus/admin" className="text-slate-600 hover:text-navy">
                Estudiantes
              </Link>
            )}
            {gestion && (
              <Link href="/campus/admin/grupo" className="text-slate-600 hover:text-navy">
                Alta en grupo
              </Link>
            )}
            {gestion && (
              <Link href="/campus/admin/prueba" className="text-slate-600 hover:text-navy">
                Usuarios de prueba
              </Link>
            )}
            {gestion && (
              <Link href="/campus/admin/ventas" className="text-slate-600 hover:text-navy">
                Ventas
              </Link>
            )}
            {gestion && (
              <Link href="/campus/admin/cursos" className="text-slate-600 hover:text-navy">
                Cursos y precios
              </Link>
            )}
            {gestion && (
              <Link href="/campus/admin/entregas" className="text-slate-600 hover:text-navy">
                Entregas
              </Link>
            )}
            {gestion && (
              <Link href="/campus/admin/certificados" className="text-slate-600 hover:text-navy">
                Certificados
              </Link>
            )}
            {gestion && (
              <Link href="/campus/admin/solicitudes" className="text-slate-600 hover:text-navy">
                Solicitudes
              </Link>
            )}
            {gestion && (
              <Link href="/campus/admin/encuestas" className="text-slate-600 hover:text-navy">
                Encuestas
              </Link>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {gestion && (
              <form action={cambiarVista.bind(null, "estudiante")}>
                <button className="rounded-full border border-brand px-3 py-1 text-xs font-semibold text-brand hover:bg-mint">
                  👁️ Ver como estudiante
                </button>
              </form>
            )}
            <span className="text-slate-500">{gestion ? "Administrador · ve todos los cursos" : admin ? "Administrador" : user.name}</span>
            <form action={salir}>
              <button className="font-semibold text-brand underline">Salir</button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
