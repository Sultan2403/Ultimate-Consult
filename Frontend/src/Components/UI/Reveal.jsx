import { motion } from "motion/react";

// Shared motion primitives. Reduced motion is handled once by <MotionConfig reducedMotion="user"> in App.jsx:
// for those users, movement (y, scale) is skipped and only the opacity fade plays.

const EASE = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -60px 0px" };

/** Fades and lifts its children once, when they scroll into view. */
export default function Reveal({ as = "div", delay = 0, y = 16, className, children, ...props }) {
  const Component = motion[as];

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.55, delay, ease: EASE }}
      {...props}
    >
      {children}
    </Component>
  );
}

/** Reveals its StaggerItem children one after another when the group scrolls into view. */
export function Stagger({ as = "div", stagger = 0.08, delay = 0, className, children, ...props }) {
  const Component = motion[as];

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      {...props}
    >
      {children}
    </Component>
  );
}

/** One step of a Stagger group: fade up. */
export function StaggerItem({ as = "div", y = 16, className, children, ...props }) {
  const Component = motion[as];

  return (
    <Component
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
      }}
      {...props}
    >
      {children}
    </Component>
  );
}
