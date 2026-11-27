"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// three.js n'est téléchargé que si l'appareil et les préférences le permettent,
// après le chargement de la page (le LCP et le texte ne l'attendent jamais).
const Dust = dynamic(() => import("./DustScene"), { ssr: false });

function canRun() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const c = navigator.connection;
  if (c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ""))) return false;
  if ((navigator.hardwareConcurrency || 4) < 4 || (navigator.deviceMemory || 4) < 4) return false;
  try {
    const cv = document.createElement("canvas");
    return !!(cv.getContext("webgl2") || cv.getContext("webgl"));
  } catch { return false; }
}

export default function HeroScene() {
  const host = useRef(null);
  const [go, setGo] = useState(false);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    if (!canRun()) return;
    let t;
    const start = () => { t = setTimeout(() => setGo(true), 1200); };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => { clearTimeout(t); window.removeEventListener("load", start); };
  }, []);
  useEffect(() => {
    const el = host.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={host} className="hero-scene" aria-hidden="true">
      {go && <Dust active={visible} />}
    </div>
  );
}
