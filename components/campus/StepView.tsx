import type { Step } from "@/content/campus/types";
import Markdown from "./Markdown";
import Diagram from "./Diagram";
import Flashcards from "./Flashcards";
import CopyPrompt from "./CopyPrompt";

/** Convierte un enlace de YouTube o Vimeo en su dirección para insertar (con privacidad reforzada en YouTube). */
export function embedUrl(url: string) {
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{11})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;
  const vm = url.match(/vimeo\.com\/(\d+)/);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}`;
  return null;
}

export default function StepView({ step }: { step: Step }) {
  switch (step.kind) {
    case "lectura":
      return <Markdown source={step.body} />;
    case "esquema":
      return (
        <div className="space-y-4">
          <p className="text-slate-700">{step.intro}</p>
          <Diagram d={step.diagram} />
          {step.caption && <p className="text-sm italic text-slate-500">{step.caption}</p>}
        </div>
      );
    case "video": {
      const src = step.url ? embedUrl(step.url) : null;
      if (src)
        return (
          <div className="aspect-video overflow-hidden rounded-xl bg-black">
            <iframe src={src} title={step.title} className="h-full w-full" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" loading="lazy" />
          </div>
        );
      return (
        <div className="space-y-3 rounded-xl border border-dashed border-amber-300 bg-amber-50 p-4">
          <p className="text-sm font-semibold text-amber-800">
            Video pendiente de grabar. Solo lo ve el administrador: los estudiantes no ven este paso hasta que se cargue el video.
          </p>
          <p className="text-sm font-bold text-navy">Guion sugerido ({step.minutes} min)</p>
          <ol className="list-decimal space-y-1.5 pl-5 text-sm text-slate-700">
            {step.script.map((l, i) => <li key={i}>{l}</li>)}
          </ol>
        </div>
      );
    }
    case "recursos":
      return (
        <div className="space-y-3">
          <p className="text-slate-700">{step.intro}</p>
          <ul className="space-y-2">
            {step.items.map((r, i) => (
              <li key={i}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-line bg-white p-3 transition hover:border-sage hover:shadow-sm">
                  <span className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <span className="rounded-full bg-mint px-2 py-0.5 text-brand">{r.kind}</span>
                    {r.source}
                    {r.lang === "en" && <span className="rounded-full bg-surf px-2 py-0.5">en inglés</span>}
                  </span>
                  <span className="mt-1 block font-bold text-navy">{r.title} ↗</span>
                  <span className="mt-0.5 block text-sm text-slate-600">{r.note}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      );
    case "practica":
      return (
        <div className="space-y-4">
          <p className="text-slate-700">{step.intro}</p>
          <ol className="space-y-2">
            {step.steps.map((s, i) => (
              <li key={i} className="flex gap-3 rounded-xl border border-line bg-white p-3 text-sm text-slate-700">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint text-xs font-bold text-brand">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
          {step.prompt && <CopyPrompt title="Consigna para copiar en la herramienta" text={step.prompt} />}
          <div className="rounded-xl bg-mint p-4">
            <p className="mb-2 text-sm font-bold text-navy">Revisá tu resultado</p>
            <ul className="space-y-1.5 text-sm text-slate-700">
              {step.checklist.map((c, i) => <li key={i} className="flex gap-2"><span className="text-brand">☐</span>{c}</li>)}
            </ul>
          </div>
        </div>
      );
    case "repaso":
      return <Flashcards cards={step.cards} />;
  }
}
