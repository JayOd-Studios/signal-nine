"use client";

import { useRef } from "react";

import ScrollReveal from "@/components/ScrollReveal";
import SectionLabel from "./SectionLabel.jsx";
import { gsap, useGSAP } from "../gsap.js";

const HEADLINE = "A clock should tell the time, then get out of the way.";

export default function Overview() {
  const sectionRef = useRef(null);
  const ruleRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ruleRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 84%",
              end: "top 30%",
              scrub: true
            }
          }
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section className="overview" id="overview" aria-label="The idea" ref={sectionRef}>
      <span className="rule-draw" ref={ruleRef} aria-hidden="true" />
      <SectionLabel>The idea</SectionLabel>

      <ScrollReveal
        splitBy="words"
        effect="fade"
        enableBlur
        baseOpacity={0.12}
        blurStrength={8}
        baseRotation={0}
        stagger={0.05}
        mode="scrub"
        smoothing={0}
        wordAnimationEnd="bottom 72%"
        containerClassName="idea-reveal"
        textClassName="idea-reveal-text"
      >
        {HEADLINE}
      </ScrollReveal>

      <div className="overview-grid">
        <p>
          Most desk objects are competing for attention. Signal Nine was designed around the
          opposite brief: be accurate, be quiet, and be worth looking at twice a day.
        </p>
        <p>
          One hand moves once a minute. There is no screen to glow at night, no firmware to
          update, and no companion app to abandon in eighteen months.
        </p>
      </div>
    </section>
  );
}
