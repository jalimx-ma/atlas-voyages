"use client";
import { m, useScroll, useSpring } from "motion/react";

// Barre de lecture : scaleX seulement (compositeur), ressort léger.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, mass: 0.4 });
  return <m.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}
