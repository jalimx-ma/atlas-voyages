"use client";
import { m } from "motion/react";
import { useEffect } from "react";

// Vrai seulement après la première hydratation : le premier chargement reste
// statique (LCP et rendu serveur intacts), seules les navigations s'animent.
let hydrated = false;

export default function PageTransition({ children }) {
  useEffect(() => { hydrated = true; }, []);
  return (
    <m.div
      initial={hydrated ? { opacity: 0, y: 10 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
