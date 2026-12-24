import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { Price } from "./Price";

export function ProductCard({ product, eager = false }: { product: Product; eager?: boolean }) {
  const [first, second] = product.photos;
  const sizes = "(min-width: 1024px) 30vw, 50vw";

  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-3/4 overflow-hidden">
        <Image src={first.src} alt={first.alt} fill sizes={sizes} priority={eager} className="object-cover" />
        {second && (
          <Image
            src={second.src}
            alt=""
            fill
            sizes={sizes}
            className="object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          />
        )}
      </div>
      <h3 className="mt-3 text-lg leading-snug group-hover:underline">{product.name}</h3>
      <p className="text-soft">
        <Price price={product.price} />
      </p>
    </Link>
  );
}
