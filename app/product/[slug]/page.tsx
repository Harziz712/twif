import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BuyBox } from "@/components/BuyBox";
import { Price } from "@/components/Price";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS, findProduct } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PRODUCTS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = findProduct((await params).slug);
  return { title: product?.name, description: product?.summary };
}

export default async function ProductPage({ params }: Props) {
  const product = findProduct((await params).slug);
  if (!product) notFound();

  const others = PRODUCTS.filter((item) => item.slug !== product.slug)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-[90rem] sm:px-8">
      <div className="grid gap-x-14 lg:grid-cols-[3fr_2fr]">
        <div
          className={`flex snap-x snap-mandatory overflow-x-auto sm:pt-8 ${product.photos.length > 1 ? "sm:grid sm:grid-cols-2 sm:gap-3" : ""}`}
        >
          {product.photos.map((photo, i) => (
            <div key={photo.src} className="relative aspect-3/4 w-full shrink-0 snap-center">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                priority={i === 0}
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <div className="px-5 pt-8 sm:px-0 lg:pt-12">
          <h1 className="wide text-4xl xl:text-5xl">{product.name}</h1>
          <p className="mt-3 text-2xl">
            <Price price={product.price} />
          </p>
          <p className="mt-6 max-w-[46ch] text-lg">{product.summary}</p>
          <p className="mt-3 text-soft">Includes: {product.pieces.join(", ").toLowerCase()}</p>
          <BuyBox product={product} />
        </div>
      </div>

      <section className="px-5 pt-24 sm:px-0">
        <h2 className="wide text-2xl sm:text-3xl">Wear it next to</h2>
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {others.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
