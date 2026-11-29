import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { services } from "@/data/services";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Software engineering, cybersecurity, digital marketing, software deployment and IT consultancy for businesses.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <Hero
        current="/services/"
        title="Technology work for businesses"
        lede="Tell us what's slowing your business down. We'll build the software, keep it safe, help you find customers online and get your team comfortable with the tools, and you'll always have real people to call."
      />

      <main id="main">
        <nav className="subnav" aria-label="Services on this page">
          <div className="wrap">
            {services.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                {s.name.replace("Software Solutions ", "Software ").replace("IT & ", "")}
              </a>
            ))}
          </div>
        </nav>

        <div className="wrap" style={{ paddingTop: 40 }}>
          {services.map((s) => (
            <section key={s.id} id={s.id} className={`service-row ${s.accent === "soft" ? "service-row--soft" : ""}`}>
              <h2>{s.name}</h2>
              <div className="service-row__body">
                <p>{s.lead}</p>
                <ul className="bullets">
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>

        <section className="wrap" style={{ marginTop: 40 }}>
          <div className="callout">
            <div className="callout__text">
              <h2>Want your staff trained too?</h2>
              <p>Smartcore Academy runs its courses for company teams as well as individuals.</p>
            </div>
            <Link className="btn btn--primary" href="/academy/">
              See Academy courses
            </Link>
          </div>
        </section>

        <section id="contact" className="wrap section">
          <div className="contact-card contact-band">
            <img className="contact-card__mark" src="/mark-white.png" alt="" aria-hidden="true" />
            <div className="contact-band__text">
              <h2 className="display">Tell us what you need</h2>
              <p className="soft">Call, WhatsApp or email us and we&apos;ll tell you how we can help.</p>
            </div>
            <div className="contact-card__lines">
              <a className="phone" href={site.phoneHref}>
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
