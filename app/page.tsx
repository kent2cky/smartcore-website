import Link from "next/link";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import WeekSquares from "@/components/WeekSquares";
import { SocialIcon } from "@/components/Icons";
import { services } from "@/data/services";
import { allCourses, featuredCourses, lengthLabel } from "@/data/courses";
import { site } from "@/data/site";
import { clientLogos, featuredProject, projects, featuredReview, reviews } from "@/data/home";

export default function Home() {
  return (
    <>
      <Hero
        variant="home"
        title="Building smarter businesses through technology"
        lede="Simplify, secure and scale your business processes with teams that speak your language."
      >
        <a className="btn btn--light" href="#contact">
          Talk to us
        </a>
        <a className="btn btn--outline" href="#academy">
          See Academy courses
        </a>
      </Hero>

      <main id="main">
        {/* Trusted by */}
        <section className="trusted" aria-labelledby="trusted-title">
          <div className="wrap trusted__inner">
            <h2 id="trusted-title" className="trusted__title">
              Trusted by businesses and teams like these
            </h2>
            <ul className="logo-grid">
              {clientLogos.map((c, i) => (
                <li key={i}>{c.src ? <img src={c.src} alt={c.name} style={{ maxHeight: 40, width: "auto" }} /> : c.name}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="wrap section">
          <div className="section-head">
            <h2 className="h2">What we do for businesses</h2>
          </div>
          <div className="service-grid">
            {services.map((s) => (
              <div key={s.id} className={`service-card ${s.accent === "soft" ? "service-card--soft" : ""}`}>
                <h3>
                  <Link href={`/services/#${s.id}`} style={{ color: "inherit", textDecoration: "none" }}>
                    {s.name}
                  </Link>
                </h3>
                <p>{s.summary}</p>
              </div>
            ))}
            <div className="service-card service-card--soft">
              <h3>Staff training</h3>
              <p>Smartcore Academy runs courses for company teams as well as individuals.</p>
            </div>
          </div>
        </section>

        {/* Past work */}
        <section id="work" className="dark">
          <div className="wrap section">
            <div className="section-head">
              <h2 className="h2">Work we&apos;ve done</h2>
              <p className="lede">A few recent projects for clients, from websites and apps to security and marketing.</p>
            </div>
            <div className="work-grid">
              <article className="work-feature">
                {featuredProject.image ? (
                  <img className="placeholder" src={featuredProject.image} alt={featuredProject.name} style={{ objectFit: "cover", padding: 0 }} />
                ) : (
                  <div className="placeholder" role="img" aria-label="Project screenshot placeholder">
                    [PROJECT SCREENSHOT]
                  </div>
                )}
                <div className="work-feature__text">
                  <p className="tag">{featuredProject.service}</p>
                  <h3>{featuredProject.name}</h3>
                  <p className="client">{featuredProject.client}</p>
                  <p>{featuredProject.result}</p>
                </div>
              </article>
              {projects.map((p, i) => (
                <article key={i} className="work-card">
                  {p.image ? (
                    <img className="placeholder" src={p.image} alt={p.name} style={{ objectFit: "cover", padding: 0 }} />
                  ) : (
                    <div className="placeholder" role="img" aria-label="Project image placeholder">
                      [PROJECT IMAGE]
                    </div>
                  )}
                  <p className="tag">{p.service}</p>
                  <h3>{p.name}</h3>
                  <p>
                    {p.client}: {p.result}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Academy */}
        <section id="academy" className="tint">
          <div className="wrap section">
            <div className="section-head section-head--row">
              <div>
                <h2 className="h2">Smartcore Academy</h2>
                <p className="lede">Practical classes, expert tutors and a certificate when you finish. Each square is one week of class.</p>
              </div>
              <Link className="btn btn--primary" href="/academy/">
                See all {allCourses.length} courses
              </Link>
            </div>
            <div className="course-list">
              {featuredCourses.map((c) => (
                <div key={c.name} className="course-row">
                  <div className="course-row__head">
                    <h3>{c.name}</h3>
                    <p className="course-meta">
                      {lengthLabel(c)}
                      <span className="sep" aria-hidden="true">
                        /
                      </span>
                      {c.fee}
                    </p>
                  </div>
                  <WeekSquares course={c} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="wrap section">
          <div className="section-head">
            <h2 className="h2">What clients and students say</h2>
          </div>
          <div className="review-grid">
            <figure className="review review--feature">
              <blockquote>“{featuredReview.quote}”</blockquote>
              <figcaption>
                <span className="avatar" role="img" aria-label="Client photo placeholder" />
                <span>
                  <span className="who" style={{ display: "block" }}>
                    {featuredReview.name}
                  </span>
                  <span className="where">{featuredReview.detail}</span>
                </span>
              </figcaption>
            </figure>
            {reviews.map((r, i) => (
              <figure key={i} className="review">
                <blockquote>“{r.quote}”</blockquote>
                <figcaption>
                  <span className="who">{r.name}</span>
                  <span className="where">{r.detail}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Social */}
        <section id="social" className="tint">
          <div className="wrap social">
            <div className="social__intro">
              <h2 className="h2">Follow Smartcore</h2>
              <p className="lede">Class updates, new intakes, student projects and tech tips.</p>
            </div>
            <ul className="social-grid">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a className="social-card" href={s.href || "#social"} {...(s.href ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    <SocialIcon name={s.label} />
                    <span>
                      <span className="label">{s.label}</span>
                      <span className="handle">{s.handle}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="wrap section contact">
          <div className="contact-card">
            <img className="contact-card__mark" src="/mark-white.png" alt="" aria-hidden="true" />
            <h2 className="display">Let&apos;s power your next move</h2>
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
          <ContactForm
            idPrefix="home"
            selectLabel="What do you need?"
            options={["A website, app or software", "Cybersecurity", "Digital marketing", "Software set-up", "IT advice", "An Academy course"]}
            submitLabel="Send message"
          />
        </section>
      </main>

      <Footer />
    </>
  );
}
