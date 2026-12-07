import { FileWarning, ReceiptText, UsersRound, WalletMinimal } from "lucide-react";
import Reveal, { Stagger, StaggerItem } from "../../UI/Reveal";
import SectionHeading from "../../UI/SectionHeading";
import { PROBLEMS } from "../../../Content/site";

// One icon per problem, in PROBLEMS order.
const ICONS = [ReceiptText, FileWarning, WalletMinimal, UsersRound];

export default function Problems_Sec() {
  return (
    <section aria-labelledby="problems-title" className="border-y border-uc-border-base bg-uc-canvas px-5 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-content">
        <SectionHeading id="problems-title" eyebrow="Sound familiar?" title="Most growing businesses hit the same walls." />

        {/* The 1px gaps show the grid's background as divider lines, so each cell stays solid and only its
            contents fade in (fading the cells themselves would flash that background). */}
        <Stagger
          as="ol"
          className="mt-12 grid gap-px overflow-hidden rounded-card border border-uc-border-base bg-uc-border-base sm:grid-cols-2"
        >
          {PROBLEMS.map((problem, index) => {
            const Icon = ICONS[index];
            return (
              <li key={problem.title} className="bg-uc-surface-layer-1 p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-ui bg-uc-warning/10 text-uc-warning">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="font-mono text-figure-sm text-uc-text-muted tnum">{String(index + 1).padStart(2, "0")}</p>
                </div>
                <h3 className="mt-5 text-headline-md text-uc-text-primary">{problem.title}</h3>
                <p className="mt-2 text-body-md text-uc-text-secondary">{problem.desc}</p>
              </li>
            );
          })}
        </Stagger>

        <Reveal as="p" className="mt-8 max-w-prose text-body-lg text-uc-text-primary">
          These are exactly the problems we fix, often starting from nothing more than a box of receipts.
        </Reveal>
      </div>
    </section>
  );
}
