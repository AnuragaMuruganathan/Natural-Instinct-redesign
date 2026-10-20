"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct } from "@/content/products";

export type CartLine = { slug: string; qty: number };

export const MAX_QTY = 10;
const KEY = "nih-cart-v1";

type Cart = {
  lines: CartLine[];
  /** Total number of items (for the header badge). */
  count: number;
  /** AUD cents, from the catalogue. */
  subtotal: number;
  /** False until the saved cart has been read, so the UI doesn't flash "empty". */
  ready: boolean;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const CartContext = createContext<Cart | null>(null);

const clamp = (n: number) => Math.max(1, Math.min(MAX_QTY, Math.round(n) || 1));

/** Drops unknown products and bad quantities (e.g. from an old saved cart). */
function sanitize(raw: unknown): CartLine[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((l): l is CartLine => !!l && typeof l.slug === "string" && typeof l.qty === "number" && !!getProduct(l.slug))
    .map((l) => ({ slug: l.slug, qty: clamp(l.qty) }));
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setLines(sanitize(JSON.parse(localStorage.getItem(KEY) ?? "[]")));
    } catch {
      // Storage blocked or corrupt: start empty.
    }
    setReady(true);
    // Keep tabs in sync.
    const onStorage = (e: StorageEvent) => {
      if (e.key !== KEY) return;
      try {
        setLines(sanitize(JSON.parse(e.newValue ?? "[]")));
      } catch {}
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {}
  }, [lines, ready]);

  const add = useCallback((slug: string, qty = 1) => {
    if (!getProduct(slug)) return;
    setLines((cur) => {
      const found = cur.find((l) => l.slug === slug);
      return found ? cur.map((l) => (l.slug === slug ? { ...l, qty: clamp(l.qty + qty) } : l)) : [...cur, { slug, qty: clamp(qty) }];
    });
  }, []);
  const setQty = useCallback((slug: string, qty: number) => {
    setLines((cur) => cur.map((l) => (l.slug === slug ? { ...l, qty: clamp(qty) } : l)));
  }, []);
  const remove = useCallback((slug: string) => setLines((cur) => cur.filter((l) => l.slug !== slug)), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<Cart>(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((n, l) => n + (getProduct(l.slug)?.price ?? 0) * l.qty, 0);
    return { lines, count, subtotal, ready, add, setQty, remove, clear };
  }, [lines, ready, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): Cart {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
