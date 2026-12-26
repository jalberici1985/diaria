"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

// El carrito solo guarda qué cursos eligió la persona. Los precios los calcula el servidor.
type Cart = {
  slugs: string[];
  bump: number;
  add: (s: string) => void;
  remove: (s: string) => void;
  clear: () => void;
};

const CartContext = createContext<Cart | null>(null);
const KEY = "diaria_carrito";
/** Código de descuento guardado en el navegador (lo aplica el carrito). */
export const CODIGO_KEY = "diaria_codigo";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>([]);
  // Sube cada vez que se agrega un curso: el ícono del carrito lo usa para animarse.
  const [bump, setBump] = useState(0);

  useEffect(() => {
    let next: string[] = [];
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(saved)) next = saved.filter((s) => typeof s === "string");
    } catch {}
    // Enlace del correo de repesca: /carrito?cursos=slug1,slug2 vuelve a cargar los cursos (el servidor valida cuáles existen)
    const url = new URL(window.location.href);
    const pedidos = (url.searchParams.get("cursos") || "").split(",").filter((s) => /^[a-z0-9-]{1,80}$/.test(s));
    if (pedidos.length) {
      next = [...new Set([...next, ...pedidos])];
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {}
      url.searchParams.delete("cursos");
      window.history.replaceState(null, "", url.pathname + url.search);
    }
    // Enlace de difusión: cualquier página con ?codigo=DIARIA30 deja el código guardado para el carrito
    const codigo = (url.searchParams.get("codigo") || "").trim().toUpperCase();
    if (/^[A-Z0-9-]{3,40}$/.test(codigo)) {
      try {
        localStorage.setItem(CODIGO_KEY, codigo);
      } catch {}
      url.searchParams.delete("codigo");
      window.history.replaceState(null, "", url.pathname + url.search);
    }
    setSlugs(next);
  }, []);

  const persist = useCallback((next: string[]) => {
    setSlugs(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
  }, []);

  // actualización con el estado previo: se pueden agregar varios seguidos (el combo suma curso y guía de una vez)
  const add = useCallback((s: string) => {
    setSlugs((prev) => {
      if (prev.includes(s)) return prev;
      const next = [...prev, s];
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
    setBump((b) => b + 1);
  }, []);
  const remove = useCallback((s: string) => persist(slugs.filter((x) => x !== s)), [slugs, persist]);
  const clear = useCallback(() => persist([]), [persist]);

  return <CartContext.Provider value={{ slugs, bump, add, remove, clear }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart fuera de CartProvider");
  return c;
}
