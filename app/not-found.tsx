import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
        404
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
        Product not found
      </h1>
      <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
        We couldn&apos;t find the item you&apos;re looking for. It may have been
        moved or removed from the catalog.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-zinc-900 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
      >
        Back to catalog
      </Link>
    </main>
  );
}
