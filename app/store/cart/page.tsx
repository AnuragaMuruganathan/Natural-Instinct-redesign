import type { Metadata } from "next";
import CartView from "@/components/store/CartView";

export const metadata: Metadata = {
  title: "Your cart",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <section data-hero="light" className="min-h-[100svh] bg-paper pb-16 pt-28 text-earth md:pb-24 md:pt-36">
      <div className="container-x">
        <h1 className="h-xl mb-8 uppercase md:mb-12">Your cart</h1>
        <CartView />
      </div>
    </section>
  );
}
