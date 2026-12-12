import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#121212] px-6 text-center text-[#f4f4f4]">
      <p className="font-mono text-xs text-[#8e8e8e]">404</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-[-0.02em]">
        Page not found
      </h1>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-[#ffffff] px-4 py-2 text-sm font-medium text-[#121212] transition-colors hover:bg-[#e2e2e2]"
      >
        Back to home
      </Link>
    </main>
  );
}
