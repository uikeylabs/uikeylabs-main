import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs font-semibold text-[var(--text-muted)]">
        404 • PAGE NOT FOUND
      </span>
      <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
        This page doesn&apos;t exist
      </h1>
      <p className="mt-3 text-sm text-[var(--text-muted)]">
        It may have been moved to a new URL during our corporate upgrade.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90"
        >
          Back to Home
        </Link>
        <Link
          href="/contact"
          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)]"
        >
          Contact Support
        </Link>
      </div>
    </main>
  );
}
