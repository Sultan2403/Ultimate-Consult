import { ArrowUpRight } from "lucide-react";
import Reveal, { Stagger, StaggerItem } from "../../UI/Reveal";
import { motion } from "motion/react";
import MeridianArcs from "../../Visuals/MeridianArcs";
import SectionHeading from "../../UI/SectionHeading";
import { FOUNDER, MISSION, VALUES } from "../../../Content/site";
import { cn } from "../../../Helpers/Utils/cn";

function Portrait() {
  if (FOUNDER.photo) {
    return (
      // The source is a full-length shot; zoom towards the upper body so the face carries the frame.
      <div className="aspect-[4/5] w-full overflow-hidden rounded-card border border-uc-border-base">
        <img
          src={FOUNDER.photo}
          alt={`${FOUNDER.name}, ${FOUNDER.credential}, founder of Ultimate Consult`}
          width="768"
          height="1020"
          loading="lazy"
          decoding="async"
          className="h-full w-full origin-[50%_30%] scale-[1.3] object-cover object-[50%_30%]"
        />
      </div>
    );
  }

  // Placeholder until a photo is supplied: initials on a navy panel with the meridian motif.
  return (
    <div
      role="img"
      aria-label={`${FOUNDER.name}, ${FOUNDER.credential}`}
      className="relative grid aspect-[4/5] w-full place-items-center overflow-hidden rounded-card bg-uc-surface-inverse"
    >
      <MeridianArcs className="absolute -bottom-1/4 -right-1/3 h-[130%] text-uc-text-on-inverse/10" />
      <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-uc-accent-on-inverse/15 blur-3xl" aria-hidden="true" />
      <span className="relative font-display text-[6rem] font-extrabold leading-none tracking-tight text-uc-text-on-inverse">
        {FOUNDER.initials}
      </span>
    </div>
  );
}

export default function About_Sec() {
  return (
    <section id="about" aria-labelledby="about-title" className="px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-content">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <Reveal className="mx-auto w-full max-w-sm lg:max-w-none">
            <div className="relative">
              <Portrait />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 8 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, type: "spring", stiffness: 260, damping: 20 }}
                className="absolute -right-3 bottom-6 flex items-center gap-3 rounded-card border border-uc-border-base bg-uc-surface-layer-1 px-4 py-3 shadow-raised"
              >
                <span className="font-display text-headline-lg text-uc-primary">{FOUNDER.credential}</span>
                <span className="text-body-sm leading-tight text-uc-text-secondary">
                  Fellow Chartered
                  <br />
                  Accountant
                </span>
              </motion.div>
            </div>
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

            <Reveal className="mt-6 max-w-prose space-y-4 text-body-lg text-uc-text-secondary">
              {FOUNDER.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>

            <Stagger as="dl" className="mt-8 grid grid-cols-2 border-y border-uc-border-base">
              {FOUNDER.stats.map((stat, index) => (
                <StaggerItem
                  key={stat.label}
                  className={cn("flex flex-col-reverse gap-1 py-5", index ? "border-l border-uc-border-base pl-6" : "pr-6")}
                >
                  <dt className="text-body-sm text-uc-text-secondary">{stat.label}</dt>
                  <dd className="font-display text-display-md text-uc-text-primary tnum">{stat.figure}</dd>
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal as="blockquote" className="mt-8 border-l-2 border-uc-accent pl-5">
              <p className="text-label-caps uppercase text-uc-text-muted">Our mission</p>
              <p className="mt-2 font-display text-headline-lg font-medium text-uc-text-primary">{MISSION}</p>
            </Reveal>

            <Stagger as="ul" stagger={0.06} className="mt-8 flex flex-wrap gap-2" aria-label="Our values">
              {VALUES.map((value) => (
                <StaggerItem
                  as="li"
                  y={8}
                  key={value}
                  className="rounded-ui border border-uc-border-interactive px-3 py-1 text-body-sm font-medium text-uc-text-secondary"
                >
                  {value}
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
}
