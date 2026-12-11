import { describe, expect, it } from "vitest";
import { checkPassword, createToken, hashPassword, readToken } from "./token";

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
    expect(readToken(createToken("admin", SECRET, 60), SECRET)?.role).toBe("admin");
  });
  it("se rechaza con otro secreto, alterado o vencido", () => {
    const t = createToken("admin", SECRET, 60);
    expect(readToken(t, "y".repeat(40))).toBeNull();
    expect(readToken(t.replace(/^./, "A"), SECRET)).toBeNull();
    expect(readToken(t, SECRET, Date.now() + 61_000)).toBeNull();
    expect(readToken(undefined, SECRET)).toBeNull();
  });
});
