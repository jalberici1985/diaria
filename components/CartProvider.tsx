"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

// El carrito solo guarda qué cursos eligió la persona. Los precios los calcula el servidor.
type Cart = { slugs: string[]; add: (s: string) => void; remove: (s: string) => void; clear: () => void };

const CartContext = createContext<Cart | null>(null);
const KEY = "diaria_carrito";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(saved)) setSlugs(saved.filter((s) => typeof s === "string"));
    } catch {}
  }, []);

  const persist = useCallback((next: string[]) => {
    setSlugs(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
  }, []);

  const add = useCallback((s: string) => persist(slugs.includes(s) ? slugs : [...slugs, s]), [slugs, persist]);
  const remove = useCallback((s: string) => persist(slugs.filter((x) => x !== s)), [slugs, persist]);
  const clear = useCallback(() => persist([]), [persist]);

  return <CartContext.Provider value={{ slugs, add, remove, clear }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart fuera de CartProvider");
  return c;
}
