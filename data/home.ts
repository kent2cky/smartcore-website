// Home page content that needs real details from Smartcore.
//
// Each section below only appears on the site once its list has at least
// one entry, so the site can go live now and these sections switch on as
// you add real clients, projects and reviews. Never add made-up reviews or
// clients: only real ones, with their permission.

export type ClientLogo = {
  name: string; // used as alt text
  src: string; // put the file in /public/clients/ and use "/clients/file.png"
};

// Example: { name: "Acme Ltd", src: "/clients/acme.png" }
export const clientLogos: ClientLogo[] = [];

export type Project = {
  name: string;
  client: string;
  service: string; // e.g. "IT & Software Engineering", "Cybersecurity"
  result: string; // one or two sentences: what you did and what changed
  image?: string; // put the file in /public/work/ and use "/work/file.jpg"
};

// The first project is shown large; the rest as smaller cards.
// Example:
// {
//   name: "Online ordering app",
//   client: "Acme Foods",
//   service: "IT & Software Engineering",
//   result: "A web app that lets customers order and pay online.",
//   image: "/work/acme.jpg",
// }
export const projects: Project[] = [];

export type Review = {
  quote: string; // the person's own words
  name: string;
  detail: string; // e.g. "CEO, Acme Ltd" or "Cybersecurity graduate"
};

// The first review is shown large; the rest as smaller cards.
// Example: { quote: "…", name: "Ada Obi", detail: "Software Development graduate" }
export const reviews: Review[] = [];
