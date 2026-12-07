import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Button from "../../UI/Button";
import LedgerCard from "./LedgerCard";
import { FOUNDER, TAGLINE } from "../../../Content/site";

const CREDENTIALS = [
  `${FOUNDER.name}, ${FOUNDER.credential}`,
  "15+ years in finance",
  "Built for SMEs",
];

export default function HeroSec() {
  const reduce = useReducedMotion();
  const enter = (delay) =>
    reduce ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] } };

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden px-5 pb-20 pt-28 sm:px-8 lg:pb-28 lg:pt-36">
      <div className="mx-auto grid max-w-content items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <motion.p {...enter(0)} className="flex items-center gap-3 text-label-caps uppercase text-uc-accent-text">
            <span className="h-px w-6 bg-uc-accent" aria-hidden="true" />
            {TAGLINE}
          </motion.p>

          <motion.h1 {...enter(0.05)} id="hero-title" className="mt-5 text-balance font-display text-display-xl text-uc-text-primary">
            Clear books, on-time taxes, and numbers you can run your business on.
          </motion.h1>

          <motion.p {...enter(0.1)} className="mt-6 max-w-prose text-pretty text-body-lg text-uc-text-secondary">
            Ultimate Consult sets up and runs accounting, tax compliance and financial management for small and
            medium-sized businesses, so you always know where your money is and what to do next.
          </motion.p>

          <motion.div {...enter(0.15)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="#contact" size="lg">
              Book a consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="#services" size="lg" variant="secondary">
              See our services
            </Button>
          </motion.div>

          <motion.ul {...enter(0.2)} className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-uc-border-base pt-6">
            {CREDENTIALS.map((item) => (
              <li key={item} className="flex items-center gap-2 text-body-sm font-medium text-uc-text-secondary">
                <span className="h-1.5 w-1.5 rotate-45 bg-uc-accent" aria-hidden="true" />
                {item}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div {...enter(0.15)} className="relative">
          {/* A second sheet behind the report, offset like a stack of working papers. */}
          <div
            className="absolute inset-0 translate-x-3 translate-y-3 rounded-card border border-uc-border-base bg-uc-canvas"
            aria-hidden="true"
          />
          <LedgerCard />
        </motion.div>
      </div>
    </section>
  );
}
