"use client";
import { useEffect } from "react";
import { useCart } from "@/components/CartProvider";

/** Con la compra confirmada, vacía el carrito de este navegador. */
export default function VaciarCarrito() {
  const { clear } = useCart();
  useEffect(() => clear(), [clear]);
  return null;
}
