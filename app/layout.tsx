import type { Metadata, Viewport } from "next";
import { site } from "@/data/site";
import "./globals.css";

const description =
  "Smartcore Infosys builds software, secures systems, runs digital marketing and trains people in tech through Smartcore Academy.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Smartcore Infosys | Software, cybersecurity, marketing and tech training",
    template: "%s | Smartcore Infosys",
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Smartcore Infosys",
    title: "Smartcore Infosys | Building smarter businesses through technology",
    description,
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Smartcore Infosys" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#5B2EE0",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/logo.png`,
  email: site.email,
  telephone: site.phoneHref.replace("tel:", ""),
  sameAs: site.socials.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Unbounded:wght@500;700;800&family=Figtree:wght@400;500;600;700&display=swap"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
