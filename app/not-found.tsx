import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found | Parth Ilasariya" };

export default function NotFound() {
  return (
    <main className="wrap lost">
      <h1>This page doesn’t exist.</h1>
      <p>The link may be old, or the address may have a typo.</p>
      <Link className="button" href="/">Go to the home page</Link>
    </main>
  );
}
