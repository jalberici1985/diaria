// Guía descargable de cada curso: herramientas para aplicar en la práctica y recursos seleccionados.
// Se arma a partir del contenido del curso, así queda siempre al día.
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import type { CourseContent, Resource } from "@/content/campus/types";
import { RECURSOS_GENERALES } from "@/content/campus/recursos-generales";
import { plain } from "./notebook";
import { safe, wrap } from "./certificate-pdf";
import { PUBLIC_URL } from "@/lib/site";

const NAVY = rgb(0x1f / 255, 0x3a / 255, 0x2e / 255);
const BRAND = rgb(0x3b / 255, 0x59 / 255, 0x48 / 255);
const TITULO = rgb(0x31 / 255, 0x52 / 255, 0x42 / 255);
const MINT = rgb(0xe6 / 255, 0xef / 255, 0xea / 255);
const GREY = rgb(0.36, 0.4, 0.43);

type Fonts = { sans: PDFFont; sansB: PDFFont; serifB: PDFFont; mono: PDFFont };

class Writer {
  page!: PDFPage;
  y = 0;
  readonly W = 595;
  readonly H = 842;
  readonly M = 56;
  n = 0;
  constructor(private pdf: PDFDocument, private f: Fonts, private footer: string) {
    this.newPage();
  }
  newPage() {
    this.page = this.pdf.addPage([this.W, this.H]);
    this.n++;
    this.page.drawRectangle({ x: 0, y: 0, width: 10, height: this.H, color: NAVY });
    this.page.drawText(safe(this.f.sans, this.footer), { x: this.M, y: 28, size: 7.5, font: this.f.sans, color: GREY });
    this.page.drawText(String(this.n), { x: this.W - this.M, y: 28, size: 7.5, font: this.f.sans, color: GREY });
    this.y = this.H - this.M;
  }
  need(h: number) {
    if (this.y - h < 50) this.newPage();
  }
  text(t: string, o: { size?: number; font?: PDFFont; color?: ReturnType<typeof rgb>; indent?: number; gap?: number } = {}) {
    const size = o.size ?? 10;
    const font = o.font ?? this.f.sans;
    const x = this.M + (o.indent ?? 0);
    const lines = t.split("\n").flatMap((l) => (l.trim() ? wrap(font, safe(font, l), size, this.W - x - this.M) : [""]));
    for (const l of lines) {
      this.need(size * 1.4);
      this.page.drawText(l, { x, y: this.y - size, size, font, color: o.color ?? NAVY });
      this.y -= size * 1.42;
    }
    this.y -= o.gap ?? 4;
  }
  heading(t: string) {
    this.need(48);
    this.y -= 8;
    this.page.drawRectangle({ x: this.M, y: this.y - 22, width: this.W - 2 * this.M, height: 24, color: MINT });
    this.page.drawText(safe(this.f.sansB, t), { x: this.M + 8, y: this.y - 15, size: 11.5, font: this.f.sansB, color: NAVY });
    this.y -= 34;
  }
  resource(r: Resource) {
    this.need(46);
    this.text(`${r.title}${r.lang === "en" ? " (en inglés)" : ""}`, { font: this.f.sansB, size: 10, gap: 0 });
    this.text(`${r.source} · ${r.kind}`, { size: 8.5, color: GREY, gap: 0 });
    this.text(r.note, { size: 9.5, gap: 0 });
    // Los archivos propios (/recursos/...) se imprimen con la dirección pública definitiva
    this.text(r.url.startsWith("/") ? `${PUBLIC_URL}${r.url}` : r.url, { size: 8.5, color: BRAND, gap: 8 });
  }
}

export async function guiaPdf(courseTitle: string, c: CourseContent, site: string) {
  const pdf = await PDFDocument.create();
  pdf.setTitle(`Guía de herramientas y recursos – ${courseTitle}`);
  pdf.setAuthor("DIARIA – Capacitación docente");
  const f: Fonts = {
    sans: await pdf.embedFont(StandardFonts.Helvetica),
    sansB: await pdf.embedFont(StandardFonts.HelveticaBold),
    serifB: await pdf.embedFont(StandardFonts.TimesRomanBold),
    mono: await pdf.embedFont(StandardFonts.Courier),
  };
  const w = new Writer(pdf, f, `DIARIA · Capacitación docente · ${site.replace(/^https?:\/\//, "")}`);

  // portada
  w.text("DIARIA", { font: f.sansB, size: 20, gap: 0 });
  w.text("CAPACITACIÓN DOCENTE", { size: 7.5, color: GREY, gap: 18 });
  w.text("Guía de herramientas y recursos seleccionados", { font: f.sansB, size: 15, color: BRAND, gap: 8 });
  // nombre del curso en el recuadro verde (regla de identidad)
  const tl = wrap(f.serifB, safe(f.serifB, courseTitle), 15, w.W - 2 * w.M - 24);
  const bh = tl.length * 19 + 16;
  w.page.drawRectangle({ x: w.M, y: w.y - bh, width: w.W - 2 * w.M, height: bh, color: TITULO });
  tl.forEach((l, i) => w.page.drawText(l, { x: w.M + 12, y: w.y - 22 - i * 19, size: 15, font: f.serifB, color: rgb(1, 1, 1) }));
  w.y -= bh + 16;
  w.text(
    "Esta guía reúne lo que te llevás del curso para aplicar en tu práctica: las consignas de trabajo listas para adaptar, los recursos seleccionados de cada módulo y la bibliografía citada. Los recursos en inglés están marcados. Las herramientas cambian seguido: priorizamos criterios y fuentes oficiales.",
    { size: 10, color: GREY, gap: 10 },
  );

  w.heading("1. Selección general para docentes");
  for (const r of RECURSOS_GENERALES) w.resource(r);

  c.modules.forEach((m, i) => {
    w.heading(`${i + 2}. Módulo ${i + 1}: ${m.title}`);
    w.text(m.goal, { size: 9.5, color: GREY, gap: 8 });
    const prac = m.steps.find((s) => s.kind === "practica");
    if (prac?.kind === "practica") {
      w.text(`Herramienta para aplicar: ${prac.title}`, { font: f.sansB, size: 10.5, gap: 2 });
      prac.steps.forEach((s, k) => w.text(`${k + 1}. ${s}`, { size: 9.5, indent: 8, gap: 0 }));
      w.y -= 4;
      if (prac.prompt) {
        w.text("Consigna para copiar y adaptar:", { font: f.sansB, size: 9, color: BRAND, gap: 2 });
        w.text(prac.prompt, { font: f.mono, size: 8.2, indent: 8, gap: 6 });
      }
      w.text("Lista de control:", { font: f.sansB, size: 9, color: BRAND, gap: 2 });
      prac.checklist.forEach((s) => w.text(`[ ] ${s}`, { size: 9.2, indent: 8, gap: 0 }));
      w.y -= 8;
    }
    const rec = m.steps.find((s) => s.kind === "recursos");
    if (rec?.kind === "recursos") {
      w.text("Recursos seleccionados", { font: f.sansB, size: 10.5, gap: 4 });
      rec.items.forEach((r) => w.resource(r));
    }
    if (m.bibliografia.length) {
      w.text("Bibliografía citada", { font: f.sansB, size: 10.5, gap: 4 });
      m.bibliografia.forEach((b) => w.text(plain(b).replace(/\*/g, ""), { size: 8.8, indent: 8, gap: 3 }));
    }
  });

  return pdf.save();
}
