"use client";

import { useState } from "react";
import { allCourses, courseGroups, lengthLabel } from "@/data/courses";
import { site } from "@/data/site";
import WeekSquares from "./WeekSquares";

export default function CoursePicker() {
  const [selected, setSelected] = useState(allCourses[0].name);
  const course = allCourses.find((c) => c.name === selected) ?? allCourses[0];
  const hasTopics = !!course.topics && course.topics.length > 0;

  return (
    <>
      <div className="course-groups">
        {courseGroups.map((group) => (
          <div key={group.title} className="course-group">
            <h3>{group.title}</h3>
            {group.courses.map((c) => (
              <button
                key={c.name}
                type="button"
                className="course-btn"
                aria-pressed={c.name === selected}
                aria-controls="course-detail"
                onClick={() => {
                  setSelected(c.name);
                  document.getElementById("course-detail")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
                }}
              >
                <span className="course-btn__head">
                  <span className="course-btn__name">{c.name}</span>
                  <span className="course-btn__meta">
                    {lengthLabel(c)}
                    <span className="sep" aria-hidden="true">
                      /
                    </span>
                    {c.fee}
                  </span>
                </span>
                <WeekSquares course={c} small />
              </button>
            ))}
          </div>
        ))}
      </div>

      <div id="course-detail" className="course-detail" aria-live="polite">
        <div className="course-detail__main">
          <h3>{course.name}</h3>
          <dl className="facts">
            <dt>Length</dt>
            <dd>{lengthLabel(course)}</dd>
            <dt>Fee</dt>
            <dd>{course.fee}</dd>
            <dt>Next start</dt>
            <dd>{course.nextStart || "Ask us for the next intake"}</dd>
            {course.schedule && (
              <>
                <dt>Class days</dt>
                <dd>{course.schedule}</dd>
              </>
            )}
          </dl>
          <a className="btn btn--primary" href="#enrol" style={{ alignSelf: "flex-start", marginTop: 8 }}>
            Enrol in this course
          </a>
        </div>
        <div className="course-detail__learn">
          {hasTopics ? (
            <>
              <h4 style={{ fontSize: 18 }}>What you&apos;ll learn</h4>
              <ul className="bullets">
                {course.topics!.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <h4 style={{ fontSize: 18 }}>Want the full course outline?</h4>
              <p style={{ color: "var(--body)" }}>
                Call or WhatsApp us on{" "}
                <a href={site.phoneHref} style={{ fontWeight: 700 }}>
                  {site.phone}
                </a>{" "}
                and we&apos;ll walk you through what you&apos;ll learn, the class times and how to pay.
              </p>
            </>
          )}
          <p className="note">Practical classes, expert tutors and a Smartcore Academy certificate on completion.</p>
        </div>
      </div>
    </>
  );
}
