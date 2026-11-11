import { MAX_WEEKS, type Course, lengthLabel } from "@/data/courses";

// One square per week of class. Solid = guaranteed weeks,
// lighter = the longer end of a range, pale = unused.
export default function WeekSquares({ course, small = false }: { course: Course; small?: boolean }) {
  return (
    <span className={`weeks ${small ? "weeks--small" : ""}`} role="img" aria-label={lengthLabel(course)}>
      {Array.from({ length: MAX_WEEKS }, (_, i) => (
        <span key={i} className={i < course.minWeeks ? "on" : i < course.maxWeeks ? "maybe" : undefined} />
      ))}
    </span>
  );
}
