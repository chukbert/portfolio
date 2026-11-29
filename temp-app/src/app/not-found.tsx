import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap grid min-h-dvh place-content-center gap-4 text-center">
      <p className="eyebrow">404</p>
      <h1 className="text-4xl font-semibold tracking-tight">This page does not exist.</h1>
      <Link href="/" className="btn btn-primary mx-auto">
        Back to the portfolio
      </Link>
    </main>
  );
}
