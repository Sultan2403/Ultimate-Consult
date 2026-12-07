import { ArrowUpRight } from "lucide-react";
import Reveal from "../../UI/Reveal";
import SectionHeading from "../../UI/SectionHeading";
import { FOUNDER, MISSION, VALUES } from "../../../Content/site";
import { cn } from "../../../Helpers/Utils/cn";

function Portrait() {
  if (FOUNDER.photo) {
    return (
      <img
        src={FOUNDER.photo}
        alt={`${FOUNDER.name}, ${FOUNDER.credential}`}
        className="aspect-[4/5] w-full rounded-card border border-uc-border-base object-cover"
      />
    );
  }

  // Placeholder until a photo is supplied: initials on ruled paper.
  return (
    <div
      role="img"
      aria-label={`${FOUNDER.name}, ${FOUNDER.credential}`}
      className="ledger-ruled grid aspect-[4/5] w-full place-items-center rounded-card border border-uc-border-base bg-uc-surface-layer-1"
    >
      <span className="font-display text-[5.5rem] font-semibold leading-none tracking-tight text-uc-primary">{FOUNDER.initials}</span>
    </div>
  );
}

export default function About_Sec() {
  return (
    <section id="about" aria-labelledby="about-title" className="px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-content">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <Reveal className="mx-auto w-full max-w-sm lg:max-w-none">
            <Portrait />
            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-headline-md text-uc-text-primary">
                  {FOUNDER.name}, {FOUNDER.credential}
                </p>
                <p className="text-body-sm text-uc-text-secondary">{FOUNDER.role}</p>
              </div>
              <a
                href={FOUNDER.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 rounded-ui py-1 text-body-sm font-semibold text-uc-primary hover:underline"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </Reveal>

          <div>
            <SectionHeading id="about-title" eyebrow="About" title="Experienced, accountable and hands-on." />

            <div className="mt-6 max-w-prose space-y-4 text-body-lg text-uc-text-secondary">
              {FOUNDER.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-8 grid grid-cols-2 border-y border-uc-border-base">
              {FOUNDER.stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={cn("flex flex-col-reverse gap-1 py-5", index ? "border-l border-uc-border-base pl-6" : "pr-6")}
                >
                  <dt className="text-body-sm text-uc-text-secondary">{stat.label}</dt>
                  <dd className="font-display text-display-md text-uc-text-primary tnum">{stat.figure}</dd>
                </div>
              ))}
            </dl>

            <blockquote className="mt-8 border-l-2 border-uc-accent pl-5">
              <p className="text-label-caps uppercase text-uc-text-muted">Our mission</p>
              <p className="mt-2 font-display text-headline-lg font-medium text-uc-text-primary">{MISSION}</p>
            </blockquote>

            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Our values">
              {VALUES.map((value) => (
                <li key={value} className="rounded-ui border border-uc-border-interactive px-3 py-1 text-body-sm font-medium text-uc-text-secondary">
                  {value}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
