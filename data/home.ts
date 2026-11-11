// Home page content that still needs real details.
// Replace every [BRACKETED] value before going live.

export const clientLogos: { name: string; src?: string }[] = [
  { name: "[CLIENT LOGO]" },
  { name: "[CLIENT LOGO]" },
  { name: "[CLIENT LOGO]" },
  { name: "[CLIENT LOGO]" },
  { name: "[CLIENT LOGO]" },
  { name: "[CLIENT LOGO]" },
];

export type Project = {
  name: string;
  client: string;
  service: string;
  result: string;
  image?: string; // put files in /public/work/ and reference as "/work/file.jpg"
};

export const featuredProject: Project = {
  name: "[PROJECT NAME]",
  client: "[CLIENT NAME]",
  service: "IT & Software Engineering",
  result: "[WHAT WE BUILT AND WHAT CHANGED FOR THE CLIENT, IN ONE OR TWO SENTENCES]",
};

export const projects: Project[] = [
  { name: "[PROJECT NAME]", client: "[CLIENT NAME]", service: "Digital Marketing", result: "[ONE-LINE RESULT]" },
  { name: "[PROJECT NAME]", client: "[CLIENT NAME]", service: "Cybersecurity", result: "[ONE-LINE RESULT]" },
  { name: "[PROJECT NAME]", client: "[CLIENT NAME]", service: "Software Deployment", result: "[ONE-LINE RESULT]" },
];

export type Review = { quote: string; name: string; detail: string };

export const featuredReview: Review = {
  quote: "[A CLIENT'S REVIEW, IN THEIR OWN WORDS, TWO OR THREE SENTENCES]",
  name: "[CLIENT NAME]",
  detail: "[ROLE, BUSINESS NAME]",
};

export const reviews: Review[] = [
  { quote: "[A STUDENT'S REVIEW OF THEIR ACADEMY COURSE]", name: "[STUDENT NAME]", detail: "[COURSE] graduate" },
  { quote: "[A CLIENT'S REVIEW]", name: "[CLIENT NAME]", detail: "[BUSINESS NAME]" },
  { quote: "[A STUDENT'S REVIEW]", name: "[STUDENT NAME]", detail: "[COURSE] graduate" },
  { quote: "[A CLIENT'S REVIEW]", name: "[CLIENT NAME]", detail: "[BUSINESS NAME]" },
];
