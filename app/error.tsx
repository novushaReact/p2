"use client";

import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-zinc-50 px-6 text-center dark:bg-slate-950 dark:text-white">
      <h1 className="text-3xl font-semibold text-slate-950 dark:text-white">
        Something went wrong
      </h1>
      <p className="mt-4 max-w-xl text-base text-slate-600 dark:text-slate-300">
        {error?.message ?? "An unexpected error occurred."}
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-full bg-slate-950 px-5 py-2 text-white transition hover:bg-slate-700"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-full border border-slate-300 px-5 py-2 text-slate-950 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
        >
          Back home
        </Link>
      </div>
    </main>
  );
}
