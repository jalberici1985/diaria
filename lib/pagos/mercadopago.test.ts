import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { cuerpoPreferencia, firmaValida, itemsConDescuento, pagoConfirmaOrden } from "./mercadopago";

describe("Mercado Pago", () => {
  it("reparte el descuento sin perder ni sumar pesos", () => {
    const items = [
      { id: "a", title: "A", price: 25000 },
      { id: "b", title: "B", price: 25000 },
      { id: "c", title: "C", price: 25000 },
    ];
    const r = itemsConDescuento(items, 67500);
    expect(r.reduce((a, i) => a + i.unit_price, 0)).toBe(67500);
    expect(r.every((i) => i.currency_id === "ARS" && i.quantity === 1)).toBe(true);
    const raro = itemsConDescuento(items, 67499);
    expect(raro.reduce((a, i) => a + i.unit_price, 0)).toBe(67499);
  });

  it("arma la preferencia con la orden como referencia y el aviso al webhook", () => {
    const p = cuerpoPreferencia(
      { code: "COM-AAAA-BBBB", name: "Ana", email: "ana@example.com", items: [{ id: "a", title: "A", price: 25000 }], total: 25000 },
      "https://www.diariacapacitacion.com.ar",
    );
    expect(p.external_reference).toBe("COM-AAAA-BBBB");
    expect(p.back_urls.success).toBe("https://www.diariacapacitacion.com.ar/pago?orden=COM-AAAA-BBBB");
    expect(p.notification_url).toBe("https://www.diariacapacitacion.com.ar/api/mercadopago/webhook?source_news=webhooks");
  });

  it("acepta solo notificaciones con la firma correcta", () => {
    const secret = "secreto-de-prueba";
    const ts = "1704908010";
    const v1 = createHmac("sha256", secret).update(`id:123456;request-id:req-1;ts:${ts};`).digest("hex");
    expect(firmaValida(`ts=${ts},v1=${v1}`, "req-1", "123456", secret)).toBe(true);
    expect(firmaValida(`ts=${ts},v1=${v1}`, "req-1", "999999", secret)).toBe(false);
    expect(firmaValida(`ts=${ts},v1=${v1}`, "req-1", "123456", "otra")).toBe(false);
    expect(firmaValida(null, "req-1", "123456", secret)).toBe(false);
  });

  it("confirma la orden solo con pago aprobado, en pesos y por el total exacto", () => {
    const ok = { id: 1, status: "approved", transaction_amount: 67500, currency_id: "ARS", external_reference: "COM-AAAA-BBBB" };
    const orden = { code: "COM-AAAA-BBBB", total: 67500 };
    expect(pagoConfirmaOrden(ok, orden)).toBe(true);
    expect(pagoConfirmaOrden({ ...ok, status: "pending" }, orden)).toBe(false);
    expect(pagoConfirmaOrden({ ...ok, transaction_amount: 100 }, orden)).toBe(false);
    expect(pagoConfirmaOrden({ ...ok, currency_id: "USD" }, orden)).toBe(false);
    expect(pagoConfirmaOrden({ ...ok, external_reference: "COM-OTRA-XXXX" }, orden)).toBe(false);
  });
});
