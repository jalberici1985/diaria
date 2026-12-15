// Enlaces de videos y podcasts aceptados en el campus. Funciones puras (se prueban con vitest).

export type MediaEmbed =
  | { type: "iframe"; src: string; ratio: "video" | "audio" }
  | { type: "audio"; src: string }
  | { type: "video"; src: string; poster?: string; subtitulos?: string };

/** Archivos propios del sitio, en public/medios (videos con su portada .jpg y sus subtítulos .vtt del mismo nombre). */
const PROPIO = /^\/medios\/[\w-]+\.(mp4|mp3|m4a)$/;

/** Convierte un enlace en su forma para insertar: YouTube (sin cookies), Vimeo, Google Drive, archivo de audio o archivo propio en /medios. */
export function mediaKind(url: string): MediaEmbed | null {
  const t = url.trim();
  if (PROPIO.test(t))
    return t.endsWith(".mp4")
      ? { type: "video", src: t, poster: t.replace(/\.mp4$/, ".jpg"), subtitulos: t.replace(/\.mp4$/, ".vtt") }
      : { type: "audio", src: t };
  let u: URL;
  try {
    u = new URL(url.trim());
  } catch {
    return null;
  }
  if (u.protocol !== "https:") return null;
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return { type: "iframe", src: `https://www.youtube-nocookie.com/embed/${yt[1]}`, ratio: "video" };
  const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm) return { type: "iframe", src: `https://player.vimeo.com/video/${vm[1]}`, ratio: "video" };
  const gd = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]{20,})/);
  if (gd) return { type: "iframe", src: `https://drive.google.com/file/d/${gd[1]}/preview`, ratio: "video" };
  if (/\.(mp3|m4a|wav|ogg)$/i.test(u.pathname)) return { type: "audio", src: u.toString() };
  return null;
}
