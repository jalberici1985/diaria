export default function ProgressBar({ value, label = true, name = "Avance" }: { value: number; label?: boolean; name?: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-line" role="progressbar" aria-label={name} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${value}%` }} />
      </div>
      {label && <span className="w-10 text-right text-sm font-bold text-navy">{value}%</span>}
    </div>
  );
}
