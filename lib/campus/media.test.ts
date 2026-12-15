import { describe, expect, it } from "vitest";
import { mediaKind } from "./media";

describe("enlaces de videos y podcasts", () => {
  it("acepta YouTube, Vimeo, Google Drive y audio", () => {
    expect(mediaKind("https://www.youtube.com/watch?v=dQw4w9WgXcQ")).toEqual({
      type: "iframe",
      src: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
      ratio: "video",
    });
    expect(mediaKind("https://youtu.be/dQw4w9WgXcQ?si=x")?.type).toBe("iframe");
    expect(mediaKind("https://vimeo.com/123456")).toMatchObject({ src: "https://player.vimeo.com/video/123456" });
    expect(mediaKind("https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/view?usp=sharing")).toMatchObject({
      src: "https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/preview",
    });
    expect(mediaKind("https://example.com/podcast/m2.mp3")).toEqual({ type: "audio", src: "https://example.com/podcast/m2.mp3" });
  });
  it("acepta archivos propios en /medios", () => {
    expect(mediaKind("/medios/claude-m1.mp4")).toEqual({
      type: "video",
      src: "/medios/claude-m1.mp4",
      poster: "/medios/claude-m1.jpg",
      subtitulos: "/medios/claude-m1.vtt",
    });
    expect(mediaKind("/medios/claude-m2.mp3")).toEqual({ type: "audio", src: "/medios/claude-m2.mp3" });
    expect(mediaKind("/medios/../secreto.mp4")).toBeNull();
    expect(mediaKind("/otra/carpeta.mp4")).toBeNull();
  });
  it("rechaza otros enlaces", () => {
    expect(mediaKind("http://youtu.be/dQw4w9WgXcQ")).toBeNull();
    expect(mediaKind("https://notebooklm.google.com/notebook/abc")).toBeNull();
    expect(mediaKind("javascript:alert(1)")).toBeNull();
    expect(mediaKind("no es un enlace")).toBeNull();
  });
});
