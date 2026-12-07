import { ArrowRight, CalendarCheck } from "lucide-react";
import { motion } from "motion/react";
import Button from "../../UI/Button";
import MeridianArcs from "../../Visuals/MeridianArcs";
import LedgerCard from "./LedgerCard";
import { FOUNDER, TAGLINE } from "../../../Content/site";

const CREDENTIALS = [`${FOUNDER.name}, ${FOUNDER.credential}`, "15+ years in finance", "Built for SMEs"];

// Illustrative cash trend for the floating chip (decorative).
const CASH_POINTS = "0,30 14,27 28,28 42,22 56,23 70,17 84,15 98,9 112,6";

export default function HeroSec() {
  // Entrance on load. MotionConfig (App.jsx) reduces this to a plain fade for reduced-motion users.
  const enter = (delay, y = 14) => ({
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  });

  // Slow, small bob for the floating chips, offset so they don't move in sync.
  const float = (delay) => ({
    animate: { y: [0, -6, 0] },
    transition: { duration: 6, delay, repeat: Infinity, ease: "easeInOut" },
  });

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden px-5 pb-20 pt-28 sm:px-8 lg:pb-28 lg:pt-36"
    >
      {/* Backdrop: a soft primary glow behind the report and faint meridian lines. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 top-10 h-[38rem] w-[38rem] rounded-full bg-uc-primary/10 blur-3xl" />
        <MeridianArcs className="absolute -right-48 -top-24 h-[52rem] w-[52rem] text-uc-primary/[0.09]" />
      </div>

      <div className="relative mx-auto grid max-w-content items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.p {...enter(0)} className="flex items-center gap-3 text-label-caps uppercase text-uc-accent-text">
            <span className="h-px w-6 bg-uc-accent" aria-hidden="true" />
            {TAGLINE}
          </motion.p>

          <motion.h1
            {...enter(0.05)}
            id="hero-title"
            className="mt-5 text-balance font-display text-display-xl text-uc-text-primary"
          >
            Clear books, on-time taxes, and <span className="text-uc-primary">numbers you can run your business on.</span>
          </motion.h1>

          <motion.p {...enter(0.1)} className="mt-6 max-w-prose text-pretty text-body-lg text-uc-text-secondary">
            Ultimate Consult sets up and runs accounting, tax compliance and financial management for small and medium-sized
            businesses, so you always know where your money is and what to do next.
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
                <span className="h-1.5 w-1.5 rounded-full bg-uc-accent" aria-hidden="true" />
                {item}
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <motion.div {...enter(0.15, 20)}>
            <LedgerCard />
          </motion.div>

          {/* Floating chips: decorative, illustrative. Hidden on small screens to keep the card readable.
              The outer element handles the entrance, the inner one the slow float. */}
          <motion.div {...enter(0.45, 10)} aria-hidden="true" className="absolute -left-8 bottom-full -mb-3 hidden sm:block">
            <motion.div
              {...float(0)}
              className="flex items-center gap-3 rounded-card border border-uc-border-base bg-uc-surface-layer-1 py-2.5 pl-2.5 pr-4 shadow-raised"
            >
              <span className="grid h-9 w-9 place-items-center rounded-ui bg-uc-accent/15 text-uc-accent-text">
                <CalendarCheck className="h-[1.125rem] w-[1.125rem]" />
              </span>
              <span>
                <span className="block text-body-sm font-semibold text-uc-text-primary">PAYE remittance</span>
                <span className="block font-mono text-figure-sm text-uc-text-muted tnum">Scheduled · 10 Dec</span>
              </span>
            </motion.div>
          </motion.div>

          <motion.div {...enter(0.55, 10)} aria-hidden="true" className="absolute -bottom-16 -right-6 hidden w-52 sm:block">
            <motion.div
              {...float(1.5)}
              className="rounded-card border border-uc-border-base bg-uc-surface-layer-1 p-3.5 shadow-raised"
            >
              <div className="flex items-baseline justify-between">
                <span className="text-label-caps uppercase text-uc-text-muted">Cash position</span>
                <span className="font-mono text-figure-sm text-uc-success tnum">▲ 12%</span>
              </div>
              <svg viewBox="0 0 112 34" className="mt-2 h-9 w-full overflow-visible">
                <motion.polyline
                  points={`${CASH_POINTS} 112,34 0,34`}
                  className="fill-uc-primary/10"
                  stroke="none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.4, duration: 0.6 }}
                />
                {/* The line draws itself once the chip has arrived. */}
                <motion.polyline
                  points={CASH_POINTS}
                  fill="none"
                  className="stroke-uc-primary"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.8, duration: 1, ease: "easeInOut" }}
                />
                <motion.circle
                  cx="112"
                  cy="6"
                  r="3"
                  className="fill-uc-accent"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.8, duration: 0.3 }}
                />
              </svg>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
