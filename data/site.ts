// Contact details and social links used across the site.
// Edit here once and every page updates.

export const site = {
  name: "Smartcore Infosys Ltd",
  phone: "0706 268 5682",
  phoneHref: "tel:07062685682",
  email: "hello@smartcoreinfosys.com",
  socials: [
    { label: "Facebook", handle: "smartcoreacademy", href: "https://www.facebook.com/smartcoreacademy" },
    { label: "Instagram", handle: "smartcore.infosys", href: "https://www.instagram.com/smartcore.infosys" },
    // TODO: add real WhatsApp and LinkedIn links, or delete these two entries.
    { label: "WhatsApp", handle: "[WHATSAPP NUMBER]", href: "" },
    { label: "LinkedIn", handle: "[LINKEDIN PAGE]", href: "" },
  ],
} as const;

export const nav = [
  { href: "/services/", label: "Services" },
  { href: "/academy/", label: "Academy" },
  { href: "/about/", label: "About" },
];
