import { PDFDocument, StandardFonts, rgb, type PDFFont, degrees } from "pdf-lib";
import QRCode from "qrcode";
import { FIRMA_PNG_BASE64 } from "./firma";
import { INSTAGRAM, LINKEDIN_NOMBRE } from "../site";

const NAVY = rgb(0x1f / 255, 0x3a / 255, 0x2e / 255);
const BRAND = rgb(0x3b / 255, 0x59 / 255, 0x48 / 255);
const TITULO = rgb(0x31 / 255, 0x52 / 255, 0x42 / 255);
const SAGE = rgb(0x8d / 255, 0xb0 / 255, 0x9c / 255);
const MINT = rgb(0xe6 / 255, 0xef / 255, 0xea / 255);
// texto secundario oscuro: el gris claro se pierde al imprimir
const TEXTO = rgb(0.2, 0.23, 0.25);

// íconos (trazados de 24 × 24, como en el pie del sitio)
const ICONO_LINKEDIN =
  "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z";
const ICONO_INSTAGRAM = "M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5ZM12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8Z";
const ICONO_CORREO = "M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3 7l9 6 9-6";
const ICONO_WEB = "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18ZM3 12h18M12 3c2.5 2.6 3.5 5.6 3.5 9s-1 6.4-3.5 9M12 3c-2.5 2.6-3.5 5.6-3.5 9s1 6.4 3.5 9";

export type CertData = {
  fullName: string;
  courseTitle: string;
  duration: string;
  modality: string;
  finalScore: number;
  issuedAt: Date;
  code: string;
  /** Dirección completa de verificación (https://…/certificados/CÓDIGO): va en el texto y en el código QR */
  verifyUrl: string;
  /** Sitio y correo de DIARIA, impresos dentro del marco */
  site: string;
  email: string;
  preview?: boolean;
};

const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
export const fechaLarga = (d: Date) => `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`;

/** Las fuentes estándar del PDF no tienen todos los caracteres: se reemplazan los que no se pueden escribir. */
export function safe(font: PDFFont, text: string) {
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
export function wrap(font: PDFFont, text: string, size: number, width: number) {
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

  // marco: franja lateral y doble filete
  page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: rgb(1, 1, 1) });
  page.drawRectangle({ x: 0, y: 0, width: 22, height: H, color: NAVY });
  page.drawRectangle({ x: 22, y: 0, width: 7, height: H, color: SAGE });
  page.drawRectangle({ x: 44, y: 22, width: W - 66, height: H - 44, borderColor: BRAND, borderWidth: 3.2 });
  page.drawRectangle({ x: 52, y: 30, width: W - 82, height: H - 60, borderColor: SAGE, borderWidth: 0.9 });

  // logo: cuatro bloques, uno con calendario
  const lx = 74, ly = H - 98, s = 17, g = 4;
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
  page.drawText("CAPACITACIÓN DOCENTE", { x: lx + 2 * s + g + 12, y: ly + 1, size: 7.5, font: sans, color: TEXTO });

  // bloques de la marca, arriba a la derecha
  const bx = W - 74 - 2 * s - g, by = ly;
  page.drawRectangle({ x: bx, y: by + s + g, width: s, height: s, color: MINT });
  page.drawRectangle({ x: bx + s + g, y: by + s + g, width: s, height: s, color: SAGE });
  page.drawRectangle({ x: bx, y: by, width: s, height: s, color: SAGE });
  page.drawRectangle({ x: bx + s + g, y: by, width: s, height: s, color: MINT });

  center("CERTIFICADO DE APROBACIÓN", H - 140, sansB, 13, BRAND, 2.2);
  center("Se certifica que", H - 176, sans, 12, TEXTO);

  // nombre
  let nameSize = 34;
  const name = safe(sansB, c.fullName);
  while (sansB.widthOfTextAtSize(name, nameSize) > W - 200 && nameSize > 20) nameSize -= 1;
  center(name, H - 220, sansB, nameSize, NAVY);
  page.drawLine({ start: { x: W / 2 - 170, y: H - 232 }, end: { x: W / 2 + 170, y: H - 232 }, thickness: 0.8, color: SAGE });

  center("aprobó el curso de formación continua", H - 258, sans, 12, TEXTO);

  // nombre del curso dentro del recuadro verde (regla de identidad)
  const tSize = 20;
  const tLines = wrap(serifB, safe(serifB, c.courseTitle), tSize, W - 260);
  const boxH = tLines.length * 26 + 22;
  const boxTop = H - 272;
  page.drawRectangle({ x: 110, y: boxTop - boxH, width: W - 220, height: boxH, color: TITULO });
  tLines.forEach((l, i) => center(l, boxTop - 30 - i * 26, serifB, tSize, rgb(1, 1, 1)));

  // datos del curso en tres columnas (sin la nota: alcanza con que la evaluación final esté aprobada)
  const datos: [string, string][] = [
    ["CARGA HORARIA", c.duration],
    ["MODALIDAD", c.modality],
    ["EVALUACIÓN FINAL", "Aprobada"],
  ];
  const colW = (W - 220) / 3;
  const dy = boxTop - boxH - 24;
  datos.forEach(([rotulo, valor], i) => {
    const cx = 110 + colW * i + colW / 2;
    const r = safe(sansB, rotulo), v = safe(sans, valor);
    page.drawText(r, { x: cx - sansB.widthOfTextAtSize(r, 8) / 2, y: dy, size: 8, font: sansB, color: BRAND });
    page.drawText(v, { x: cx - sans.widthOfTextAtSize(v, 11.5) / 2, y: dy - 16, size: 11.5, font: sans, color: NAVY });
    if (i) page.drawLine({ start: { x: 110 + colW * i, y: dy - 20 }, end: { x: 110 + colW * i, y: dy + 9 }, thickness: 0.8, color: SAGE });
  });

  // firma (imagen del trazo) y puesto
  const fy = 124;
  const firma = await pdf.embedPng(Buffer.from(FIRMA_PNG_BASE64, "base64"));
  const fh = 80;
  const fw = (firma.width / firma.height) * fh;
  page.drawImage(firma, { x: 225 - fw / 2, y: fy + 2, width: fw, height: fh });
  page.drawLine({ start: { x: 120, y: fy }, end: { x: 330, y: fy }, thickness: 0.8, color: NAVY });
  const firmante = "Prof. Mg. Javier Alberici";
  page.drawText(firmante, { x: 225 - sansB.widthOfTextAtSize(firmante, 11) / 2, y: fy - 15, size: 11, font: sansB, color: NAVY });
  const puesto = safe(sans, "Director académico");
  page.drawText(puesto, { x: 225 - sans.widthOfTextAtSize(puesto, 9.5) / 2, y: fy - 29, size: 9.5, font: sans, color: TEXTO });

  // verificación: fecha, código, dirección y código QR
  const qr = QRCode.create(c.verifyUrl, { errorCorrectionLevel: "M" });
  const n = qr.modules.size;
  const qs = 74;
  const cell = qs / n;
  const qx = W - 74 - qs;
  const qy = fy - 40;
  for (let r = 0; r < n; r++)
    for (let k = 0; k < n; k++)
      if (qr.modules.get(r, k)) page.drawRectangle({ x: qx + k * cell, y: qy + qs - (r + 1) * cell, width: cell + 0.05, height: cell + 0.05, color: NAVY });
  const tx = qx - 14;
  const right = (t: string, y: number, font: PDFFont, size: number, color = NAVY) => {
    const v = safe(font, t);
    page.drawText(v, { x: tx - font.widthOfTextAtSize(v, size), y, size, font, color });
  };
  right(`Emitido el ${fechaLarga(c.issuedAt)}`, fy + 12, sans, 10.5);
  right(`Código de verificación: ${c.code}`, fy - 3, sansB, 9.5, BRAND);
  right("Verificalo escaneando el código QR o en", fy - 17, sans, 8, TEXTO);
  right(c.verifyUrl.replace(/^https?:\/\//, ""), fy - 28, sans, 8, TEXTO);

  // datos de DIARIA y aviso legal (una sola línea), dentro del marco
  const pie: [string, string, boolean][] = [
    [ICONO_WEB, c.site.replace(/^https?:\/\//, ""), false],
    [ICONO_CORREO, c.email, false],
    [ICONO_INSTAGRAM, INSTAGRAM, false],
    [ICONO_LINKEDIN, LINKEDIN_NOMBRE, true],
  ];
  const ps = 8.5, ic = 9.5, sep = 16;
  const textos = pie.map(([, t]) => safe(sansB, t));
  const anchoPie = textos.reduce((a, t) => a + ic + 4 + sansB.widthOfTextAtSize(t, ps), 0) + sep * (pie.length - 1);
  let px = (W - anchoPie) / 2;
  pie.forEach(([icono, , relleno], i) => {
    const esc = ic / 24;
    page.drawSvgPath(icono, {
      x: px,
      y: 52 + ic - 1.5,
      scale: esc,
      ...(relleno ? { color: BRAND } : { borderColor: BRAND, borderWidth: 2.2 }),
    });
    // punto del ícono de Instagram
    if (icono === ICONO_INSTAGRAM) page.drawCircle({ x: px + 17.5 * esc, y: 52 + ic - 1.5 - 6.5 * esc, size: 1.3 * esc, color: BRAND });
    px += ic + 4;
    page.drawText(textos[i], { x: px, y: 52, size: ps, font: sansB, color: NAVY });
    px += sansB.widthOfTextAtSize(textos[i], ps) + sep;
  });
  const legal = "Formación continua. No conduce a título de grado ni de posgrado oficial (Leyes N° 26.206 y 24.521).";
  let ls = 7;
  while (sans.widthOfTextAtSize(legal, ls) > W - 140 && ls > 5) ls -= 0.25;
  center(legal, 40, sans, ls, TEXTO);

  if (c.preview) {
    page.drawText("VISTA PREVIA", { x: 230, y: 170, size: 80, font: sansB, color: rgb(0.85, 0.2, 0.2), opacity: 0.13, rotate: degrees(22) });
  }
  return pdf.save();
}
