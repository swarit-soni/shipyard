import Link from "next/link";
import Image from "next/image";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
  priority?: boolean;
};

export default function ProductCard({
  product,
  priority = false,
}: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-black/25 hover:shadow-md dark:border-white/10 dark:bg-zinc-900 dark:hover:border-white/25"
    >
      <div>
        <Image
          src={product.image}
          alt={product.name}
          width={product.imageWidth}
          height={product.imageHeight}
          loading={priority ? "eager" : "lazy"}
          className="mb-5 aspect-square w-full rounded-xl object-cover"
        />

        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            {product.category}
          </span>
          {product.badge ? (
            <span className="rounded-full bg-zinc-900 px-2.5 py-0.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">
              {product.badge}
            </span>
          ) : null}
        </div>

        <h2 className="text-lg font-semibold tracking-tight text-zinc-900 group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-blue-400">
          {product.name}
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {product.tagline}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-black/5 pt-4 dark:border-white/10">
        <span className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          ${product.price}
        </span>
        <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          {product.inStock ? "In stock" : "Out of stock"}
        </span>
      </div>
    </Link>
  );
}
