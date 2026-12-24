import type { Metadata } from "next";
import { FitGuide } from "@/components/FitGuide";

export const metadata: Metadata = { title: "Find your size" };

export default function FitPage() {
  return (
    <div className="mx-auto max-w-[90rem] px-5 pt-10 sm:px-8">
      <h1 className="wide text-4xl sm:text-6xl">Find your size</h1>
      <p className="mt-4 max-w-[52ch] text-lg">
        Grab a soft tape measure and slide each one to your number. The photo shows where the tape goes.
      </p>
      <FitGuide />
    </div>
  );
}
