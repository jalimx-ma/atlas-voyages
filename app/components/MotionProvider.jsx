"use client";
import { LazyMotion, MotionConfig } from "motion/react";

// Fonctionnalités chargées en différé : le premier rendu n'attend pas Motion.
const loadFeatures = () => import("./motionFeatures").then((m) => m.default);

export default function MotionProvider({ children }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
