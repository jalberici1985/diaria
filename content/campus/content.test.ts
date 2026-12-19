import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { allContent } from "./index";
import { SEED_COURSES as courses } from "../courses";
import { parse } from "../../lib/campus/markdown";
import { MEDIOS } from "./medios";
import { LAMINAS, lamina } from "./laminas";
import { TRANSCRIPCIONES } from "./transcripciones";
import { mediaKind } from "../../lib/campus/media";

// Vocabulario que la identidad de DIARIA no usa (ver CLAUDE.md).
const PROHIBIDAS = /\b(clave|claves|cátedra|catedra|desgranamiento|microcredencial\w*|pedag[oó]gic\w*)\b/i;
const BOXES = new Set(["idea", "atencion", "ejemplo", "dato", "prompt", "pasos"]);

describe("contenido del campus", () => {
  const all = allContent();

  it("hay contenido para cada curso del catálogo", () => {
    expect(all.map((c) => c.slug).sort()).toEqual(courses.map((c) => c.slug).sort());
  });

  for (const c of all) {
    describe(c.slug, () => {
      it("no usa vocabulario prohibido", () => {
        const hits = JSON.stringify(c).match(new RegExp(PROHIBIDAS, "gi"));
        expect(hits).toBeNull();
      });

      it("tiene 4 módulos con todos los tipos de paso: 2 videos y 2 podcasts, con mapa en los de podcast", () => {
        expect(c.modules).toHaveLength(4);
        c.modules.forEach((m, i) => {
          const kinds = m.steps.map((s) => s.kind);
          expect(new Set(kinds).size).toBe(kinds.length);
          for (const k of ["lectura", "esquema", "audiovisual", "recursos", "practica", "repaso"]) expect(kinds).toContain(k);
          const av = m.steps.find((s) => s.kind === "audiovisual");
          const fmt = av?.kind === "audiovisual" ? av.format : null;
          expect(fmt).toBe(i % 2 === 0 ? "video" : "podcast");
          if (fmt === "podcast") expect(kinds).toContain("infografia");
          if (av?.kind === "audiovisual") expect(av.script.length).toBeGreaterThanOrEqual(5);
        });
      });

      it("cada módulo tiene entrega con límite de palabras y bibliografía citada", () => {
        for (const m of c.modules) {
          const p = m.steps.find((s) => s.kind === "practica");
          expect(p?.kind === "practica" && p.entrega.maxWords).toBeGreaterThanOrEqual(200);
          expect(p?.kind === "practica" && p.entrega.ask.length).toBeGreaterThan(40);
          expect(m.bibliografia.length).toBeGreaterThanOrEqual(1);
          for (const b of m.bibliografia) {
            expect(b).toMatch(/\(\d{4}|\(s\. f\.\)/); // año o "s. f."
            for (const [, url] of b.matchAll(/\]\((.+?)\)/g)) expect(url).toMatch(/^https:\/\//);
          }
        }
        expect(c.deliverable.integracion.maxWords).toBeGreaterThanOrEqual(150);
      });

      it("primeros pasos y un paso a paso en la herramienta por módulo, con guía oficial", () => {
        const pasos = (src: string) => parse(src).filter((b) => b.t === "box" && b.kind === "pasos");
        const valido = (b: { body: string }) => {
          expect(b.body).toMatch(/^1\. /m);
          expect(b.body).toContain("Si no lo encontrás:");
          expect(b.body).toMatch(/\]\(https:\/\//);
        };
        expect(pasos(c.primerosPasos)).toHaveLength(1);
        pasos(c.primerosPasos).forEach((b) => b.t === "box" && valido(b));
        for (const m of c.modules) {
          const lecturas = m.steps.flatMap((s) => (s.kind === "lectura" ? pasos(s.body) : []));
          expect(lecturas.length).toBeGreaterThanOrEqual(1);
          lecturas.forEach((b) => b.t === "box" && valido(b));
        }
      });

      it("evaluaciones de 5 preguntas por módulo y 10 en la final, con respuestas válidas", () => {
        const check = (qs: typeof c.final, n: number) => {
          expect(qs).toHaveLength(n);
          for (const q of qs) {
            expect(q.options.length).toBeGreaterThanOrEqual(3);
            expect(q.correct).toBeGreaterThanOrEqual(0);
            expect(q.correct).toBeLessThan(q.options.length);
            expect(new Set(q.options).size).toBe(q.options.length);
            expect(q.explanation.length).toBeGreaterThan(10);
          }
        };
        c.modules.forEach((m) => check(m.quiz, 5));
        check(c.final, 10);
      });

      it("recursos con direcciones https y recuadros conocidos", () => {
        for (const m of c.modules) {
          for (const s of m.steps) {
            if (s.kind === "recursos") for (const r of s.items) expect(r.url).toMatch(/^(https:\/\/|\/recursos\/)/);
            if (s.kind === "lectura") {
              for (const b of parse(s.body)) if (b.t === "box") expect(BOXES).toContain(b.kind);
            }
            if (s.kind === "infografia") {
              expect(s.map.branches.length).toBeGreaterThanOrEqual(3);
              for (const b of s.map.branches) expect(b.items.length).toBeGreaterThanOrEqual(2);
            }
          }
        }
      });
    });
  }
});

describe("orden de las opciones", () => {
  it("la respuesta correcta queda repartida entre las posiciones", () => {
    const pos = allContent()
      .flatMap((c) => [...c.modules.flatMap((m) => m.quiz), ...c.final])
      .map((q) => q.correct);
    const counts = [0, 1, 2, 3].map((p) => pos.filter((x) => x === p).length);
    // 150 preguntas: ninguna posición debería concentrar más del 40 %
    for (const n of counts) expect(n / pos.length).toBeLessThan(0.4);
  });
});

describe("enlaces de videos y podcasts cargados en el código", () => {
  it("son de un curso existente, de un módulo existente y de un servicio aceptado", () => {
    for (const [slug, mods] of Object.entries(MEDIOS)) {
      const c = allContent().find((x) => x.slug === slug);
      expect(c, slug).toBeTruthy();
      for (const [n, url] of Object.entries(mods)) {
        expect(c!.modules[Number(n) - 1], `${slug} módulo ${n}`).toBeTruthy();
        expect(mediaKind(url), url).toBeTruthy();
        // los archivos propios tienen que estar en public/medios (y el video, con su portada .jpg)
        if (url.startsWith("/medios/")) {
          expect(existsSync(`public${url}`), url).toBe(true);
          if (url.endsWith(".mp4")) expect(existsSync(`public${url.replace(/\.mp4$/, ".jpg")}`), url).toBe(true);
          // subtítulos optativos del video y transcripción del podcast
          if (url.endsWith(".mp4")) expect(existsSync(`public${url.replace(/\.mp4$/, ".vtt")}`), url).toBe(true);
          if (url.endsWith(".mp3")) expect(TRANSCRIPCIONES[url]?.length, url).toBeGreaterThan(0);
        }
      }
    }
  });
});

describe("láminas de repaso", () => {
  it("cada módulo de cada curso tiene su lámina, en alta resolución y en versión web", () => {
    for (const c of allContent()) {
      expect(LAMINAS[c.slug], c.slug).toBeTruthy();
      c.modules.forEach((_, i) => {
        const l = lamina(c.slug, i + 1);
        expect(l, `${c.slug} módulo ${i + 1}`).toBeTruthy();
        expect(existsSync(`public${l!.web}`), l!.web).toBe(true);
        expect(existsSync(`public${l!.grande}`), l!.grande).toBe(true);
      });
    }
  });
});
