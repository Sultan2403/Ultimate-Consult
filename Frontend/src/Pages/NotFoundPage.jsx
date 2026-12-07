import { ArrowLeft, MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import Button from "../Components/UI/Button";
import Logo from "../Components/UI/Logo";
import ThemeToggle from "../Components/UI/ThemeToggle";
import MeridianArcs from "../Components/Visuals/MeridianArcs";
import { Stagger, StaggerItem } from "../Components/UI/Reveal";

// "Ledger" lines for the 404 card: the missing page is the one line that doesn't reconcile.
const LINES = [
  { label: "Home", status: "Found" },
  { label: "Services", status: "Found" },
  { label: "This page", status: "Not found", missing: true },
];

export default function NotFoundPage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-uc-background">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 -top-20 h-[34rem] w-[34rem] rounded-full bg-uc-primary/10 blur-3xl" />
        <MeridianArcs className="absolute -bottom-64 -left-56 h-[48rem] w-[48rem] text-uc-primary/[0.08]" />
      </div>

      <header className="relative mx-auto flex h-16 w-full max-w-content items-center justify-between px-5 sm:px-8">
        <Link to="/" aria-label="Ultimate Consult home">
          <Logo />
        </Link>
        <ThemeToggle />
      </header>

      <main className="relative mx-auto grid w-full max-w-content flex-1 items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.2fr_1fr]">
        <Stagger stagger={0.09}>
          <StaggerItem as="p" className="font-mono text-figure-lg text-uc-accent-text tnum">
            Error 404
          </StaggerItem>
          <StaggerItem as="h1" className="mt-3 text-balance font-display text-display-xl text-uc-text-primary">
            This page isn&rsquo;t on the books.
          </StaggerItem>
          <StaggerItem as="p" className="mt-5 max-w-prose text-body-lg text-uc-text-secondary">
            The link may be out of date, or the address mistyped. Everything else is where you left it.
          </StaggerItem>
          <StaggerItem className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button to="/" size="lg">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to the home page
            </Button>
            <Button href="/#contact" size="lg" variant="secondary">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Contact us
            </Button>
          </StaggerItem>
        </Stagger>

        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, y: 24, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-sm rounded-card border border-uc-border-base bg-uc-surface-layer-1 p-5 shadow-raised"
        >
          <div className="flex items-baseline justify-between border-b border-uc-border-base pb-3">
            <span className="text-label-caps uppercase text-uc-text-muted">Reconciliation</span>
            <span className="font-mono text-figure-sm text-uc-text-muted tnum">REF 404</span>
          </div>
          <ul className="divide-y divide-uc-border-base">
            {LINES.map((line, index) => (
              <motion.li
                key={line.label}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.15, duration: 0.4 }}
                className="flex items-center justify-between py-3 text-body-sm"
              >
                <span className={line.missing ? "font-semibold text-uc-text-primary" : "text-uc-text-secondary"}>
                  {line.label}
                </span>
                <span
                  className={
                    line.missing
                      ? "rounded-ui bg-uc-warning/10 px-2 py-0.5 font-mono text-figure-sm text-uc-warning"
                      : "font-mono text-figure-sm text-uc-success"
                  }
                >
                  {line.status}
                </span>
              </motion.li>
            ))}
          </ul>
          <div className="mt-2 flex items-center justify-between border-t-[3px] border-double border-uc-accent pt-3">
            <span className="text-body-sm font-semibold text-uc-text-primary">Difference</span>
            <span className="font-mono text-figure-lg text-uc-text-primary tnum">1 page</span>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
