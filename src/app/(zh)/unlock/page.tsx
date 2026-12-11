import type { JSX } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/utils/siteMeta";

export const metadata: Metadata = buildPageMetadata({
  title: "Explore Stellar Odyssey",
  description: "Explore the free astronomy simulation.",
  path: "/unlock",
});

export default function UnlockRoute(): JSX.Element {
  return (
    <main className="flex h-screen w-screen flex-col items-center justify-center gap-4 bg-space-dark px-6 text-center text-gray-100">
      <h1 className="text-2xl font-semibold">Explore Stellar Odyssey</h1>
      <p className="max-w-md text-sm text-gray-400">Return to the simulation to explore the free experience.</p>
      <Link href="/en" className="rounded-lg bg-white/10 px-5 py-3 text-sm hover:bg-white/20">
        Open the simulation
      </Link>
    </main>
  );
}
