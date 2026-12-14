type Props = {
  /** "light" sobre fondo claro, "dark" sobre fondo verde o imagen */
  variant?: "light" | "dark";
  /** Muestra el slogan debajo del nombre */
  slogan?: boolean;
  className?: string;
  sloganClassName?: string;
};

/** Isotipo: cuatro bloques, uno de ellos es un calendario (lo diario). */
export function Isotipo({ variant = "light", className = "" }: { variant?: "light" | "dark"; className?: string }) {
  const dark = variant === "dark";
  const a = dark ? "#E6EFEA" : "#1F3A2E";
  const b = dark ? "#8DB09C" : "#3B5948";
  const cal = dark ? "#8DB09C" : "#4F7A63";
  const paper = dark ? "#1F3A2E" : "#FFFFFF";
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="0" y="4" width="21" height="20" rx="3.5" fill={a} />
      <rect x="0" y="27" width="21" height="21" rx="3.5" fill={b} />
      <rect x="25" y="27" width="21" height="21" rx="3.5" fill={a} />
      {/* calendario */}
      <rect x="26" y="5.5" width="20" height="18.5" rx="3" fill={paper} stroke={cal} strokeWidth="2" />
      <path d="M26 8.5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3V11H26z" fill={cal} />
      <rect x="30" y="1.5" width="2.4" height="6" rx="1.2" fill={cal} />
      <rect x="39.6" y="1.5" width="2.4" height="6" rx="1.2" fill={cal} />
      <circle cx="40" cy="17.5" r="2.6" fill={b} />
    </svg>
  );
}

export default function Logo({ variant = "light", slogan = true, className = "", sloganClassName = "" }: Props) {
  const dark = variant === "dark";
  return (
    <span className={`inline-flex items-center gap-2 sm:gap-3 ${className}`}>
      <Isotipo variant={variant} className="h-10 w-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className={`text-[1.55rem] font-extrabold tracking-[0.04em] ${dark ? "text-white" : "text-navy"}`}>
          DIAR
          <span className={`relative ${dark ? "text-sage" : "text-[#4F7A63]"}`}>
            IA
            <span className={`absolute -bottom-[2px] left-0 right-[0.04em] h-[2px] ${dark ? "bg-sage" : "bg-[#4F7A63]"}`} />
          </span>
        </span>
        {slogan && (
          <span className={`${sloganClassName} mt-[10px] whitespace-nowrap text-[0.58rem] font-semibold uppercase tracking-[0.06em] sm:tracking-[0.14em] ${dark ? "text-mint/90" : "text-brand"}`}>
            Capacitación docente
          </span>
        )}
      </span>
    </span>
  );
}
