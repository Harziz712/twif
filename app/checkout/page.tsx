import type { Metadata } from "next";
import { Checkout } from "@/components/Checkout";

export const metadata: Metadata = { title: "Demo checkout" };

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-8">
      <Checkout />
    </div>
  );
}
