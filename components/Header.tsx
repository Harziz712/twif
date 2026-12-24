"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { countItems } from "@/lib/bag";
import { CATEGORIES } from "@/lib/products";
import { updateCurrency, useBag, useCurrency } from "@/lib/store";

export function Header() {
  const count = countItems(useBag());
  const currency = useCurrency();
  const path = usePathname();

  const links = [
    ...CATEGORIES.map((category) => ({ href: `/shop/${category.id}`, label: category.label })),
    { href: "/fit", label: "Your fit" },
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white">
      <div className="mx-auto flex max-w-[90rem] flex-wrap items-center gap-x-10 px-5 sm:px-8">
        <Link href="/" className="wide py-4 text-2xl font-extrabold" aria-label="TWIF concept, home">
          TWIF
        </Link>
        <nav aria-label="Main" className="order-last -mx-3 flex w-full sm:order-none sm:w-auto">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={path === link.href ? "page" : undefined}
              className="flex min-h-11 items-center px-3 font-medium decoration-marigold decoration-3 underline-offset-6 hover:underline aria-[current=page]:underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => updateCurrency((now) => (now === "NGN" ? "USD" : "NGN"))}
            aria-label={`Prices in ${currency === "NGN" ? "naira" : "US dollars"}. Switch to ${currency === "NGN" ? "US dollars" : "naira"}.`}
            className="flex min-h-11 items-center gap-1 px-2 font-medium"
          >
            <span className={currency === "NGN" ? "bg-oxblood px-1.5 text-white" : "px-1.5"}>₦</span>
            <span className={currency === "USD" ? "bg-oxblood px-1.5 text-white" : "px-1.5"}>$</span>
          </button>
          <Link href="/bag" className="flex min-h-11 items-center px-2 font-medium hover:underline">
            Bag{count > 0 && ` (${count})`}
          </Link>
        </div>
      </div>
    </header>
  );
}
