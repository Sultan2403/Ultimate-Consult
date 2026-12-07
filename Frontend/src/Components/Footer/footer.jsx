import Logo from "../UI/Logo";
import { CONTACT, TAGLINE } from "../../Content/site";

const currYear = new Date().getFullYear();

const LINKS = [
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-uc-surface-inverse px-5 pt-14 sm:px-8">
      <div className="mx-auto grid max-w-content gap-10 pb-12 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Logo inverse />
          <p className="mt-4 max-w-xs text-body-md text-uc-text-on-inverse-muted">
            Accounting, tax compliance, financial management and business advisory for small and medium-sized businesses.
          </p>
          <p className="mt-4 font-display text-headline-md text-uc-accent-on-inverse">{TAGLINE}</p>
        </div>

        <nav aria-label="Footer">
          <p className="text-label-caps uppercase text-uc-text-on-inverse-muted">Explore</p>
          <ul className="mt-4 space-y-2.5">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-body-md text-uc-text-on-inverse hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-label-caps uppercase text-uc-text-on-inverse-muted">Contact</p>
          <ul className="mt-4 space-y-2.5 text-body-md">
            <li>
              <a href={CONTACT.phoneHref} className="font-mono text-uc-text-on-inverse tnum hover:underline">
                {CONTACT.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={CONTACT.emailHref} className="break-all text-uc-text-on-inverse hover:underline">
                {CONTACT.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-content flex-col gap-2 border-t border-uc-border-on-inverse py-6 text-body-sm text-uc-text-on-inverse-muted sm:flex-row sm:justify-between">
        <p>© {currYear} Ultimate Consult. All rights reserved.</p>
      </div>
    </footer>
  );
}
