"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";
import QtyStepper from "./QtyStepper";

export default function AddToCart({ slug, name, compact = false }: { slug: string; name: string; compact?: boolean }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 4000);
    return () => clearTimeout(t);
  }, [added]);

  const onAdd = () => {
    add(slug, compact ? 1 : qty);
    setAdded(true);
    setQty(1);
  };

  const button = (
    <button
      type="button"
      onClick={onAdd}
      className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-leaf px-7 text-[0.8125rem] uppercase tracking-[0.18em] text-earth transition-colors duration-300 hover:bg-earth hover:text-white"
    >
      Add to cart
      <span className="sr-only">: {name}</span>
    </button>
  );

  return (
    <div>
      {compact ? (
        button
      ) : (
        <div className="flex flex-wrap items-center gap-3">
          <QtyStepper value={qty} onChange={setQty} label={`Quantity of ${name}`} />
          {button}
        </div>
      )}
      <p aria-live="polite" className="mt-3 min-h-6 text-[0.95rem]">
        {added && (
          <>
            Added to your cart.{" "}
            <Link href="/store/cart" className="text-leaf-deep underline underline-offset-4">
              View cart
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
