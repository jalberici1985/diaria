import { formatArs, formatUsd } from "@/lib/pricing";

/** Precio en pesos con el precio en dólares debajo. */
export default function Price({
  ars,
  usd,
  size = "md",
}: {
  ars: number;
  usd: number;
  size?: "sm" | "md" | "lg";
}) {
  const main = size === "lg" ? "text-xl" : size === "sm" ? "text-sm" : "text-lg";
  return (
    <span className="flex flex-col leading-tight">
      <span className={`${main} font-extrabold text-navy`}>{formatArs(ars)}</span>
      <span className="mt-0.5 text-xs text-slate-500">
        {formatUsd(usd)} <span className="text-slate-500">· pago desde el exterior</span>
      </span>
    </span>
  );
}
