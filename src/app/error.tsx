"use client";

import Link from "next/link";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="section bg-mist pt-40 sm:pt-44">
      <div className="container-page">
        <div className="max-w-2xl rounded-xl bg-pearl p-8 shadow-panel sm:p-10">
          <p className="eyebrow">Something went wrong</p>
          <h1 className="mt-4 text-[clamp(1.9rem,4vw,2.9rem)] leading-tight">
            We could not load this page.
          </h1>
          <p className="mt-4 text-[1rem] leading-relaxed text-ink">
            Please try again. If the problem continues, contact our team for assistance.
          </p>
          {error.digest ? (
            <p className="mt-3 text-sm text-steel">Reference: {error.digest}</p>
          ) : null}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={reset} className="btn-primary">
              Try again
            </button>
            <Link href="/" className="btn-outline">
              Back to homepage
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
