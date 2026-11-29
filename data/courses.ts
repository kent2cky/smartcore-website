// Smartcore Academy courses.
// minWeeks/maxWeeks drive the week-squares chart (max 18 squares per row).
// Use `label` when the length isn't counted in weeks.

export type Course = {
  name: string;
  minWeeks: number;
  maxWeeks: number;
  fee: string;
  label?: string;
  featured?: boolean; // shown on the home page
  // Optional details shown when someone picks the course on the Academy page.
  // Anything left out is simply not shown.
  nextStart?: string; // e.g. "12 January 2027"
  schedule?: string; // e.g. "Mon, Wed, Fri · 10am–1pm"
  topics?: string[]; // what students learn
};

// How students pay. Leave empty to show a general line instead.
// Example: "Pay in full, or in two instalments."
export const paymentOptions = "";

export type CourseGroup = { title: string; courses: Course[] };

export const MAX_WEEKS = 18;

export const courseGroups: CourseGroup[] = [
  {
    title: "Software and data",
    courses: [
      { name: "Software Development", minWeeks: 18, maxWeeks: 18, fee: "₦250,000", featured: true },
      { name: "Web Design for Beginners", minWeeks: 4, maxWeeks: 6, fee: "₦150,000" },
      { name: "Mobile App Development", minWeeks: 12, maxWeeks: 12, fee: "₦250,000" },
      { name: "No-Code Websites and Online Stores", minWeeks: 4, maxWeeks: 4, fee: "₦150,000" },
      { name: "Data Analysis with Excel and Power BI", minWeeks: 6, maxWeeks: 8, fee: "₦250,000" },
    ],
  },
  {
    title: "Security and IT",
    courses: [
      { name: "Cybersecurity", minWeeks: 12, maxWeeks: 12, fee: "₦250,000", featured: true },
      { name: "Cybersecurity Awareness for Staff", minWeeks: 0, maxWeeks: 1, fee: "₦100,000", label: "1–2 days" },
      { name: "Networking and IT Support", minWeeks: 8, maxWeeks: 12, fee: "₦250,000" },
    ],
  },
  {
    title: "Marketing and design",
    courses: [
      { name: "Sales Funnel Engineering", minWeeks: 12, maxWeeks: 12, fee: "₦150,000", featured: true },
      { name: "AI Content Creation", minWeeks: 4, maxWeeks: 4, fee: "₦100,000", featured: true },
      { name: "Social Media Management", minWeeks: 6, maxWeeks: 6, fee: "₦150,000" },
      { name: "Digital Ads", minWeeks: 4, maxWeeks: 4, fee: "₦50,000" },
      { name: "Graphic Design with Canva and Figma", minWeeks: 4, maxWeeks: 6, fee: "₦200,000" },
    ],
  },
  {
    title: "For business owners and beginners",
    courses: [
      { name: "Digital Skills for Business Owners", minWeeks: 2, maxWeeks: 4, fee: "₦100,000", label: "2–4 weeks, weekends" },
      { name: "Computer Basics and Microsoft Office", minWeeks: 4, maxWeeks: 4, fee: "₦100,000" },
    ],
  },
];

export const allCourses: Course[] = courseGroups.flatMap((g) => g.courses);
export const featuredCourses: Course[] = allCourses.filter((c) => c.featured);

export function lengthLabel(c: Course): string {
  if (c.label) return c.label;
  return c.minWeeks === c.maxWeeks ? `${c.minWeeks} weeks` : `${c.minWeeks}–${c.maxWeeks} weeks`;
}
