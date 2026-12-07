import Reveal from "../../UI/Reveal";
import SectionHeading from "../../UI/SectionHeading";
import { PROBLEMS } from "../../../Content/site";

export default function Problems_Sec() {
  return (
    <section aria-labelledby="problems-title" className="border-y border-uc-border-base bg-uc-canvas px-5 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-content">
        <SectionHeading id="problems-title" eyebrow="Sound familiar?" title="Most growing businesses hit the same walls." />

        {/* Revealed as one block: the 1px gaps show the grid's background as divider lines,
            so fading cards individually would flash that background. */}
        <Reveal
          as="ol"
          className="mt-12 grid gap-px overflow-hidden rounded-card border border-uc-border-base bg-uc-border-base sm:grid-cols-2"
        >
          {PROBLEMS.map((problem, index) => (
            <li key={problem.title} className="bg-uc-surface-layer-1 p-6 sm:p-8">
              <p className="font-mono text-figure-sm text-uc-accent-text tnum">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-headline-md text-uc-text-primary">{problem.title}</h3>
              <p className="mt-2 text-body-md text-uc-text-secondary">{problem.desc}</p>
            </li>
          ))}
        </Reveal>

        <p className="mt-8 max-w-prose text-body-lg text-uc-text-primary">
          These are exactly the problems we fix, often starting from nothing more than a box of receipts.
        </p>
      </div>
    </section>
  );
}
