// Contact details and social links used across the site.
// Edit here once and every page updates.

export const site = {
  name: "Smartcore Infosys Ltd",
  // The live address of the site, used for search engines and link previews.
  // Set NEXT_PUBLIC_SITE_URL in your host's settings if the domain differs.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://smartcoreinfosys.com").replace(/\/$/, ""),
  phone: "0706 268 5682",
  phoneHref: "tel:+2347062685682",
  email: "hello@smartcoreinfosys.com",
  // Leave empty to hide. Example: "Mon–Fri, 9am–5pm"
  openingHours: "",
  // Social cards only show when they have a link.
  // To add WhatsApp: { label: "WhatsApp", handle: "0706 268 5682", href: "https://wa.me/2347062685682" }
  socials: [
    { label: "Facebook", handle: "smartcoreacademy", href: "https://www.facebook.com/smartcoreacademy" },
    { label: "Instagram", handle: "smartcore.infosys", href: "https://www.instagram.com/smartcore.infosys" },
  ] as { label: string; handle: string; href: string }[],
};

export const nav = [
  { href: "/services/", label: "Services" },
  { href: "/academy/", label: "Academy" },
  { href: "/about/", label: "About" },
];
