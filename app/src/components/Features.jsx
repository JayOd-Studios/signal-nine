"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { StickyScroll } from "@/components/ui/sticky-scroll-reveal";
import SectionLabel from "./SectionLabel.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { features } from "../content.js";
import { gsap, useGSAP } from "../gsap.js";

export default function Features() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);

  const handleActive = useCallback((index) => setActive(index), []);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const nightCard = section?.querySelector(".decision:last-child");
      const visual = section?.querySelector(".decision-visual");
      if (!nightCard || !visual) return undefined;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: nightCard,
            start: "top 72%",
            end: "top 34%",
            scrub: true
          }
        });

        timeline.to(section, { backgroundColor: "#0d0e0f", ease: "none", duration: 1 }, 0);
        timeline.to(
          visual,
          { filter: "brightness(0.42) saturate(0.72)", ease: "none", duration: 1 },
          0
        );
        timeline.to(section, { color: "#f2efe6", ease: "none", duration: 0.35 }, 0.5);

        return () => timeline.kill();
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [] }
  );

  return (
    <section
      className={`decisions${reduced && active === 2 ? " is-night" : ""}`}
      id="design"
      aria-labelledby="designTitle"
      ref={sectionRef}
    >
      <div className="decisions-inner">
        <header className="decisions-head">
          <SectionLabel>The design</SectionLabel>
          <SectionHeading id="designTitle" text="Three decisions, kept." />
        </header>

        <StickyScroll content={features} onActiveChange={handleActive} />
      </div>
    </section>
  );
}
