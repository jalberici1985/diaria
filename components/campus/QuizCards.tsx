"use client";
import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { comprobarRespuesta, responderEvaluacion, type QuizResult } from "@/app/campus/acciones";

// Tarjetas de evaluación: una pregunta por tarjeta. Las respuestas correctas nunca llegan al navegador:
// se corrige en el servidor y recién ahí se muestran las devoluciones.
export type PublicQuestion = { prompt: string; options: string[] };

export default function QuizCards({
  slug,
  quizKey,
  questions,
  passLabel,
  alreadyPassed,
  revealExplanations,
  inmediata = false,
  siguiente,
}: {
  slug: string;
  quizKey: string;
  questions: PublicQuestion[];
  passLabel: string;
  alreadyPassed: boolean;
  /** En la evaluación final, las explicaciones se muestran recién al aprobar */
  revealExplanations: "siempre" | "al-aprobar";
  /** Devolución pregunta por pregunta (evaluación de cada módulo) */
  inmediata?: boolean;
  /** Adónde seguir al aprobar (módulo siguiente o cierre del curso) */
  siguiente?: { href: string; label: string };
}) {
  const [answers, setAnswers] = useState<number[]>(Array(questions.length).fill(-1));
  const [i, setI] = useState(0);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const [checks, setChecks] = useState<({ correct: boolean; explanation: string } | null)[]>(Array(questions.length).fill(null));
  const [checking, startCheck] = useTransition();
  const router = useRouter();
  const q = questions[i];
  const complete = answers.every((a) => a >= 0);
  const chk = inmediata ? checks[i] : null;
  const enviar = () =>
    start(async () => {
      setError(null);
      const r = await responderEvaluacion(slug, quizKey, answers);
      if ("error" in r) setError(r.error);
      else setResult(r);
    });
  const comprobar = () =>
    startCheck(async () => {
      setError(null);
      const r = await comprobarRespuesta(slug, quizKey, i, answers[i]);
      if ("error" in r) setError(r.error);
      else setChecks((c) => c.map((v, x) => (x === i ? r : v)));
    });

  if (result) {
    const show = revealExplanations === "siempre" || result.passed;
    return (
      <div className="space-y-4">
        <div className={`rounded-2xl p-5 text-center ${result.passed ? "bg-mint" : "bg-amber-50"}`}>
          <p className="text-3xl font-bold text-navy">
            {result.score} / {result.total}
          </p>
          <p className="mt-1 font-semibold text-navy">{result.passed ? "¡Aprobado!" : `Todavía no: ${passLabel}`}</p>
          {!result.passed && <p className="mt-1 text-sm text-slate-600">Revisá los temas marcados y volvé a intentarlo cuando quieras.</p>}
        </div>
        <ol className="space-y-2">
          {questions.map((qq, j) => (
            <li
              key={j}
              className={`rounded-xl border p-3 text-sm ${result.results[j] ? "border-brand/30 bg-white" : "border-amber-300 bg-amber-50/60"}`}
            >
              <p className="font-semibold text-navy">
                {result.results[j] ? "✓" : "✗"} {j + 1}. {qq.prompt}
              </p>
              {show && result.explanations?.[j] && <p className="mt-1 text-slate-600">{result.explanations[j]}</p>}
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap gap-2">
          {!result.passed && (
            <button
              type="button"
              onClick={() => {
                setResult(null);
                setAnswers(Array(questions.length).fill(-1));
                setChecks(Array(questions.length).fill(null));
                setI(0);
              }}
              className="rounded-full bg-brand px-5 py-2 text-sm font-bold text-white hover:bg-navy"
            >
              Volver a intentar
            </button>
          )}
          {result.passed &&
            (siguiente ? (
              <Link
                href={siguiente.href}
                onClick={() => router.refresh()}
                className="rounded-full bg-brand px-5 py-2 text-sm font-bold text-white hover:bg-navy"
              >
                {siguiente.label} →
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => router.refresh()}
                className="rounded-full bg-brand px-5 py-2 text-sm font-bold text-white hover:bg-navy"
              >
                Continuar
              </button>
            ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {alreadyPassed && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-mint p-3 text-sm font-semibold text-brand">
          <p>Ya aprobaste esta evaluación. Podés repetirla para repasar.</p>
          {siguiente && (
            <Link href={siguiente.href} className="rounded-full bg-brand px-4 py-1.5 font-bold text-white hover:bg-navy">
              {siguiente.label} →
            </Link>
          )}
        </div>
      )}
      <div className="flex gap-1.5">
        {questions.map((_, j) => (
          <button
            key={j}
            type="button"
            aria-label={`Ir a la pregunta ${j + 1}`}
            onClick={() => setI(j)}
            className={`h-2 flex-1 rounded-full ${j === i ? "bg-navy" : answers[j] >= 0 ? "bg-sage" : "bg-line"}`}
          />
        ))}
      </div>
      <div className="rounded-2xl border border-line bg-white p-5 shadow-sm">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Pregunta {i + 1} de {questions.length}
        </p>
        <p className="mb-4 text-base font-bold text-navy">{q.prompt}</p>
        <div className="space-y-2" role="radiogroup">
          {q.options.map((o, j) => (
            <button
              key={j}
              type="button"
              role="radio"
              aria-checked={answers[i] === j}
              disabled={!!chk}
              onClick={() => setAnswers((a) => a.map((v, x) => (x === i ? j : v)))}
              className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left text-sm transition ${
                answers[i] === j
                  ? chk
                    ? chk.correct
                      ? "border-brand bg-mint text-navy"
                      : "border-amber-400 bg-amber-50 text-navy"
                    : "border-brand bg-mint text-navy"
                  : chk
                    ? "border-line bg-white opacity-60"
                    : "border-line bg-white hover:border-sage"
              }`}
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 text-[0.65rem] font-bold ${answers[i] === j ? "border-brand bg-brand text-white" : "border-slate-300 text-slate-400"}`}
              >
                {String.fromCharCode(65 + j)}
              </span>
              {o}
            </button>
          ))}
        </div>
        {chk && (
          <div role="status" className={`mt-4 rounded-xl p-3 text-sm ${chk.correct ? "bg-mint text-navy" : "bg-amber-50 text-amber-900"}`}>
            <p className="font-bold">{chk.correct ? "✓ ¡Correcto!" : "✗ No es correcta"}</p>
            <p className="mt-1">{chk.explanation}</p>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          disabled={i === 0}
          onClick={() => setI(i - 1)}
          className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-navy disabled:opacity-40"
        >
          ← Anterior
        </button>
        {inmediata && !chk ? (
          <button
            type="button"
            disabled={answers[i] < 0 || checking}
            onClick={comprobar}
            className="rounded-full bg-navy px-5 py-2 text-sm font-bold text-white disabled:opacity-40"
          >
            {checking ? "Comprobando…" : "Comprobar"}
          </button>
        ) : inmediata && i === questions.length - 1 ? (
          <button
            type="button"
            disabled={!checks.every(Boolean) || pending}
            onClick={enviar}
            className="rounded-full bg-brand px-5 py-2 text-sm font-bold text-white hover:bg-navy disabled:opacity-40"
          >
            {pending ? "Corrigiendo…" : "Ver resultado"}
          </button>
        ) : i < questions.length - 1 ? (
          <button
            type="button"
            disabled={answers[i] < 0}
            onClick={() => setI(i + 1)}
            className="rounded-full bg-navy px-5 py-2 text-sm font-bold text-white disabled:opacity-40"
          >
            Siguiente →
          </button>
        ) : (
          <button
            type="button"
            disabled={!complete || pending}
            onClick={enviar}
            className="rounded-full bg-brand px-5 py-2 text-sm font-bold text-white hover:bg-navy disabled:opacity-40"
          >
            {pending ? "Corrigiendo…" : "Enviar respuestas"}
          </button>
        )}
      </div>
      {!inmediata && !complete && i === questions.length - 1 && (
        <p className="text-right text-xs text-slate-500">Respondé todas las preguntas para enviar.</p>
      )}
      {inmediata && chk && i === questions.length - 1 && !checks.every(Boolean) && (
        <p className="text-right text-xs text-slate-500">Te faltan preguntas por comprobar: usá la barra de arriba para volver.</p>
      )}
      {error && <p className="text-sm font-semibold text-red-700">{error}</p>}
    </div>
  );
}
