import { NextResponse } from "next/server";
import Stripe from "stripe";
import { CURRENCY, SHIP_COUNTRIES, getProduct } from "@/content/products";

const MAX_QTY = 10;

/**
 * Creates a Stripe Checkout session from the cart.
 * Only slugs and quantities come from the browser; names and prices come from the catalogue.
 */
export async function POST(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    return NextResponse.json({ error: "Checkout isn’t set up yet. Please contact us to order." }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const raw = (body as { items?: unknown })?.items;
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 20) {
    return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
  }

  // Merge duplicates and validate against the catalogue.
  const qty = new Map<string, number>();
  for (const it of raw) {
    const slug = (it as { slug?: unknown })?.slug;
    const n = Number((it as { qty?: unknown })?.qty);
    if (typeof slug !== "string" || !getProduct(slug) || !Number.isInteger(n) || n < 1) {
      return NextResponse.json({ error: "Your cart has an item we couldn’t find. Please refresh and try again." }, { status: 400 });
    }
    qty.set(slug, Math.min(MAX_QTY, (qty.get(slug) ?? 0) + n));
  }

  const origin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || new URL(req.url).origin;
  // Stripe can only show product photos from a public https address.
  const publicImages = origin.startsWith("https://");
  const lines = [...qty].map(([slug, n]) => ({ product: getProduct(slug)!, n }));
  const needsShipping = lines.some((l) => l.product.kind === "physical");

  const stripe = new Stripe(key);
  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lines.map(({ product, n }) => ({
        quantity: n,
        price_data: {
          currency: CURRENCY,
          unit_amount: product.price,
          product_data: {
            name: product.name,
            description: product.tagline,
            images: publicImages ? [`${origin}${product.images[0].src}`] : undefined,
            metadata: { slug: product.slug, kind: product.kind },
          },
        },
      })),
      ...(needsShipping && {
        shipping_address_collection: { allowed_countries: [...SHIP_COUNTRIES] },
        shipping_options: [
          {
            shipping_rate_data: {
              type: "fixed_amount",
              display_name: "Free shipping",
              fixed_amount: { amount: 0, currency: CURRENCY },
            },
          },
        ],
        phone_number_collection: { enabled: true },
      }),
      billing_address_collection: "auto",
      metadata: { items: lines.map(({ product, n }) => `${product.slug}x${n}`).join(",") },
      success_url: `${origin}/store/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/store/cart`,
    });
    if (!session.url) throw new Error("No session URL");
    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout failed:", err);
    return NextResponse.json({ error: "We couldn’t start checkout. Please try again in a moment." }, { status: 502 });
  }
}
