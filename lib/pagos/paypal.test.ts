import { describe, expect, it } from "vitest";
import { codigoDeLaOrden, cuerpoOrdenPayPal, itemsEnDolares, pagoPayPalConfirmaOrden, pagoPayPalRechazado, type OrdenPayPal } from "./paypal";

const tres = [
  { id: "a", title: "A", price: 15 },
  { id: "b", title: "B", price: 15 },
  { id: "c", title: "C", price: 15 },
];

const cobrada = (code: string, value: string, currency = "USD", estado = "COMPLETED"): OrdenPayPal => ({
  id: "5O190127TN364715T",
  status: "COMPLETED",
  purchase_units: [
    {
      reference_id: code,
      custom_id: code,
      amount: { currency_code: currency, value },
      payments: { captures: [{ id: "3C679366HH908993F", status: estado, amount: { currency_code: currency, value } }] },
    },
  ],
});

describe("PayPal", () => {
  it("reparte el descuento en centavos sin perder ni sumar", () => {
    const r = itemsEnDolares(tres, 40.5); // 3 × 15 con 10 % de descuento
    const suma = r.reduce((a, i) => a + Math.round(Number(i.unit_amount.value) * 100), 0);
    expect(suma).toBe(4050);
    expect(r.every((i) => i.unit_amount.currency_code === "USD" && i.quantity === "1")).toBe(true);
  });

  it("arma la orden con nuestro código, el total en dólares y el regreso al sitio", () => {
    const p = cuerpoOrdenPayPal({ code: "COM-AAAA-BBBB", items: tres, total: 40.5 }, "https://www.diariacapacitacion.com.ar");
    const u = p.purchase_units[0];
    expect(u.custom_id).toBe("COM-AAAA-BBBB");
    expect(u.invoice_id).toBe("COM-AAAA-BBBB");
    expect(u.amount).toEqual({ currency_code: "USD", value: "40.50", breakdown: { item_total: { currency_code: "USD", value: "40.50" } } });
    expect(p.payment_source.paypal.experience_context.return_url).toBe("https://www.diariacapacitacion.com.ar/pago?orden=COM-AAAA-BBBB");
    expect(p.payment_source.paypal.experience_context.shipping_preference).toBe("NO_SHIPPING");
  });

  it("confirma solo un cobro completo, en dólares, por el total y con nuestro código", () => {
    const orden = { code: "COM-AAAA-BBBB", total: 40.5 };
    expect(pagoPayPalConfirmaOrden(cobrada("COM-AAAA-BBBB", "40.50"), orden)).toBe(true);
    expect(pagoPayPalConfirmaOrden(cobrada("COM-AAAA-BBBB", "40.49"), orden)).toBe(false);
    expect(pagoPayPalConfirmaOrden(cobrada("COM-AAAA-BBBB", "40.50", "EUR"), orden)).toBe(false);
    expect(pagoPayPalConfirmaOrden(cobrada("COM-OTRA-ORDN", "40.50"), orden)).toBe(false);
    expect(pagoPayPalConfirmaOrden(cobrada("COM-AAAA-BBBB", "40.50", "USD", "PENDING"), orden)).toBe(false);
    expect(pagoPayPalConfirmaOrden({ ...cobrada("COM-AAAA-BBBB", "40.50"), status: "APPROVED" }, orden)).toBe(false);
  });

  it("reconoce el código y los cobros rechazados", () => {
    expect(codigoDeLaOrden(cobrada("COM-AAAA-BBBB", "15.00"))).toBe("COM-AAAA-BBBB");
    expect(pagoPayPalRechazado(cobrada("COM-AAAA-BBBB", "15.00", "USD", "DECLINED"))).toBe(true);
    expect(pagoPayPalRechazado({ id: "x", status: "VOIDED" })).toBe(true);
    expect(pagoPayPalRechazado(cobrada("COM-AAAA-BBBB", "15.00"))).toBe(false);
  });
});
