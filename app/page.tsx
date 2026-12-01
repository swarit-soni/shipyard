import type { Metadata } from "next";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export const metadata: Metadata = {
  title: "Coastal & Everyday Gear | ShipYard",
  description:
    "Shop durable ShipYard essentials for wet docks, city commutes, and everything in between.",
};

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
      <header className="mb-10 border-b border-black/10 pb-8 dark:border-white/10">
        <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
          ShipYard Catalog
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-100">
          Coastal &amp; Everyday Gear
        </h1>
        <p className="mt-3 max-w-2xl text-base text-zinc-600 dark:text-zinc-400">
          Durable essentials built for wet docks, city commutes, and everything
          in between.
        </p>
      </header>

      <section
        aria-label="Product catalog"
        className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-6"
      >
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            priority={index === 0}
          />
        ))}
      </section>
    </main>
  );
}
