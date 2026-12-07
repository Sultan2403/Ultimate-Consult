// Small, illustrative product-style scenes for the service cards. All figures are made up and
// purely decorative (aria-hidden); they show the kind of output a client gets, not real results.
import { Check } from "lucide-react";
import { cn } from "../../Helpers/Utils/cn";

function Frame({ label, children, className }) {
  return (
    <div
      aria-hidden="true"
      className={cn("relative h-40 overflow-hidden rounded-ui border border-uc-border-base bg-uc-surface-layer-2 p-4", className)}
    >
      <p className="text-label-caps uppercase text-uc-text-muted">{label}</p>
      {children}
    </div>
  );
}

const RECONCILED = [
  { account: "Main current account", amount: "1,240,500.00" },
  { account: "Petty cash", amount: "48,200.00" },
  { account: "Sales ledger", amount: "3,571,850.00" },
];

/** Accounting: bank accounts reconciled line by line. */
export function ReconcileVignette() {
  return (
    <Frame label="Bank reconciliation">
      <ul className="mt-3 space-y-1.5">
        {RECONCILED.map((row) => (
          <li
            key={row.account}
            className="flex items-center gap-3 rounded-ui border border-uc-border-base bg-uc-surface-layer-1 px-3 py-1.5"
          >
            <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-uc-success/15 text-uc-success">
              <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
            </span>
            <span className="min-w-0 flex-1 truncate text-body-sm text-uc-text-secondary">{row.account}</span>
            <span className="font-mono text-figure-sm text-uc-text-primary tnum">₦{row.amount}</span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

/** Tax: a month of the filing calendar, past returns filed and the next one scheduled. */
export function FilingVignette() {
  // Days 1–28 of a month: returns already filed, today, and the next return scheduled.
  const filed = new Set([7, 10, 21]);
  const today = 24;
  const due = 28;

  return (
    <Frame label="Filing calendar">
      <div className="mt-3 flex gap-4">
        <div className="grid flex-1 grid-cols-7 gap-1">
          {Array.from({ length: 28 }, (_, i) => i + 1).map((day) => (
            <span
              key={day}
              className={cn(
                "grid h-[1.125rem] place-items-center rounded-[4px] font-mono text-[9px] tnum",
                filed.has(day) && "bg-uc-success/15 text-uc-success",
                day === due && "bg-uc-accent text-uc-on-accent",
                day === today && "ring-1 ring-uc-primary",
                !filed.has(day) && day !== due && "bg-uc-surface-layer-1 text-uc-text-muted",
              )}
            >
              {day}
            </span>
          ))}
        </div>
        <ul className="hidden w-[7.5rem] shrink-0 space-y-2 text-body-sm sm:block">
          <li className="flex items-center gap-2 text-uc-text-secondary">
            <span className="h-2 w-2 rounded-sm bg-uc-success/60" />
            Filed
          </li>
          <li className="flex items-center gap-2 text-uc-text-secondary">
            <span className="h-2 w-2 rounded-sm bg-uc-accent" />
            Next return
          </li>
          <li className="rounded-ui border border-uc-border-base bg-uc-surface-layer-1 px-2 py-1.5">
            <span className="block text-[11px] font-semibold text-uc-text-primary">VAT return</span>
            <span className="block font-mono text-[11px] text-uc-accent-text tnum">Scheduled</span>
          </li>
        </ul>
      </div>
    </Frame>
  );
}

const MONTHS = [
  { m: "J", budget: 62, actual: 58 },
  { m: "F", budget: 62, actual: 66 },
  { m: "M", budget: 70, actual: 64 },
  { m: "A", budget: 70, actual: 61 },
  { m: "M", budget: 76, actual: 70 },
  { m: "J", budget: 76, actual: 68 },
];

/** Financial management: spend against budget, month by month. */
export function BudgetVignette() {
  return (
    <Frame label="Budget vs actual">
      <div className="absolute right-4 top-3.5 flex gap-3 text-[11px] text-uc-text-muted">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-sm border border-uc-border-strong" /> Budget
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-sm bg-uc-primary" /> Actual
        </span>
      </div>
      <div className="mt-3 flex h-[5.75rem] items-end gap-3 border-b border-uc-border-interactive px-1">
        {MONTHS.map((month, i) => (
          <div key={i} className="flex h-full flex-1 flex-col items-center justify-end">
            <div className="relative w-full max-w-[1.75rem]" style={{ height: `${month.budget}%` }}>
              <div className="absolute inset-0 rounded-t-[4px] border border-dashed border-uc-border-strong" />
              <div
                className={cn(
                  "absolute inset-x-[3px] bottom-0 rounded-t-[3px]",
                  month.actual > month.budget ? "bg-uc-warning" : "bg-uc-primary",
                )}
                style={{ height: `${(month.actual / month.budget) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-1 flex gap-3 px-1">
        {MONTHS.map((month, i) => (
          <span key={i} className="flex-1 text-center font-mono text-[10px] text-uc-text-muted">
            {month.m}
          </span>
        ))}
      </div>
    </Frame>
  );
}

/** Advisory: two scenarios compared before a decision. */
export function ScenarioVignette() {
  return (
    <Frame label="Scenario planning">
      <div className="absolute right-4 top-3.5 flex gap-3 text-[11px] text-uc-text-muted">
        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-3 bg-uc-accent" /> Plan A
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-3 border-t border-dashed border-uc-text-muted" /> Plan B
        </span>
      </div>
      <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="mt-2 h-[6.25rem] w-full overflow-visible">
        {[25, 50, 75].map((y) => (
          <line
            key={y}
            x1="0"
            x2="300"
            y1={y}
            y2={y}
            className="stroke-uc-border-base"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <path d="M0 80 C 50 76, 90 70, 130 58 S 220 30, 300 14 L 300 100 L 0 100 Z" className="fill-uc-accent/10" />
        <path
          d="M0 80 C 50 76, 90 70, 130 58 S 220 30, 300 14"
          fill="none"
          className="stroke-uc-accent"
          strokeWidth="2.5"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M0 80 C 60 78, 120 72, 170 66 S 250 58, 300 52"
          fill="none"
          className="stroke-uc-text-muted"
          strokeWidth="1.75"
          strokeDasharray="5 5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </Frame>
  );
}
