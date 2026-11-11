const base = {
  width: 32,
  height: 32,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "#5B2EE0",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case "Facebook":
      return (
        <svg {...base}>
          <circle cx="12" cy="12" r="10" />
          <path d="M15 8h-2a2 2 0 0 0-2 2v12" />
          <line x1="8.5" y1="13" x2="15" y2="13" />
        </svg>
      );
    case "Instagram":
      return (
        <svg {...base}>
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "WhatsApp":
      return (
        <svg {...base}>
          <path d="M21 11.5a8.4 8.4 0 0 1-12.6 7.3L3 21l2.2-5.3A8.4 8.4 0 1 1 21 11.5z" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg {...base}>
          <rect x="2" y="2" width="20" height="20" rx="3" />
          <line x1="7" y1="10" x2="7" y2="17" />
          <line x1="7" y1="7" x2="7.01" y2="7" />
          <path d="M11 17v-4a2 2 0 0 1 4 0v4" />
          <line x1="11" y1="10" x2="11" y2="17" />
        </svg>
      );
    default:
      return null;
  }
}
