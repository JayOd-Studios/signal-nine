"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import AnimatedContent from "@/components/AnimatedContent";
import { NumberTicker } from "@/components/ui/number-ticker";
import SectionLabel from "./SectionLabel.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { specs } from "../content.js";
import { gsap, useGSAP } from "../gsap.js";

const hoverSpring = { type: "spring", stiffness: 520, damping: 34, mass: 0.6 };

function SpecRow({ row }) {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const active = hovered && !reduce;

  return (
    <motion.div
      className={`spec-row${row.price ? " is-price" : ""}`}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      animate={{ backgroundColor: active ? "rgba(26, 25, 22, 0.045)" : "rgba(26, 25, 22, 0)" }}
      transition={hoverSpring}
    >
      <span className="spec-rule" aria-hidden="true" />

      <motion.dt
        className="spec-label"
        animate={{ x: active ? 4 : 0 }}
        transition={hoverSpring}
      >
        {row.label}
      </motion.dt>

      {row.ticker ? (
        <dd className="spec-value spec-value-num">
          <span className="m-static">{row.static}</span>
          <span className="m-live spec-live">
            {row.ticker.prefix}
            <NumberTicker
              value={row.ticker.to}
              startValue={0}
              delay={0.05}
              className="spec-ticker"
            />
            {row.ticker.suffix}
          </span>
          {row.price && (
            <a className="spec-reserve" href="#order">
              Reserve <span aria-hidden="true">→</span>
            </a>
          )}
        </dd>
      ) : (
        <dd className="spec-value">
          {row.monoNum ? (
            <>
              {row.before}
              <span className="num">{row.monoNum}</span>
            </>
          ) : (
            row.static
          )}
        </dd>
      )}

      {row.price && <span className="spec-rule spec-rule-end" aria-hidden="true" />}
    </motion.div>
  );
}

export default function Specs() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return undefined;
      const rules = Array.from(section.querySelectorAll(".spec-rule"));
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        rules.forEach((rule) => {
          gsap.set(rule, { scaleX: 0 });
          gsap.to(rule, {
            scaleX: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: rule.closest(".spec-row"),
              start: "top 88%",
              once: true
            }
          });
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [] }
  );

  return (
    <section className="specs" id="specs" aria-labelledby="specsTitle" ref={sectionRef}>
      <div className="specs-inner">
        <div className="specs-copy">
          <SectionLabel>Specifications</SectionLabel>
          <SectionHeading id="specsTitle" text="Everything, measured." />
          <p className="muted">
            Shipped in a paper moulded tray. Two screws, one hex key, and a card with the
            name of the person who assembled it.
          </p>
        </div>

        <AnimatedContent
          className="spec-rows"
          direction="horizontal"
          distance={24}
          stagger={0.05}
          duration={0.75}
          ease="power3.out"
          threshold={0.1}
          once
          trigger="scroll"
        >
          {specs.map((row) => (
            <SpecRow key={row.label} row={row} />
          ))}
        </AnimatedContent>
      </div>
    </section>
  );
}
