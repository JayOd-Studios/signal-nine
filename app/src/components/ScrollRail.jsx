"use client";

import { useEffect, useRef } from "react";

const TICKS = Array.from({ length: 12 }, (_, index) => index);

export default function ScrollRail() {
  const fills = useRef([]);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;

      fills.current.forEach((node, index) => {
        if (!node) return;
        const fill = Math.min(1, Math.max(0, progress * TICKS.length - index));
        node.style.transform = `scaleX(${fill.toFixed(3)})`;
      });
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
  }, []);

  return (
    <div className="side-ticks" aria-hidden="true">
      {TICKS.map((index) => (
        <span className="side-tick" key={index}>
          <i
            ref={(node) => {
              fills.current[index] = node;
            }}
          />
        </span>
      ))}
    </div>
  );
}
