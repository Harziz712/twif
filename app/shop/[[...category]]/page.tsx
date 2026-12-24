import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES, PRODUCTS } from "@/lib/products";

type Props = { params: Promise<{ category?: string[] }> };

export const dynamicParams = false;

export const generateStaticParams = () => [
  { category: [] },
  ...CATEGORIES.map((category) => ({ category: [category.id] })),
];

const findCategory = (id?: string) => CATEGORIES.find((category) => category.id === id);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  return { title: findCategory(category?.[0])?.label ?? "All clothes" };
}

export default async function ShopPage({ params }: Props) {
  const { category: path } = await params;
  const category = findCategory(path?.[0]);
  if (path?.length && !category) notFound();

  const products = PRODUCTS.filter((product) => !category || product.category === category.id);
  const tabs = [{ href: "/shop", label: "All", active: !category }].concat(
    CATEGORIES.map((item) => ({
      href: `/shop/${item.id}`,
      label: item.label,
      active: item.id === category?.id,
    })),
  );

  return (
    <div className="mx-auto max-w-[90rem] px-5 pt-10 sm:px-8">
      <h1 className="wide text-4xl sm:text-6xl">{category?.label ?? "All clothes"}</h1>
      <nav aria-label="Categories" className="mt-6 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={tab.active ? "page" : undefined}
            className="flex min-h-11 items-center border border-line px-4 font-medium hover:border-oxblood aria-[current=page]:border-oxblood aria-[current=page]:bg-oxblood aria-[current=page]:text-white"
          >
            {tab.label}
          </Link>
        ))}
      </nav>
      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-3 lg:gap-x-8">
        {products.map((product, i) => (
          <ProductCard key={product.slug} product={product} eager={i < 3} />
        ))}
      </div>
    </div>
  );
}
