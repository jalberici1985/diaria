import type { Step } from "@/content/campus/types";
import { mediaKind } from "@/lib/campus/media";
import { TRANSCRIPCIONES } from "@/content/campus/transcripciones";
import Markdown, { Inline } from "./Markdown";
import MindMap from "./MindMap";
import Presentacion from "./Presentacion";
import MediaAdmin from "./MediaAdmin";
import EntregaForm from "./EntregaForm";
import Diagram from "./Diagram";
import Flashcards from "./Flashcards";
import CopyPrompt from "./CopyPrompt";

export type StepContext = {
  slug: string;
  module: number;
  admin: boolean;
  mediaUrl?: string;
  /** Textos para NotebookLM (solo administrador) */
  notebook?: { source: string; instructions: string };
  submission?: { body: string; sentAt: string | null };
  /** Entregas cerradas: ya se envió el entregable final */
  locked: boolean;
  /** Clave del paso y si ya está completado (para el completado automático) */
  stepKey?: string;
  done?: boolean;
};

export default function StepView({ step, ctx }: { step: Step; ctx: StepContext }) {
  switch (step.kind) {
    case "lectura":
      return (
        <div className="max-w-[70ch] text-[1.03rem] leading-relaxed">
          <Markdown source={step.body} />
        </div>
      );
    case "esquema":
      return (
        <div className="space-y-4">
          <p className="text-slate-700">{step.intro}</p>
          <Diagram d={step.diagram} avance={ctx.stepKey ? { slug: ctx.slug, stepKey: ctx.stepKey, done: !!ctx.done } : undefined} />
          {step.caption && <p className="text-sm italic text-slate-500">{step.caption}</p>}
        </div>
      );
    case "audiovisual": {
      const m = ctx.mediaUrl ? mediaKind(ctx.mediaUrl) : null;
      const player = m ? (
        m.type === "audio" ? (
          <div className="space-y-3">
            <audio controls preload="none" src={m.src} className="w-full">
              Tu navegador no reproduce audio.
            </audio>
            {TRANSCRIPCIONES[m.src] && (
              <details className="group rounded-xl border border-line bg-surf">
                <summary className="flex cursor-pointer list-none items-center [&::-webkit-details-marker]:hidden justify-between gap-3 px-4 py-3 text-sm font-semibold text-brand">
                  <span>📄 Leer la transcripción</span>
                  <span aria-hidden className="transition group-open:rotate-180">
                    ▾
                  </span>
                </summary>
                <div className="space-y-3 border-t border-line px-4 py-4 text-sm leading-relaxed text-slate-700">
                  {TRANSCRIPCIONES[m.src].map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </details>
            )}
          </div>
        ) : m.type === "video" ? (
          <video
            controls
            playsInline
            preload="none"
            poster={m.poster}
            src={m.src}
            className="aspect-video w-full rounded-xl bg-black"
            controlsList="nodownload"
          >
            {/* subtítulos optativos: se activan desde el botón CC del reproductor */}
            {m.subtitulos && <track kind="subtitles" src={m.subtitulos} srcLang="es" label="Español" />}
            Tu navegador no reproduce video.
          </video>
        ) : (
          <div className="aspect-video overflow-hidden rounded-xl bg-black">
            <iframe
              src={m.src}
              title={step.title}
              className="h-full w-full"
              allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
              loading="lazy"
            />
          </div>
        )
      ) : null;
      // con el enlace cargado se ve solo el recurso final (también el administrador)
      if (!ctx.admin || player) return player;
      const what = step.format === "video" ? "el video" : "el resumen en audio (podcast)";
      return (
        <div className="space-y-4">
          {player}
          <div className="space-y-4 rounded-xl border border-dashed border-amber-300 bg-amber-50 p-4">
            <p className="text-sm font-semibold text-amber-800">
              Solo lo ve el administrador.{" "}
              {ctx.mediaUrl
                ? "Ya hay un enlace cargado: los estudiantes ven este paso."
                : "Los estudiantes no ven este paso hasta que cargues el enlace."}
            </p>
            <div>
              <p className="mb-1 text-sm font-bold text-navy">Cómo generar {what} en NotebookLM</p>
              <ol className="list-decimal space-y-1 pl-5 text-sm text-slate-700">
                <li>Creá un cuaderno nuevo con el nombre del módulo.</li>
                <li>
                  Agregá como fuente el <strong>documento fuente</strong> de abajo (opción de pegar texto copiado).
                </li>
                <li>
                  Pedí {step.format === "video" ? "un resumen en video" : "un resumen en audio"} y, en sus opciones de personalización, pegá
                  las <strong>instrucciones</strong>. Elegí español como idioma.
                </li>
                <li>Revisalo completo antes de publicarlo: que no tenga errores ni datos que no estén en la fuente.</li>
                <li>
                  {step.format === "video"
                    ? "Descargalo y subilo a YouTube como «no listado» (o a Google Drive, compartido con «cualquier persona con el enlace»)."
                    : "Descargá el audio y subilo a Google Drive, compartido con «cualquier persona con el enlace»."}{" "}
                  Pegá ese enlace acá abajo.
                </li>
              </ol>
            </div>
            {ctx.notebook && (
              <>
                <CopyPrompt title="1 · Documento fuente para NotebookLM" text={ctx.notebook.source} />
                <CopyPrompt title="2 · Instrucciones de personalización" text={ctx.notebook.instructions} />
              </>
            )}
            <MediaAdmin slug={ctx.slug} module={ctx.module} current={ctx.mediaUrl} />
          </div>
        </div>
      );
    }
    case "presentacion":
      return (
        <div className="space-y-4">
          <p className="text-slate-700">{step.intro}</p>
          <Presentacion
            slides={step.slides}
            avance={ctx.stepKey ? { slug: ctx.slug, stepKey: ctx.stepKey, done: !!ctx.done } : undefined}
          />
        </div>
      );
    case "infografia":
      return (
        <div className="space-y-4">
          <p className="text-slate-700">{step.intro}</p>
          <MindMap map={step.map} avance={ctx.stepKey ? { slug: ctx.slug, stepKey: ctx.stepKey, done: !!ctx.done } : undefined} />
        </div>
      );
    case "recursos":
      return (
        <div className="space-y-3">
          <p className="text-slate-700">{step.intro}</p>
          <ul className="space-y-2">
            {step.items.map((r, i) => (
              <li key={i}>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border border-line bg-white p-3 transition hover:border-sage hover:shadow-sm"
                >
                  <span className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <span className="rounded-full bg-mint px-2 py-0.5 text-brand">{r.kind}</span>
                    {r.source}
                    {r.lang === "en" && <span className="rounded-full bg-surf px-2 py-0.5 text-slate-600">en inglés</span>}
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
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint text-xs font-bold text-brand">
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ol>
          {step.prompt && <CopyPrompt title="Consigna para copiar en la herramienta" text={step.prompt} />}
          <div className="rounded-xl bg-mint p-4">
            <p className="mb-2 text-sm font-bold text-navy">Revisá tu resultado</p>
            <ul className="space-y-1.5 text-sm text-slate-700">
              {step.checklist.map((c, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-brand">☐</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border-2 border-brand/30 bg-white p-4">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <span aria-hidden className="text-lg">
                📤
              </span>
              Entrega del módulo {ctx.module} · parte {ctx.module} de 4 del entregable final · máximo {step.entrega.maxWords} palabras
            </p>
            <p className="mb-1 mt-1 font-bold text-navy">{step.entrega.title}</p>
            <p className="mb-3 text-sm text-slate-700">
              <Inline text={step.entrega.ask} />
            </p>
            <EntregaForm
              slug={ctx.slug}
              module={ctx.module}
              maxWords={step.entrega.maxWords}
              initial={ctx.submission?.body ?? ""}
              sentAt={ctx.submission?.sentAt ?? null}
              locked={ctx.locked}
              admin={ctx.admin}
            />
          </div>
        </div>
      );
    case "repaso":
      return <Flashcards cards={step.cards} slug={ctx.slug} stepKey={ctx.stepKey ?? ""} done={!!ctx.done} />;
  }
}
