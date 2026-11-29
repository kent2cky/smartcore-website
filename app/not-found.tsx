import Link from "next/link";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Hero title="We can't find that page" lede="The link may be old, or the page may have moved." contactHref="/#contact">
        <Link className="btn btn--light" href="/">
          Go to the home page
        </Link>
        <Link className="btn btn--outline" href="/academy/">
          See Academy courses
        </Link>
      </Hero>
      <main id="main" />
      <Footer />
    </>
  );
}
