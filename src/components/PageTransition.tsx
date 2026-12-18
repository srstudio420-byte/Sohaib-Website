"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Wraps every page (via app/template.tsx): a black curtain lifts away while
 * the new page fades up into place.
 */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
