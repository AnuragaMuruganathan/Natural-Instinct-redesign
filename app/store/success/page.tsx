import type { Metadata } from "next";
import Stripe from "stripe";
import Button from "@/components/ui/Button";
import ClearCart from "@/components/store/ClearCart";
import { formatPrice } from "@/content/products";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Thank you for your order",
  robots: { index: false },
};

// Reads the Stripe session on every request.
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ session_id?: string }> };

async function getOrder(id: string | undefined) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key || !id || !/^cs_[A-Za-z0-9_]+$/.test(id)) return null;
  try {
    const session = await new Stripe(key).checkout.sessions.retrieve(id, { expand: ["line_items.data.price.product"] });
    if (session.payment_status !== "paid") return null;
    const items = (session.line_items?.data ?? []).map((li) => {
      const product = li.price?.product as Stripe.Product | undefined;
      return { name: li.description ?? product?.name ?? "Item", qty: li.quantity ?? 1, total: li.amount_total, kind: product?.metadata?.kind };
    });
    return { email: session.customer_details?.email, total: session.amount_total ?? 0, items };
  } catch {
    return null;
  }
}

export default async function SuccessPage({ searchParams }: Props) {
  const order = await getOrder((await searchParams).session_id);
  const digitalUrl = process.env.DIGITAL_DETOX_URL;
  const hasDigital = order?.items.some((i) => i.kind === "digital");
  const hasPhysical = order?.items.some((i) => i.kind === "physical");

  return (
    <section data-hero="light" className="min-h-[70svh] bg-paper pb-16 pt-28 text-earth md:pb-24 md:pt-36">
      <div className="container-x max-w-3xl">
        {order ? (
          <>
            <ClearCart />
            <p className="mb-5 inline-flex items-center gap-3 text-eyebrow uppercase tracking-[0.2em] text-leaf-deep">
              <span aria-hidden className="h-px w-8 bg-leaf-deep/60" />
              Order confirmed
            </p>
            <h1 className="h-xl uppercase">Thank you</h1>
            <p className="lede mt-5 text-earth/75">
              Your payment went through{order.email ? ` and a receipt is on its way to ${order.email}` : ""}.
            </p>

            {hasDigital && (
              <div className="mt-8 rounded-sm bg-leaf p-6 md:p-8">
                <h2 className="h-md uppercase">Your Digital Detox Box</h2>
                {digitalUrl ? (
                  <>
                    <p className="mt-2 text-earth/85">Everything is ready for you. Save this link to come back to your resources.</p>
                    <div className="mt-5">
                      <Button href={digitalUrl} variant="earth">
                        Open your resources
                      </Button>
                    </div>
                  </>
                ) : (
                  <p className="mt-2 text-earth/85">Our team will email your access details shortly.</p>
                )}
              </div>
            )}

            <dl className="mt-10 border-t border-earth/15">
              {order.items.map((i) => (
                <div key={i.name} className="flex justify-between gap-6 border-b border-earth/15 py-3.5">
                  <dt>
                    {i.name} <span className="text-earth/60">× {i.qty}</span>
                  </dt>
                  <dd className="tabular-nums">{formatPrice(i.total)}</dd>
                </div>
              ))}
              <div className="flex justify-between gap-6 py-4">
                <dt className="uppercase tracking-[0.12em]">Total paid</dt>
                <dd className="text-[1.3rem] tabular-nums">{formatPrice(order.total)} AUD</dd>
              </div>
            </dl>
            {hasPhysical && <p className="mt-2 text-earth/70">We’ll post your order to the address you gave at checkout, free of charge.</p>}
          </>
        ) : (
          <>
            <h1 className="h-xl uppercase">We couldn’t find that order</h1>
            <p className="lede mt-5 text-earth/75">
              If you were charged, don’t worry — your receipt email has the details. Questions? Email{" "}
              <a href={`mailto:${site.email}`} className="text-leaf-deep underline underline-offset-4">
                {site.email}
              </a>
              .
            </p>
          </>
        )}
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/store" variant="ghost">
            Back to the store
          </Button>
          <Button href="/retreats" variant="ghost">
            Explore retreats
          </Button>
        </div>
      </div>
    </section>
  );
}
