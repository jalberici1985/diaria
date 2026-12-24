import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

// Caracteres que la fuente estándar del PDF puede escribir (WinAnsi): el resto se reemplaza.
const limpiar = (s: string) =>
  s
    .normalize("NFC")
    .replace(/[^\x20-\x7E\u00A0-\u00FF·–—‘’“”…]/g, "?")
    .slice(0, 160);

/**
 * PDF de la guía con la licencia de uso personal en el pie de cada página (menos la portada):
 * nombre, correo y código de compra, en el lugar que el archivo base deja libre.
 */
export async function guiaConLicencia(archivo: string, d: { nombre: string; correo: string; codigo: string }) {
  const base = await readFile(path.join(process.cwd(), "contenido", "guias", path.basename(archivo)));
  const pdf = await PDFDocument.load(base);
  const fuente = await pdf.embedFont(StandardFonts.Helvetica);
  const texto = limpiar(`Licencia de uso personal: ${d.nombre} · ${d.correo} · ${d.codigo}`);
  const tam = 5.3;
  const ancho = fuente.widthOfTextAtSize(texto, tam);
  pdf.getPages().forEach((p, i) => {
    if (i === 0) return;
    const { width } = p.getSize();
    p.drawText(texto, { x: (width - ancho) / 2, y: 15.6, size: tam, font: fuente, color: rgb(0.42, 0.48, 0.45) });
  });
  pdf.setTitle(`Guías DIARIA · ${path.basename(archivo, ".pdf")}`);
  pdf.setAuthor("DIARIA Capacitación");
  pdf.setSubject(texto);
  pdf.setKeywords([d.codigo]);
  return pdf.save();
}
