import Link from "next/link";
import type { SessionUser } from "@/lib/auth/session";
import { salir } from "@/app/campus/acciones";

export default function CampusBar({ user }: { user: SessionUser }) {
  return (
    <div className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-sm">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <Link href="/campus" className="font-bold text-navy">Campus DIARIA</Link>
          <Link href="/campus" className="text-slate-600 hover:text-navy">Mis cursos</Link>
          {user.role === "admin" && <Link href="/campus/admin" className="text-slate-600 hover:text-navy">Estudiantes</Link>}
          {user.role === "admin" && <Link href="/campus/admin/entregas" className="text-slate-600 hover:text-navy">Entregas</Link>}
          {user.role === "admin" && <Link href="/campus/admin/certificados" className="text-slate-600 hover:text-navy">Certificados</Link>}
          {user.role === "admin" && <Link href="/campus/admin/solicitudes" className="text-slate-600 hover:text-navy">Solicitudes</Link>}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-slate-500">{user.role === "admin" ? "Administrador · ve todos los cursos" : user.name}</span>
          <form action={salir}><button className="font-semibold text-brand underline">Salir</button></form>
        </div>
      </div>
    </div>
  );
}
