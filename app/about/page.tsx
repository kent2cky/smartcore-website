import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { allCourses } from "@/data/courses";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: "Smartcore Infosys is a technology company that builds, secures and markets technology for businesses, and runs Smartcore Academy.",
};

// TODO: replace with real team members and photos in /public/team/
const team = [
  { name: "[NAME]", role: "[ROLE]" },
  { name: "[NAME]", role: "[ROLE]" },
  { name: "[NAME]", role: "[ROLE]" },
  { name: "[NAME]", role: "[ROLE]" },
];

export default function AboutPage() {
  return (
    <>
      <Hero current="/about/" title="Your complete technology partner" />

      <main id="main">
        <section className="wrap section split">
          <h2>Who we are</h2>
          <div className="split__body">
            <p>
              Smartcore Infosys Ltd is a technology company. From building software to securing your systems, growing your brand online and
              training your team, we deliver technology that works for your business.
            </p>
            <p>We also run Smartcore Academy, where individuals and company teams learn practical tech skills from expert tutors.</p>
            <p className="todo">[YOUR STORY: WHEN AND WHY SMARTCORE STARTED, IN TWO OR THREE SENTENCES]</p>
          </div>
        </section>

        <section className="tint">
          <div className="wrap section audience-grid">
            <div className="audience audience--purple">
              <img className="audience__mark" src="/mark-white.png" alt="" aria-hidden="true" />
              <h2>For businesses</h2>
              <p>Software engineering, cybersecurity, digital marketing, software deployment and IT consultancy.</p>
              <Link href="/services/">See our services</Link>
            </div>
            <div className="audience">
              <h2>For learners</h2>
              <p>
                {allCourses.length} courses in software, data, cybersecurity, IT support, marketing and design, plus classes for business
                owners.
              </p>
              <Link href="/academy/">See Academy courses</Link>
            </div>
          </div>
        </section>

        <section className="wrap section">
          <div className="section-head">
            <h2 className="h2">The team</h2>
          </div>
          <div className="team-grid">
            {team.map((m, i) => (
              <figure key={i} className="team-member">
                <div className="placeholder placeholder--light" role="img" aria-label="Photo placeholder">
                  [PHOTO]
                </div>
                <figcaption>
                  <span className="name">{m.name}</span>
                  <span className="role">{m.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="contact" className="wrap" style={{ paddingBottom: "var(--section-y)" }}>
          <div className="contact-card contact-band">
            <img className="contact-card__mark" src="/mark-white.png" alt="" aria-hidden="true" />
            <div className="contact-band__text">
              <h2 className="display">Get in touch</h2>
              <p className="soft">Call, WhatsApp or email us, wherever you are.</p>
              <p className="soft" style={{ fontSize: 17 }}>
                [OPENING HOURS]
              </p>
            </div>
            <div className="contact-card__lines">
              <a className="phone" href={site.phoneHref}>
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              {site.socials
                .filter((s) => s.href)
                .map((s) => (
                  <span key={s.label} className="soft">
                    {s.label}: {s.handle}
                  </span>
                ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
