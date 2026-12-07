import { Check } from "lucide-react";
import { motion } from "motion/react";

// Illustrative figures only: they show the kind of report a client receives, not a real client's numbers.
const LINES = [
  { label: "Revenue", amount: "4,812,350.00" },
  { label: "Cost of sales", amount: "(2,106,900.00)", muted: true },
  { label: "Gross profit", amount: "2,705,450.00", rule: true },
  { label: "Operating expenses", amount: "(1,000,000.00)", muted: true },
];

const CHECKS = ["Bank accounts reconciled", "VAT return filed", "PAYE remitted"];

/** The site's signature visual: a monthly management report, set like a ledger page. */
export default function LedgerCard() {
  return (
    <figure className="relative rounded-card border border-uc-border-base bg-uc-surface-layer-1 shadow-raised">
      <div className="flex items-baseline justify-between gap-4 border-b border-uc-border-base px-5 py-4 sm:px-6">
        <div>
          <p className="text-label-caps uppercase text-uc-text-muted">Monthly management report</p>
          <p className="mt-1 font-display text-headline-md text-uc-text-primary">Profit &amp; loss</p>
        </div>
        <p className="font-mono text-figure-sm text-uc-text-muted tnum">NOV 2026</p>
      </div>

      <dl className="ledger-ruled px-5 py-2 sm:px-6">
        {LINES.map((line, index) => (
          <motion.div
            key={line.label}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 + index * 0.1, duration: 0.4 }}
            className={
              line.rule
                ? "flex h-8 items-center justify-between border-t border-uc-text-primary/60"
                : "flex h-8 items-center justify-between"
            }
          >
            <dt className={line.muted ? "text-body-sm text-uc-text-secondary" : "text-body-sm font-medium text-uc-text-primary"}>
              {line.label}
            </dt>
            <dd
              className={
                line.muted
                  ? "font-mono text-figure-sm text-uc-text-secondary tnum"
                  : "font-mono text-figure-sm text-uc-text-primary tnum"
              }
            >
              ₦{line.amount}
            </dd>
          </motion.div>
        ))}
        {/* The total: the one number the accent is for. Double rule, as in a set of accounts. */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-1 flex items-center justify-between border-y-[3px] border-double border-uc-accent py-2"
        >
          <dt className="text-body-sm font-semibold text-uc-text-primary">Operating profit</dt>
          <dd className="font-mono text-figure-lg text-uc-text-primary tnum">₦1,705,450.00</dd>
        </motion.div>
      </dl>

      <ul className="grid gap-2 border-t border-uc-border-base bg-uc-surface-layer-2/60 px-5 py-4 sm:grid-cols-3 sm:px-6">
        {CHECKS.map((item) => (
          <li key={item} className="flex items-center gap-2 text-body-sm text-uc-text-secondary">
            <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-uc-success/15 text-uc-success">
              <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
            </span>
            {item}
          </li>
        ))}
      </ul>

      <figcaption className="sr-only">Sample monthly profit and loss report with illustrative figures.</figcaption>
    </figure>
  );
}
