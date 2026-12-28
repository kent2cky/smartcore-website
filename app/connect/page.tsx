import type { Metadata } from "next";
import ConnectSetup from "@/components/ConnectSetup";
import Footer from "@/components/Footer";

// Private onboarding page. Clients open it from a link that carries their setup
// code after the "#", so it stays out of the menu, the sitemap and search engines.
export const metadata: Metadata = {
  title: "Set up your WhatsApp assistant",
  description: "Set up your WhatsApp assistant with Smartcore Infosys.",
  alternates: { canonical: "/connect/" },
  robots: { index: false, follow: false },
  referrer: "strict-origin",
};

export default function ConnectPage() {
  return (
    <>
      <ConnectSetup />
      <Footer />
    </>
  );
}
