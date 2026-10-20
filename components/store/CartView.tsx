"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartProvider";
import QtyStepper from "./QtyStepper";
import ProductPhoto from "./ProductPhoto";
import Button from "@/components/ui/Button";
import { formatPrice, getProduct } from "@/content/products";

export default function CartView() {
  const { lines, subtotal, ready, setQty, remove } = useCart();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const items = lines.flatMap((l) => {
    const p = getProduct(l.slug);
    return p ? [{ ...l, p }] : [];
  });
  const physical = items.some((i) => i.p.kind === "physical");
  const digital = items.some((i) => i.p.kind === "digital");

  const checkout = async () => {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: lines }),
      });
      const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error || "We couldn’t start checkout. Please try again.");
      window.location.assign(data.url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "We couldn’t start checkout. Please try again.");
      setBusy(false);
    }
  };

  if (!ready) return <div className="min-h-[40vh]" aria-busy="true" />;

  if (!items.length) {
    return (
      <div className="rounded-sm bg-mist px-6 py-16 text-center md:py-24">
        <h2 className="h-lg uppercase">Your cart is empty</h2>
        <p className="mx-auto mt-3 max-w-md text-earth/70">Our detox kits and Kate’s book are waiting in the store.</p>
        <div className="mt-8 flex justify-center">
          <Button href="/store">Browse the store</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7">
        <h2 className="sr-only">Items</h2>
        <ul className="border-t border-earth/15">
          {items.map(({ slug, qty, p }) => (
            <li key={slug} className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-earth/15 py-5 sm:grid-cols-[7rem_1fr_auto] sm:gap-6">
              <Link href={`/store/${slug}`} className="relative block aspect-[4/5] overflow-hidden rounded-sm bg-sand" tabIndex={-1} aria-hidden>
                <ProductPhoto image={p.images[0]} alt="" sizes="112px" />
              </Link>
              <div className="min-w-0">
                <Link href={`/store/${slug}`} className="text-[1.15rem] uppercase leading-snug tracking-[0.02em] hover:text-leaf-deep">
                  {p.name}
                </Link>
                <p className="mt-1 text-[0.95rem] text-earth/65">
                  {p.kind === "digital" ? "Digital · instant access" : "Free shipping in Australia"}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <QtyStepper size="sm" value={qty} onChange={(n) => setQty(slug, n)} label={`Quantity of ${p.name}`} />
                  <button
                    type="button"
                    onClick={() => remove(slug)}
                    className="inline-flex min-h-11 items-center px-2 text-eyebrow uppercase tracking-[0.16em] text-earth/65 underline underline-offset-4 hover:text-earth"
                  >
                    Remove<span className="sr-only"> {p.name}</span>
                  </button>
                </div>
              </div>
              <p className="col-start-2 text-[1.1rem] tabular-nums sm:col-start-3 sm:text-right">{formatPrice(p.price * qty)}</p>
            </li>
          ))}
        </ul>
        <Link href="/store" className="mt-5 inline-flex min-h-11 items-center gap-2 text-eyebrow uppercase tracking-[0.18em] hover:text-leaf-deep">
          <svg aria-hidden width="16" height="10" viewBox="0 0 18 10" fill="none"><path d="M18 5H2m0 0 4-4M2 5l4 4" stroke="currentColor" strokeWidth="1.3" /></svg>
          Keep shopping
        </Link>
      </div>

      <aside className="lg:col-span-5 lg:col-start-8">
        <div className="rounded-sm bg-earth p-6 text-white md:p-8 lg:sticky lg:top-28" data-dark>
          <h2 className="text-eyebrow uppercase tracking-[0.2em] text-leaf">Order summary</h2>
          <dl className="mt-4 border-t border-white/15">
            <div className="flex justify-between gap-6 border-b border-white/15 py-3.5">
              <dt className="text-white/75">Subtotal</dt>
              <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
            </div>
            {physical && (
              <div className="flex justify-between gap-6 border-b border-white/15 py-3.5">
                <dt className="text-white/75">Shipping</dt>
                <dd>Free · Australia</dd>
              </div>
            )}
            <div className="flex items-baseline justify-between gap-6 py-4">
              <dt className="uppercase tracking-[0.12em]">Total</dt>
              <dd className="text-[1.6rem] tabular-nums">
                {formatPrice(subtotal)} <span className="text-sm text-white/70">AUD</span>
              </dd>
            </div>
          </dl>
          <button
            type="button"
            onClick={checkout}
            disabled={busy}
            className="mt-2 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-leaf px-6 text-[0.8125rem] uppercase tracking-[0.18em] text-earth transition-colors duration-300 hover:bg-white disabled:cursor-wait disabled:opacity-70"
          >
            {busy ? "Opening secure checkout…" : "Checkout"}
          </button>
          <p role="alert" className="mt-3 min-h-0 text-[0.95rem] text-[#ffb4a8] empty:hidden">
            {error}
          </p>
          <p className="mt-4 text-[0.9rem] leading-snug text-white/70">
            Secure card payment by Stripe.{physical && " You’ll add your delivery address at checkout."}
            {digital && " Your digital access link appears as soon as payment is complete."}
          </p>
        </div>
      </aside>
    </div>
  );
}
