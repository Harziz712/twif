import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[90rem] px-5 pt-16 sm:px-8">
      <h1 className="wide text-4xl sm:text-6xl">This page doesn&apos;t exist</h1>
      <Link href="/shop" className="button mt-8">
        See the clothes
      </Link>
    </div>
  );
}
