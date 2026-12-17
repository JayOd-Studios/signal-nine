"use client";

import { useEffect, useRef, useState } from "react";
import { useMotion } from "../motion.jsx";

export default function ScrollRail() {
  const motion = useMotion();
  const [mounted, setMounted] = useState(false);
  const railRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!motion || !mounted) return;
    let ticking = false;

    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (railRef.current) railRef.current.style.transform = `scaleY(${ratio.toFixed(4)})`;
      ticking = false;
    };

    const request = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [motion, mounted]);

  if (!motion || !mounted) return null;

  return (
    <div className="time-rail" aria-hidden="true">
      <span ref={railRef}></span>
    </div>
  );
}
