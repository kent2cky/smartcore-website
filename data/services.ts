export type Service = {
  id: string;
  name: string;
  summary: string; // short line used on the home page
  lead: string; // opening line on the Services page
  items: string[];
  accent: "primary" | "soft";
};

export const services: Service[] = [
  {
    id: "engineering",
    name: "IT & Software Engineering",
    summary: "Custom websites, web and mobile apps, and business software built around your needs.",
    lead: "Software built around how your business already works, not the other way round.",
    items: ["Business websites", "Web applications", "Mobile apps", "Custom business software"],
    accent: "primary",
  },
  {
    id: "security",
    name: "Cybersecurity",
    summary: "Protect your data, systems and customers from hackers, fraud and data loss.",
    lead: "Protect your data, your systems and your customers.",
    items: [
      "Protection from hackers",
      "Fraud prevention",
      "Backup and protection against data loss",
      // Add "Security checks and audits" here if you offer them.
    ],
    accent: "primary",
  },
  {
    id: "marketing",
    name: "Digital Marketing",
    summary: "Social media management, SEO, online ads and branding that bring in real customers.",
    lead: "Marketing that brings in real customers, not just likes.",
    items: ["Social media management", "Search engine optimisation (SEO)", "Online ads", "Branding"],
    accent: "primary",
  },
  {
    id: "deployment",
    name: "Software Solutions Deployment",
    summary: "We install, configure and support the right software for your business.",
    lead: "Already chose the software? We get it running.",
    items: ["Installation", "Configuration for your business", "Ongoing support"],
    accent: "soft",
  },
  {
    id: "consultancy",
    name: "IT Consultancy",
    summary: "Expert advice to help you choose, plan and invest in the right technology.",
    lead: "Advice before you spend, so you buy the right technology once.",
    items: ["Choosing the right tools", "Planning a technology project", "Deciding where to invest"],
    accent: "soft",
  },
];
