export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading the ShipYard catalog"
      className="mx-auto w-full max-w-6xl flex-1 px-6 py-12"
    >
      <div className="mb-10 animate-pulse border-b border-black/10 pb-8 dark:border-white/10">
        <div className="h-3 w-32 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="mt-4 h-10 w-72 max-w-full rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="mt-4 h-5 w-full max-w-xl rounded bg-zinc-100 dark:bg-zinc-800" />
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-6">
        {Array.from({ length: 6 }, (_, index) => (
          <div
            key={index}
            className="h-48 animate-pulse rounded-2xl border border-black/10 bg-zinc-100 dark:border-white/10 dark:bg-zinc-900"
          />
        ))}
      </div>
    </main>
  );
}
