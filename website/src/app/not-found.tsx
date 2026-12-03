import Link from "next/link";

export default function NotFound() {
    return (
        <main className="flex min-h-dvh items-center justify-center px-4">
            <div className="max-w-md text-center">
                <p className="text-accent-strong dark:text-accent text-sm font-semibold tracking-[0.2em] uppercase">
                    404
                </p>
                <h1 className="mt-3 text-3xl font-bold tracking-tight">
                    Page not found
                </h1>
                <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                    That topic doesn&apos;t exist (yet).
                </p>
                <Link
                    href="/"
                    className="mt-6 inline-flex rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                >
                    Back to all topics
                </Link>
            </div>
        </main>
    );
}
