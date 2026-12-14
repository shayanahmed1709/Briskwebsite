"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-brisk-mist px-6 py-24 text-center">
      <div className="max-w-xl">
        <p className="font-body text-xs font-semibold tracking-[0.18em] text-brisk-steel">
          SOMETHING WENT WRONG
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold uppercase text-brisk-ink sm:text-6xl">
          We couldn&apos;t load this page.
        </h1>
        <p className="mt-5 font-body text-base leading-relaxed text-brisk-steel">
          Please try again. If the problem continues, contact the BRISK team.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="rounded-full bg-brisk-cyan px-6 py-3 font-body text-sm font-semibold text-brisk-ink transition-colors hover:bg-brisk-blue hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brisk-cyan"
          >
            Try again
          </button>
          <Link
            href="/"
            className="rounded-full bg-brisk-ink px-6 py-3 font-body text-sm font-semibold text-white transition-colors hover:bg-brisk-steel focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brisk-cyan"
          >
            Return home
          </Link>
        </div>
      </div>
    </main>
  );
}
