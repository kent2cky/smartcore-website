import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import CoursePicker from "@/components/CoursePicker";
import ContactForm from "@/components/ContactForm";
import { allCourses, paymentOptions } from "@/data/courses";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Smartcore Academy",
  description: "Practical tech courses in software, data, cybersecurity, marketing and design, with expert tutors and a certificate on completion.",
  alternates: { canonical: "/academy/" },
};

export default function AcademyPage() {
  return (
    <>
      <Hero
        current="/academy/"
        contactHref="#enrol"
        title="Smartcore Academy"
        lede="Start or grow your tech career. Practical classes, expert tutors and a certificate when you finish."
      >
        <a className="btn btn--light" href="#enrol">
          Enrol now
        </a>
        <a className="btn btn--outline" href="#teams">
          Training for companies
        </a>
      </Hero>

      <main id="main">
        <section className="tint">
          <div className="wrap section">
            <div className="section-head">
              <h2 className="h2">Courses</h2>
              <p className="lede">
                Each square is one week of class. Lighter squares show the longer end of a course&apos;s range. Pick a course to see the
                details.
              </p>
            </div>
            <CoursePicker />
          </div>
        </section>

        <section className="wrap section">
          <div className="section-head">
            <h2 className="h2">How to enrol</h2>
          </div>
          <ol className="steps">
            <li>
              <span className="step-no">Step 1</span>
              <h3>Get in touch</h3>
              <p>Call, WhatsApp or fill in the form below.</p>
            </li>
            <li>
              <span className="step-no">Step 2</span>
              <h3>Pick your course and start date</h3>
              <p>We&apos;ll tell you when the next class begins.</p>
            </li>
            <li>
              <span className="step-no">Step 3</span>
              <h3>Pay and start class</h3>
              <p>{paymentOptions || "We'll confirm the fee and how to pay when you enrol."}</p>
            </li>
          </ol>
        </section>

        <section id="teams" className="wrap" style={{ paddingBottom: "var(--section-y)" }}>
          <div className="contact-card contact-band" style={{ alignItems: "center" }}>
            <img className="contact-card__mark" src="/mark-white.png" alt="" aria-hidden="true" />
            <div className="contact-band__text">
              <h2 className="display">Training for company teams</h2>
              <p className="soft">Any of our courses can be run for your staff. Talk to us about group sizes, dates and pricing.</p>
            </div>
            <a className="btn btn--light" href={site.phoneHref}>
              Call {site.phone}
            </a>
          </div>
        </section>

        <section id="enrol" className="tint">
          <div className="wrap section contact">
            <div className="stack" style={{ flex: "1 1 380px", minWidth: 0, gap: 20 }}>
              <h2 className="h2">Enrol now</h2>
              <p className="lede">Leave your details and we&apos;ll call you back. Or reach us directly:</p>
              <div className="stack" style={{ gap: 10, fontSize: 19 }}>
                <a href={site.phoneHref} style={{ color: "var(--ink)", fontWeight: 700, fontSize: 28, textDecoration: "none" }}>
                  {site.phone}
                </a>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
            </div>
            <ContactForm idPrefix="enrol" selectLabel="Course" options={allCourses.map((c) => c.name)} submitLabel="Request a call back" card />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
