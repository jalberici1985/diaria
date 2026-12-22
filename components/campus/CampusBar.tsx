import Link from "next/link";
import type { SessionUser } from "@/lib/auth/session";
import { cambiarVista, salir } from "@/app/campus/acciones";
import { vistaEstudiante } from "@/lib/campus/vista";
import AdminMenu from "./AdminMenu";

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
            <Link href={gestion ? "/campus/admin" : "/campus"} className="font-bold text-navy">
              Campus DIARIA
            </Link>
            {gestion ? (
              <AdminMenu />
            ) : (
              <Link href="/campus" className="text-slate-600 hover:text-navy">
                Mis cursos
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
            <span className="text-slate-500">{gestion ? "Administrador" : admin ? "Administrador" : user.name}</span>
            <form action={salir}>
              <button className="font-semibold text-brand underline">Salir</button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
