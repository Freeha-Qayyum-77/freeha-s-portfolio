import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="shell flex min-h-svh flex-col items-start justify-center gap-6">
      <h1 className="h-section">This page isn&apos;t here</h1>
      <p className="text-xl">The link may be old or mistyped.</p>
      <Link href="/" className="bg-maroon px-7 py-4 text-lg font-semibold text-cream hover:bg-[#7a2434]">
        Go to the home page
      </Link>
    </main>
  );
}
