"use client";
import { m, useMotionValue, useSpring, useTransform } from "motion/react";

// Inclinaison 3D douce des photos au survol (souris uniquement).
export default function Tilt({ children, className }) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 180, damping: 20 });
  const sy = useSpring(py, { stiffness: 180, damping: 20 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [4, -4]);
  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const leave = () => { px.set(0); py.set(0); };
  return (
    <m.div className={className} style={{ rotateX, rotateY, transformPerspective: 900 }} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </m.div>
  );
}
