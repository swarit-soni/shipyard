"use client";

const reviews = [
  {
    name: "Jordan R.",
    title: "Built for everyday use",
    quote:
      "Thoughtful materials and a clean finish. It has quickly become part of my everyday kit.",
  },
  {
    name: "Casey M.",
    title: "Ready for the outdoors",
    quote:
      "Comfortable, practical, and well made. It works just as well outside as it does around town.",
  },
  {
    name: "Taylor S.",
    title: "A great addition",
    quote:
      "The quality is obvious right away. This is exactly the kind of reliable gear I was looking for.",
  },
];

export default function Reviews({ productName }: { productName: string }) {
  return (
    <section
      aria-labelledby="reviews-heading"
      className="rounded-2xl border border-black/10 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-zinc-900"
    >
      <h2
        id="reviews-heading"
        className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100"
      >
        Sample customer reviews
      </h2>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        Example feedback about {productName}
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {reviews.map((review) => (
          <article
            key={review.name}
            className="rounded-xl bg-zinc-50 p-5 dark:bg-zinc-800/60"
          >
            <h3 className="font-medium text-zinc-900 dark:text-zinc-100">
              {review.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              &ldquo;{review.quote}&rdquo;
            </p>
            <p className="mt-4 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {review.name}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
