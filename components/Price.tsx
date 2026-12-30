import { finRebaja, formatArs, formatUsd } from "@/lib/pricing";

/** Precio en pesos con el precio en dólares debajo. Con rebaja vigente, el precio de lista va tachado al lado. */
export default function Price({
  ars,
  usd,
  listArs,
  listUsd,
  size = "md",
}: {
  ars: number;
  usd: number;
  listArs?: number | null;
  listUsd?: number | null;
  size?: "sm" | "md" | "lg";
}) {
  const main = size === "lg" ? "text-xl" : size === "sm" ? "text-sm" : "text-lg";
  return (
    <span className="flex flex-col leading-tight">
      {listArs ? (
        <span className="mb-0.5 text-[0.7rem] font-bold tracking-wide text-brand uppercase">Precio promocional hasta el {finRebaja()}</span>
      ) : null}
      <span className="flex flex-wrap items-baseline gap-x-2">
        <span className={`${main} font-extrabold text-navy`}>{formatArs(ars)}</span>
        {listArs ? <s className="text-xs font-semibold text-slate-400">{formatArs(listArs)}</s> : null}
      </span>
      <span className="mt-0.5 text-xs text-slate-500">
        {formatUsd(usd)} {listUsd ? <s className="text-slate-400">{formatUsd(listUsd)}</s> : null}{" "}
        <span className="text-slate-500">· pago desde el exterior</span>
      </span>
    </span>
  );
}
