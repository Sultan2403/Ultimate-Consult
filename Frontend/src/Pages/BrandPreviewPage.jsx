// TEMPORARY: side-by-side evaluation of the three candidate brand directions.
// Delete this page (and its route) once a direction is chosen.
import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  CalendarClock,
  FileText,
  Handshake,
  Moon,
  Phone,
  Mail,
  Sun,
  Users,
} from "lucide-react";
import Button from "../Components/UI/Button";
import Field from "../Components/UI/Field";
import StatusPill from "../Components/UI/StatusPill";
import { cn } from "../Helpers/Utils/cn";

const BRANDS = [
  { key: "ledger", letter: "A", name: "Ledger", fonts: "Source Serif 4 · IBM Plex Sans" },
  { key: "meridian", letter: "B", name: "Meridian", fonts: "Manrope · Inter" },
  { key: "harmattan", letter: "C", name: "Harmattan", fonts: "Bricolage Grotesque · Figtree" },
];

const SERVICES = [
  { icon: BookOpen, title: "Bookkeeping & accounts", desc: "Every transaction recorded and reconciled monthly, so your books are ready whenever a bank or investor asks." },
  { icon: FileText, title: "Tax preparation & filing", desc: "VAT, PAYE and company income tax returns prepared and filed before the deadline, every time." },
  { icon: Users, title: "Payroll", desc: "Salaries calculated with pension and PAYE deductions handled, plus payslips for your staff." },
  { icon: BriefcaseBusiness, title: "Business registration", desc: "CAC registration, TIN and the paperwork needed to make your business official." },
  { icon: Handshake, title: "Advisory & budgeting", desc: "Cash-flow forecasts and budgets that show you what you can afford before you spend it." },
];

const STEPS = [
  { title: "Book a consultation", desc: "Tell us about your business and where your books stand today." },
  { title: "We review your records", desc: "We sort out what's missing, catch up on overdue filings and set up a monthly routine." },
  { title: "Monthly reports, filed returns", desc: "You get a clear report each month, and every return goes in on time." },
];

const CONSULTATIONS = [
  { name: "Adaeze Okafor", business: "Ada's Kitchen Ltd", date: "04 Dec 2026", status: "Pending" },
  { name: "Tunde Bakare", business: "Bakare Logistics", date: "29 Nov 2026", status: "Completed" },
  { name: "Halima Yusuf", business: "Yusuf Pharmacy Ltd", date: "21 Nov 2026", status: "Cancelled" },
];

const SWATCHES = ["bg", "surface", "surface-2", "text", "muted", "border", "border-strong", "primary", "on-primary", "accent", "success", "warning", "error"];

function channelsToHex(value) {
  const parts = value.trim().split(/\s+/).map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return "";
  return "#" + parts.map((n) => n.toString(16).padStart(2, "0")).join("").toUpperCase();
}

function SectionLabel({ children }) {
  return <p className="text-label-caps uppercase text-uc-accent">{children}</p>;
}

/* ---------------- Toolbar ---------------- */

function Toolbar({ brand, theme, onBrand, onTheme }) {
  return (
    <div className="sticky top-0 z-50 border-b border-uc-border bg-uc-surface/90 backdrop-blur">
      <div className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-body-sm text-uc-muted hover:text-uc-text">
            ← Site
          </Link>
          <span className="text-body-sm font-semibold">Brand preview</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div role="radiogroup" aria-label="Brand direction" className="flex rounded-ui border border-uc-border bg-uc-surface-2 p-1">
            {BRANDS.map((b) => (
              <button
                key={b.key}
                type="button"
                role="radio"
                aria-checked={brand === b.key}
                onClick={() => onBrand(b.key)}
                className={cn(
                  "rounded-ui px-3 py-1.5 text-body-sm font-semibold transition-colors",
                  brand === b.key ? "bg-uc-surface text-uc-text shadow-sm" : "text-uc-muted hover:text-uc-text",
                )}
              >
                {b.letter} · {b.name}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onTheme(theme === "dark" ? "light" : "dark")}
            className="inline-flex h-9 items-center gap-2 rounded-ui border border-uc-border px-3 text-body-sm font-semibold text-uc-muted hover:text-uc-text"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            {theme === "dark" ? "Light" : "Dark"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Sample site ---------------- */

function SampleHeader() {
  return (
    <header className="border-b border-uc-border bg-uc-bg">
      <nav className="mx-auto flex h-16 max-w-content items-center justify-between px-4 sm:px-6">
        <span className="font-display text-headline-md">Ultimate Consult</span>
        <div className="hidden items-center gap-8 text-body-sm text-uc-muted md:flex">
          <span className="font-semibold text-uc-text">Services</span>
          <span>How it works</span>
          <span>About</span>
          <span>Contact</span>
        </div>
        <Button size="sm">Book a consultation</Button>
      </nav>
    </header>
  );
}

function SampleHero() {
  return (
    <section className="mx-auto grid max-w-content items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:py-24">
      <div className="flex flex-col gap-6">
        <SectionLabel>Accounting for Nigerian small businesses</SectionLabel>
        <h1 className="font-display text-display-xl text-balance">Clean books, taxes filed on time, and no surprise penalties.</h1>
        <p className="max-w-prose text-body-lg text-uc-muted">
          Bookkeeping, tax filing and payroll handled by accountants you can actually reach. You run the business. We keep it
          compliant.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button size="lg">
            Book a consultation <ArrowRight size={17} />
          </Button>
          <Button size="lg" variant="secondary">
            See our services
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="rounded-card border border-uc-border bg-uc-surface p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-label-caps uppercase text-uc-muted">Monthly report · November</p>
            <StatusPill status="Completed" />
          </div>
          <dl className="mt-5 grid grid-cols-[1fr_auto] gap-x-6 gap-y-2.5 font-mono text-body-md tnum">
            <dt className="text-uc-muted">Revenue</dt>
            <dd className="text-right">₦4,812,350.00</dd>
            <dt className="text-uc-muted">Expenses</dt>
            <dd className="text-right">₦3,106,900.00</dd>
            <dt className="text-uc-muted">Output VAT 7.5%</dt>
            <dd className="text-right">₦360,926.25</dd>
            <dt className="border-t border-uc-border pt-2.5 font-medium">Net profit</dt>
            <dd className="border-t border-uc-border pt-2.5 text-right font-medium text-uc-success">₦1,705,450.00</dd>
          </dl>
        </div>

        <div className="rounded-card border border-uc-border bg-uc-surface-2 p-5">
          <div className="flex items-center gap-2 text-body-sm font-semibold">
            <CalendarClock size={16} className="text-uc-accent" /> Upcoming deadlines
          </div>
          <ul className="mt-3 flex flex-col gap-2 text-body-sm">
            <li className="flex justify-between gap-4">
              <span>PAYE remittance</span>
              <span className="font-mono tnum text-uc-warning">10 Jan</span>
            </li>
            <li className="flex justify-between gap-4">
              <span>VAT return</span>
              <span className="font-mono tnum">21 Jan</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function SampleServices() {
  return (
    <section className="border-y border-uc-border bg-uc-surface">
      <div className="mx-auto flex max-w-content flex-col gap-10 px-4 py-16 sm:px-6 lg:py-24">
        <div className="flex max-w-2xl flex-col gap-3">
          <SectionLabel>Services</SectionLabel>
          <h2 className="font-display text-display-lg text-balance">Everything your business owes the taxman, and everything it needs to know.</h2>
        </div>
        <div className="grid gap-px overflow-hidden rounded-card border border-uc-border bg-uc-border sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, desc }) => (
            <article key={title} className="flex flex-col gap-3 bg-uc-surface p-6 transition-colors hover:bg-uc-surface-2">
              <Icon size={22} className="text-uc-primary" />
              <h3 className="font-display text-headline-md">{title}</h3>
              <p className="text-body-md text-uc-muted">{desc}</p>
            </article>
          ))}
          <article className="flex flex-col justify-between gap-4 bg-uc-primary p-6 text-uc-on-primary">
            <h3 className="font-display text-headline-md">Not sure what you need?</h3>
            <p className="text-body-md opacity-85">A first consultation tells you exactly where your books stand.</p>
            <a href="#contact" className="inline-flex items-center gap-2 text-body-md font-semibold underline-offset-4 hover:underline">
              Book a consultation <ArrowRight size={16} />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

function SampleSteps() {
  return (
    <section className="mx-auto flex max-w-content flex-col gap-10 px-4 py-16 sm:px-6 lg:py-24">
      <div className="flex max-w-2xl flex-col gap-3">
        <SectionLabel>How it works</SectionLabel>
        <h2 className="font-display text-display-lg text-balance">From a shoebox of receipts to monthly reports.</h2>
      </div>
      <ol className="grid gap-8 md:grid-cols-3">
        {STEPS.map((step, i) => (
          <li key={step.title} className="flex flex-col gap-3 border-t-2 border-uc-primary pt-5">
            <span className="font-mono text-body-sm text-uc-accent tnum">Step {i + 1}</span>
            <h3 className="font-display text-headline-md">{step.title}</h3>
            <p className="text-body-md text-uc-muted">{step.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function SampleContact() {
  return (
    <section id="contact" className="mx-auto max-w-content px-4 pb-16 sm:px-6 lg:pb-24">
      <div className="grid overflow-hidden rounded-card border border-uc-border bg-uc-surface lg:grid-cols-[2fr_3fr]">
        <div className="flex flex-col gap-6 bg-uc-surface-2 p-8 lg:p-10">
          <h2 className="font-display text-display-md text-balance">Tell us about your business.</h2>
          <p className="text-body-md text-uc-muted">We reply within one working day.</p>
          <div className="flex flex-col gap-4 text-body-md">
            <span className="flex items-center gap-3">
              <Phone size={17} className="text-uc-primary" /> +234 818 8255 882
            </span>
            <span className="flex items-center gap-3">
              <Mail size={17} className="text-uc-primary" /> hello@ultimateconsult.com.ng
            </span>
          </div>
        </div>
        <form className="grid gap-5 p-8 sm:grid-cols-2 lg:p-10" onSubmit={(e) => e.preventDefault()}>
          <Field label="First name" defaultValue="Adaeze" />
          <Field label="Last name" defaultValue="Okafor" />
          <Field label="Email address" defaultValue="ada@kitchen" error="Enter a full email address, like ada@business.com" />
          <Field label="Phone number" placeholder="+234 800 000 0000" hint="Include the country code" />
          <Field className="sm:col-span-2" label="Business name" placeholder="Company Ltd" />
          <Field className="sm:col-span-2" label="What do you need help with?" multiline placeholder="We're behind on VAT filings and need monthly bookkeeping…" />
          <div className="sm:col-span-2">
            <Button type="submit" size="lg" className="w-full sm:w-auto">
              Send inquiry
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}

/* ---------------- System reference ---------------- */

function Swatches({ deps }) {
  const ref = useRef(null);
  const [hexes, setHexes] = useState({});

  useEffect(() => {
    if (!ref.current) return;
    const styles = getComputedStyle(ref.current);
    setHexes(Object.fromEntries(SWATCHES.map((k) => [k, channelsToHex(styles.getPropertyValue(`--uc-${k}`))])));
  }, [deps]);

  return (
    <div ref={ref} className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
      {SWATCHES.map((k) => (
        <div key={k} className="flex min-w-0 flex-col gap-1.5">
          <div className="h-12 rounded-ui border border-uc-border" style={{ background: `rgb(var(--uc-${k}))` }} />
          <span className="text-body-sm font-semibold">{k}</span>
          <code className="font-mono text-body-sm text-uc-muted">{hexes[k]}</code>
        </div>
      ))}
    </div>
  );
}

function SystemReference({ brand, theme }) {
  const current = BRANDS.find((b) => b.key === brand);

  return (
    <section className="border-t border-uc-border bg-uc-surface">
      <div className="mx-auto flex max-w-content flex-col gap-12 px-4 py-16 sm:px-6">
        <div className="flex flex-col gap-2">
          <SectionLabel>System</SectionLabel>
          <h2 className="font-display text-display-md">
            {current.letter} · {current.name} <span className="text-uc-muted">({theme})</span>
          </h2>
          <p className="text-body-md text-uc-muted">{current.fonts} · IBM Plex Mono for figures</p>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-headline-sm font-semibold">Colour tokens</h3>
          <Swatches deps={`${brand}-${theme}`} />
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-headline-sm font-semibold">Type scale</h3>
          <div className="flex flex-col divide-y divide-uc-border rounded-card border border-uc-border">
            {[
              ["display-xl", "font-display text-display-xl", "Grow with confidence"],
              ["display-lg", "font-display text-display-lg", "Specialised financial services"],
              ["display-md", "font-display text-display-md", "Tell us about your business"],
              ["headline-md", "font-display text-headline-md", "Tax preparation & filing"],
              ["body-lg", "text-body-lg", "Bookkeeping, tax filing and payroll handled by accountants you can reach."],
              ["body-md", "text-body-md", "Every transaction recorded and reconciled monthly."],
              ["body-sm", "text-body-sm text-uc-muted", "We reply within one working day."],
              ["label-caps", "text-label-caps uppercase text-uc-accent", "Monthly report"],
              ["mono", "font-mono text-body-md tnum", "₦4,812,350.00   ₦360,926.25"],
            ].map(([name, cls, sample]) => (
              <div key={name} className="grid items-baseline gap-2 p-4 sm:grid-cols-[120px_1fr]">
                <code className="font-mono text-body-sm text-uc-muted">{name}</code>
                <span className={cn(cls, "min-w-0")}>{sample}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h3 className="text-headline-sm font-semibold">Buttons</h3>
            <div className="flex flex-wrap gap-3">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Cancel consultation</Button>
              <Button disabled>Disabled</Button>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-headline-sm font-semibold">Status</h3>
            <div className="flex flex-wrap gap-3">
              <StatusPill status="Pending" />
              <StatusPill status="Completed" />
              <StatusPill status="Cancelled" />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-headline-sm font-semibold">Admin · consultations</h3>
          <div className="overflow-x-auto rounded-card border border-uc-border">
            <table className="w-full min-w-[560px] text-left text-body-md">
              <thead className="bg-uc-surface-2 text-label-caps uppercase text-uc-muted">
                <tr>
                  <th className="px-4 py-3 font-semibold">Client</th>
                  <th className="px-4 py-3 font-semibold">Business</th>
                  <th className="px-4 py-3 font-semibold">Received</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-uc-border">
                {CONSULTATIONS.map((c) => (
                  <tr key={c.name} className="hover:bg-uc-surface-2/60">
                    <td className="px-4 py-3 font-semibold">{c.name}</td>
                    <td className="px-4 py-3 text-uc-muted">{c.business}</td>
                    <td className="px-4 py-3 font-mono text-body-sm tnum text-uc-muted">{c.date}</td>
                    <td className="px-4 py-3">
                      <StatusPill status={c.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Page ---------------- */

export default function BrandPreviewPage() {
  const [params, setParams] = useSearchParams();
  const brand = BRANDS.some((b) => b.key === params.get("brand")) ? params.get("brand") : "ledger";
  const theme = params.get("theme") === "dark" ? "dark" : "light";

  const update = (next) => setParams({ brand, theme, ...next }, { replace: true });

  return (
    <div data-brand={brand} data-theme={theme} className="min-h-screen w-full bg-uc-bg font-body text-uc-text antialiased">
      <Toolbar brand={brand} theme={theme} onBrand={(b) => update({ brand: b })} onTheme={(t) => update({ theme: t })} />
      <SampleHeader />
      <SampleHero />
      <SampleServices />
      <SampleSteps />
      <SampleContact />
      <SystemReference brand={brand} theme={theme} />
    </div>
  );
}
