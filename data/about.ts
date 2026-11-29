// About page content. Anything left empty is hidden on the site.

// A few sentences on when and why Smartcore started. Each string is a paragraph.
export const story: string[] = [];

export type TeamMember = {
  name: string;
  role: string;
  photo?: string; // put the file in /public/team/ and use "/team/name.jpg"
};

// The team section only appears once this has at least one person.
// Example: { name: "Ada Obi", role: "Head of Academy", photo: "/team/ada.jpg" }
export const team: TeamMember[] = [];
