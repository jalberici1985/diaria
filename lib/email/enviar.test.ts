import { afterEach, describe, expect, it, vi } from "vitest";
vi.mock("server-only", () => ({}));
import { enviarCorreo } from "./enviar";

const correo = { to: "ana@example.com", subject: "Hola", text: "t", html: "<p>h</p>", idempotencia: "orden-COM-1" };

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("envío con Resend", () => {
  it("sin RESEND_API_KEY no envía nada", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const f = vi.fn();
    vi.stubGlobal("fetch", f);
    expect(await enviarCorreo(correo)).toBe(false);
    expect(f).not.toHaveBeenCalled();
  });
  it("envía con remitente, respuesta a contacto@ y clave de idempotencia", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_prueba");
    const f = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", f);
    expect(await enviarCorreo(correo)).toBe(true);
    const [url, init] = f.mock.calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    expect(init.headers["Idempotency-Key"]).toBe("orden-COM-1");
    const body = JSON.parse(init.body);
    expect(body.to).toEqual(["ana@example.com"]);
    expect(body.reply_to).toBe("contacto@diariacapacitacion.com.ar");
    expect(body.from).toContain("@diariacapacitacion.com.ar");
  });
  it("si Resend rechaza, devuelve false sin lanzar error", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_prueba");
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("mal", { status: 422 })));
    expect(await enviarCorreo(correo)).toBe(false);
  });
});
