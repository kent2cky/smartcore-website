import Link from "next/link";
import { site } from "@/data/site";

export default function Footer() {
  const live = site.socials.filter((s) => s.href);
  return (
    <footer className="footer">
      <div className="wrap">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <nav aria-label="Footer">
          <Link href="/privacy/">Privacy policy</Link>
          {live.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
