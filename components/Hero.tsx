import Link from "next/link";
import { nav } from "@/data/site";

type Props = {
  title: string;
  lede?: string;
  current?: string; // href of the active nav item
  variant?: "home" | "inner";
  contactHref?: string;
  children?: React.ReactNode; // buttons
};

export default function Hero({ title, lede, current, variant = "inner", contactHref = "#contact", children }: Props) {
  return (
    <header className={`hero ${variant === "inner" ? "hero--inner" : ""}`}>
      <img className="hero__mark" src="/mark-white.png" alt="" aria-hidden="true" />
      <div className="wrap hero__bar">
        <Link href="/" className="hero__logo" aria-label="Smartcore Infosys home">
          <img src="/logo-white.png" alt="Smartcore Infosys Ltd" width={182} height={46} />
        </Link>
        <nav className="nav" aria-label="Main">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={current === item.href ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
          <a href={contactHref}>Contact</a>
        </nav>
      </div>
      <div className="wrap hero__body">
        <h1 className="display hero__title">{title}</h1>
        {lede && <p className="hero__lede">{lede}</p>}
        {children && <div className="btn-row">{children}</div>}
      </div>
    </header>
  );
}
