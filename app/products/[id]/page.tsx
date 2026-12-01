import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Suspense } from "react";
import ReviewsLoader from "../../components/ReviewsLoader";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

type ProductDetailPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return {
      title: "Product not found | ShipYard",
      description: "This product could not be found in the ShipYard catalog.",
    };
  }

  return {
    title: `${product.name} | ShipYard`,
    description: product.description,
  };
}

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  return (
    <Suspense
      fallback={
        <main
          aria-busy="true"
          className="mx-auto w-full max-w-4xl flex-1 px-6 py-12"
        >
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Loading product...
          </p>
        </main>
      }
    >
      <ProductDetails params={params} />
    </Suspense>
  );
}

async function ProductDetails({ params }: ProductDetailPageProps) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
      >
        &larr; Back to catalog
      </Link>

      <article className="mt-8 rounded-2xl border border-black/10 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-zinc-900">
        <Image
          src={product.image}
          alt={product.name}
          width={product.imageWidth}
          height={product.imageHeight}
          loading="eager"
          className="mb-8 aspect-square w-full rounded-xl object-cover sm:aspect-[2/1]"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            {product.category}
          </span>
          <div className="flex items-center gap-2">
            {product.badge ? (
              <span className="rounded-full bg-zinc-900 px-3 py-1 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">
                {product.badge}
              </span>
            ) : null}
            <span className="rounded-full border border-black/10 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-white/15 dark:text-zinc-300">
              {product.inStock ? "In stock" : "Out of stock"}
            </span>
          </div>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-100">
          {product.name}
        </h1>

        <p className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
          ${product.price}
        </p>

        <p className="mt-4 text-base font-medium text-zinc-700 dark:text-zinc-300">
          {product.tagline}
        </p>

        <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-400">
          {product.description}
        </p>

        <section className="mt-8 border-t border-black/10 pt-6 dark:border-white/10">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Specifications
          </h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {product.specs.map((spec) => (
              <li
                key={spec}
                className="rounded-lg bg-zinc-50 px-4 py-2.5 text-sm text-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-300"
              >
                {spec}
              </li>
            ))}
          </ul>
        </section>
      </article>

      <ReviewsLoader productName={product.name} />
    </main>
  );
}
