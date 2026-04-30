import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="w-full border-b border-slate-200 bg-white/80 px-6 py-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link
          href="/"
          className="text-xl font-semibold text-slate-950 dark:text-slate-100"
        >
          p1aichat
        </Link>
        <nav className="flex gap-4 text-sm text-slate-600 dark:text-slate-300">
          <Link href="/" className="hover:text-slate-900 dark:hover:text-white">
            Home
          </Link>
          <Link
            href="/dashboard"
            className="hover:text-slate-900 dark:hover:text-white"
          >
            Dashboard
          </Link>
        </nav>
      </div>
    </header>
  );
}
