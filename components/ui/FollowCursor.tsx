"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

export function FollowCursor() {
  const [mounted, setMounted] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setMounted(true);

    const handleMove = (e: MouseEvent) => setMouse({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setPos((p) => ({
        x: p.x + (mouse.x - p.x) * 0.12,
        y: p.y + (mouse.y - p.y) * 0.12,
      }));
    });
    return () => cancelAnimationFrame(frame);
  }, [mouse]);

  const isFinePointer =
    typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!mounted || !isFinePointer || prefersReduced) return null;

  return (
    <motion.div
      animate={{ x: pos.x, y: pos.y }}
      className="fixed z-[9999] pointer-events-none mix-blend-overlay transition-opacity duration-300"
      style={{
        width: 10,
        height: 10,
        borderRadius: "50%",
        background: "oklch(0.65 0.22 264 / 0.35)",
        opacity: 1,
        transform: "translate(-50%, -50%)",
      }}
    />
  );
}
