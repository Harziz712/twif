import type { Metadata } from "next";
import { BagView } from "@/components/BagView";

export const metadata: Metadata = { title: "Your bag" };

export default function BagPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-8">
      <h1 className="wide text-4xl sm:text-6xl">Your bag</h1>
      <BagView />
    </div>
  );
}
