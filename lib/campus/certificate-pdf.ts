import { PDFDocument, StandardFonts, rgb, type PDFFont, degrees } from "pdf-lib";

const NAVY = rgb(0x1f / 255, 0x3a / 255, 0x2e / 255);
const BRAND = rgb(0x3b / 255, 0x59 / 255, 0x48 / 255);
const TITULO = rgb(0x31 / 255, 0x52 / 255, 0x42 / 255);
const SAGE = rgb(0x8d / 255, 0xb0 / 255, 0x9c / 255);
const MINT = rgb(0xe6 / 255, 0xef / 255, 0xea / 255);
const GREY = rgb(0.38, 0.42, 0.45);

export type CertData = {
  fullName: string;
  courseTitle: string;
  duration: string;
  modality: string;
  finalScore: number;
  issuedAt: Date;
  code: string;
  verifyUrl: string;
  preview?: boolean;
};

const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
export const fechaLarga = (d: Date) => `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`;

/** Las fuentes estándar del PDF no tienen todos los caracteres: se reemplazan los que no se pueden escribir. */
function safe(font: PDFFont, text: string) {
  const ok = (ch: string) => {
    try {
      font.encodeText(ch);
      return true;
    } catch {
      return false;
    }
  };
  return Array.from(text)
    .map((ch) => {
      if (ok(ch)) return ch;
      const plain = ch.normalize("NFD").replace(/\p{M}/gu, "");
      return plain && ok(plain) ? plain : "?";
    })
    .join("");
}

/** Corta un texto en líneas que entren en el ancho dado. */
function wrap(font: PDFFont, text: string, size: number, width: number) {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const t = line ? `${line} ${w}` : w;
    if (font.widthOfTextAtSize(t, size) > width && line) {
      lines.push(line);
      line = w;
    } else line = t;
  }
  if (line) lines.push(line);
  return lines;
}

export async function certificatePdf(c: CertData) {
  const pdf = await PDFDocument.create();
  pdf.setTitle(`Certificado DIARIA – ${c.courseTitle}`);
  pdf.setAuthor("DIARIA – Capacitación docente");
  const page = pdf.addPage([842, 595]); // A4 apaisado
  const { width: W, height: H } = page.getSize();
  const sans = await pdf.embedFont(StandardFonts.Helvetica);
  const sansB = await pdf.embedFont(StandardFonts.HelveticaBold);
  const serifB = await pdf.embedFont(StandardFonts.TimesRomanBold);

  const center = (text: string, y: number, font: PDFFont, size: number, color = NAVY, spacing = 0) => {
    const t = safe(font, text);
    const w = font.widthOfTextAtSize(t, size) + spacing * (t.length - 1);
    if (!spacing) page.drawText(t, { x: (W - w) / 2, y, size, font, color });
    else {
      let x = (W - w) / 2;
      for (const ch of t) {
        page.drawText(ch, { x, y, size, font, color });
        x += font.widthOfTextAtSize(ch, size) + spacing;
      }
    }
  };

  // marco
  page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: rgb(1, 1, 1) });
  page.drawRectangle({ x: 0, y: 0, width: 14, height: H, color: NAVY });
  page.drawRectangle({ x: 14, y: 0, width: 5, height: H, color: SAGE });
  page.drawRectangle({ x: 40, y: 28, width: W - 68, height: H - 56, borderColor: MINT, borderWidth: 1.2 });

  // logo: cuatro bloques, uno con calendario
  const lx = 64, ly = H - 92, s = 17, g = 4;
  page.drawRectangle({ x: lx, y: ly + s + g, width: s, height: s, color: NAVY });
  page.drawRectangle({ x: lx + s + g, y: ly + s + g, width: s, height: s, borderColor: BRAND, borderWidth: 2.2 });
  page.drawRectangle({ x: lx + s + g + 4, y: ly + 2 * s + g - 2, width: 2, height: 4, color: BRAND });
  page.drawRectangle({ x: lx + 2 * s + g - 6, y: ly + 2 * s + g - 2, width: 2, height: 4, color: BRAND });
  page.drawCircle({ x: lx + s + g + s * 0.62, y: ly + s + g + s * 0.38, size: 2.2, color: BRAND });
  page.drawRectangle({ x: lx, y: ly, width: s, height: s, color: BRAND });
  page.drawRectangle({ x: lx + s + g, y: ly, width: s, height: s, color: NAVY });
  page.drawText("DIAR", { x: lx + 2 * s + g + 12, y: ly + 15, size: 22, font: sansB, color: NAVY });
  const wDiar = sansB.widthOfTextAtSize("DIAR", 22);
  page.drawText("IA", { x: lx + 2 * s + g + 12 + wDiar, y: ly + 15, size: 22, font: sansB, color: BRAND });
  page.drawText("CAPACITACIÓN DOCENTE", { x: lx + 2 * s + g + 12, y: ly + 1, size: 7.5, font: sans, color: GREY });

  center("CERTIFICADO DE APROBACIÓN", H - 150, sansB, 13, BRAND, 2.2);
  center("Se certifica que", H - 190, sans, 12, GREY);

  // nombre
  let nameSize = 34;
  const name = safe(sansB, c.fullName);
  while (sansB.widthOfTextAtSize(name, nameSize) > W - 200 && nameSize > 20) nameSize -= 1;
  center(name, H - 236, sansB, nameSize, NAVY);
  page.drawLine({ start: { x: W / 2 - 170, y: H - 248 }, end: { x: W / 2 + 170, y: H - 248 }, thickness: 0.8, color: SAGE });

  center("aprobó el trayecto de formación continua", H - 276, sans, 12, GREY);

  // nombre del curso dentro del recuadro verde (regla de identidad)
  const tSize = 17;
  const tLines = wrap(serifB, safe(serifB, c.courseTitle), tSize, W - 260);
  const boxH = tLines.length * 22 + 20;
  const boxTop = H - 292;
  page.drawRectangle({ x: 110, y: boxTop - boxH, width: W - 220, height: boxH, color: TITULO });
  tLines.forEach((l, i) => center(l, boxTop - 27 - i * 22, serifB, tSize, rgb(1, 1, 1)));

  const detail = `con una carga horaria de ${c.duration}, modalidad ${c.modality.toLowerCase()}, y evaluación final aprobada con ${c.finalScore}%.`;
  wrap(sans, safe(sans, detail), 11, W - 240).forEach((l, i) => center(l, boxTop - boxH - 26 - i * 15, sans, 11, GREY));

  // firma y fecha
  const fy = 118;
  page.drawLine({ start: { x: 120, y: fy }, end: { x: 330, y: fy }, thickness: 0.8, color: NAVY });
  page.drawText("Prof. Mg. Javier Alberici", { x: 120, y: fy - 15, size: 11, font: sansB, color: NAVY });
  page.drawText("Director Académico · DIARIA", { x: 120, y: fy - 29, size: 9.5, font: sans, color: GREY });

  page.drawText(safe(sans, `Emitido el ${fechaLarga(c.issuedAt)}`), { x: W - 330, y: fy - 15, size: 10.5, font: sans, color: NAVY });
  page.drawText(`Código de verificación: ${c.code}`, { x: W - 330, y: fy - 30, size: 9.5, font: sansB, color: BRAND });
  page.drawText(safe(sans, c.verifyUrl), { x: W - 330, y: fy - 43, size: 8, font: sans, color: GREY });

  const legal =
    "Trayecto de capacitación y actualización profesional continua. No conduce a título de grado ni de posgrado oficial en los términos de la Ley de Educación Nacional N° 26.206 y la Ley de Educación Superior N° 24.521.";
  wrap(sans, legal, 7.5, W - 160).forEach((l, i) => center(l, 52 - i * 10, sans, 7.5, GREY));

  if (c.preview) {
    page.drawText("VISTA PREVIA", { x: 230, y: 170, size: 80, font: sansB, color: rgb(0.85, 0.2, 0.2), opacity: 0.13, rotate: degrees(22) });
  }
  return pdf.save();
}
