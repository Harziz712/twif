import Image from "next/image";
import Link from "next/link";
import { FitHeadline } from "@/components/FitHeadline";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/products";

export default function Home() {
  return (
    <>
      <FitHeadline />

      <Link href="/shop/native" className="group relative mt-12 block aspect-[1.38] overflow-hidden md:aspect-auto md:h-[75vh] md:max-h-[60rem] md:min-h-96">
        <Image
          src="/photos/agbada-pair.jpg"
          alt="Two men in embroidered agbada, one in gold and one in navy"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_0%]"
        />
        <span className="absolute bottom-0 left-0 bg-white py-4 pr-6 pl-5 text-2xl font-bold group-hover:underline sm:pl-8 sm:text-3xl">
          Shop native
        </span>
      </Link>

      <section className="mx-auto max-w-[90rem] px-5 pt-20 sm:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="wide text-3xl sm:text-5xl">Colour, head to toe</h2>
          <Link href="/shop" className="link">
            See all {PRODUCTS.length} pieces
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {["marigold-suit", "pistachio-kaftan", "oxblood-waistcoat-set", "olive-camp-shirt"].map((slug) => {
            const product = PRODUCTS.find((item) => item.slug === slug);
            return product && <ProductCard key={slug} product={product} />;
          })}
        </div>
      </section>

      <section className="mt-24 grid bg-pistachio md:grid-cols-2">
        <div className="relative aspect-4/5 md:aspect-auto md:min-h-[44rem]">
          <Image
            src="/photos/tuxedo-1.jpg"
            alt="Black shawl-collar tuxedo in a hotel hallway"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col items-start justify-center px-5 py-14 sm:px-8 md:px-16">
          <h2 className="wide max-w-[12ch] text-4xl sm:text-5xl">Four numbers, then no more guessing</h2>
          <p className="mt-6 max-w-[48ch] text-lg">
            Measure your chest, waist, shoulders and sleeve once. Every piece then opens in your size. If
            you&apos;re between sizes, choose made to measure and your numbers go with the order.
          </p>
          <Link href="/fit" className="button mt-8">
            Measure yourself
          </Link>
        </div>
      </section>
    </>
  );
}
