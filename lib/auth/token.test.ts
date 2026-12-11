import { describe, expect, it } from "vitest";
import { certificateCode, checkPassword, createToken, hashPassword, hashToken, newAccessToken, readToken } from "./token";

const SECRET = "x".repeat(40);

describe("contraseña", () => {
  it("acepta la correcta y rechaza otra", () => {
    const h = hashPassword("una frase larga de prueba");
    expect(checkPassword("una frase larga de prueba", h)).toBe(true);
    expect(checkPassword("otra", h)).toBe(false);
    expect(checkPassword("algo", "mal-formato")).toBe(false);
  });
});

describe("token de sesión", () => {
  it("se lee con el mismo secreto", () => {
    const p = readToken(createToken({ uid: 7, role: "student" }, SECRET, 60), SECRET);
    expect(p?.uid).toBe(7);
    expect(p?.role).toBe("student");
  });
  it("se rechaza con otro secreto, alterado o vencido", () => {
    const t = createToken({ uid: 1, role: "admin" }, SECRET, 60);
    expect(readToken(t, "y".repeat(40))).toBeNull();
    expect(readToken(t.replace(/^./, "A"), SECRET)).toBeNull();
    expect(readToken(t, SECRET, Date.now() + 61_000)).toBeNull();
    expect(readToken(undefined, SECRET)).toBeNull();
  });
});

describe("códigos", () => {
  it("el enlace de acceso se guarda como hash", () => {
    const { token, hash } = newAccessToken();
    expect(token.length).toBeGreaterThan(20);
    expect(hashToken(token)).toBe(hash);
    expect(hash).not.toContain(token);
  });
  it("código de certificado con formato legible", () => {
    expect(certificateCode()).toMatch(/^DIA-[A-Z2-9]{4}-[A-Z2-9]{4}$/);
  });
});
