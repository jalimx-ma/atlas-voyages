"use client";
import { m, useScroll, useSpring, useMotionValueEvent } from "motion/react";
import { useRef } from "react";

const PATH = "M60 70 C 120 120, 150 190, 235 215 S 330 330, 300 420 S 360 540, 470 590";
const STOPS = [
  { t: 0, x: 60, y: 70, name: "Marrakech" },
  { t: 0.32, x: 235, y: 215, name: "Aït Ben Haddou" },
  { t: 0.66, x: 300, y: 420, name: "Gorges du Dadès" },
  { t: 1, x: 470, y: 590, name: "Merzouga" },
];

// Itinéraire dessiné au fil du scroll : pathLength + un point qui suit le tracé.
export default function RouteLine() {
  const box = useRef(null);
  const path = useRef(null);
  const dot = useRef(null);
  const { scrollYProgress } = useScroll({ target: box, offset: ["start 75%", "end 55%"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.6 });
  useMotionValueEvent(p, "change", (v) => {
    const el = path.current;
    if (!el || !dot.current) return;
    const pt = el.getPointAtLength(Math.max(0, Math.min(1, v)) * el.getTotalLength());
    dot.current.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
  });
  return (
    <div ref={box} className="route-map">
      <svg viewBox="0 0 540 660" role="img" aria-label="Carte stylisée de l'itinéraire Marrakech, Aït Ben Haddou, gorges du Dadès, Merzouga">
        <path d={PATH} className="route-ghost" fill="none" />
        <m.path ref={path} d={PATH} className="route-line" fill="none" style={{ pathLength: p }} />
        {STOPS.map((s) => (
          <g key={s.name} transform={`translate(${s.x} ${s.y})`}>
            <circle r="7" className="route-stop" />
            <text x={s.x > 400 ? -16 : 18} y="5" textAnchor={s.x > 400 ? "end" : "start"} className="route-label">{s.name}</text>
          </g>
        ))}
        <g ref={dot} transform="translate(60 70)">
          <circle r="13" className="route-halo" />
          <circle r="6" className="route-dot" />
        </g>
      </svg>
    </div>
  );
}
