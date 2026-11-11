"use client";

import { useState } from "react";
import { allCourses, courseGroups, lengthLabel } from "@/data/courses";
import WeekSquares from "./WeekSquares";

export default function CoursePicker() {
  const [selected, setSelected] = useState(allCourses[0].name);
  const course = allCourses.find((c) => c.name === selected) ?? allCourses[0];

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
            <dd>[START DATE]</dd>
            <dt>Class days</dt>
            <dd>[DAYS AND TIMES]</dd>
          </dl>
          <a className="btn btn--primary" href="#enrol" style={{ alignSelf: "flex-start", marginTop: 8 }}>
            Enrol in this course
          </a>
        </div>
        <div className="course-detail__learn">
          <h4 style={{ fontSize: 18 }}>What you&apos;ll learn</h4>
          <ul className="bullets">
            <li>[TOPIC 1]</li>
            <li>[TOPIC 2]</li>
            <li>[TOPIC 3]</li>
            <li>[TOPIC 4]</li>
          </ul>
          <p className="note">Certificate from Smartcore Academy on completion.</p>
        </div>
      </div>
    </>
  );
}
