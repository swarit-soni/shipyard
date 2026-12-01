"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Reviews = dynamic(() => import("./Reviews"), {
  ssr: false,
  loading: () => <ReviewsLoading />,
});

function ReviewsLoading() {
  return (
    <section
      aria-busy="true"
      aria-label="Customer reviews"
      className="min-h-72 rounded-2xl border border-black/10 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-zinc-900"
    >
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        Loading customer reviews...
      </p>
    </section>
  );
}

export default function ReviewsLoader({
  productName,
}: {
  productName: string;
}) {
  const [shouldLoad, setShouldLoad] = useState(false);
  const placeholderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const placeholder = placeholderRef.current;

    if (!placeholder) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      const timer = setTimeout(() => setShouldLoad(true), 0);
      return () => clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(placeholder);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={placeholderRef} className="mt-8 min-h-72">
      {shouldLoad ? (
        <Reviews productName={productName} />
      ) : (
        <ReviewsLoading />
      )}
    </div>
  );
}
