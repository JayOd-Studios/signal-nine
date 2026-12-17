"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

import GlareHover from "../GlareHover";
import { gsap, ScrollTrigger, useGSAP } from "../../app/src/gsap.js";

export const StickyScroll = ({ content = [], onActiveChange, className = "" }) => {
  const rootRef = useRef(null);
  const [activeCard, setActiveCard] = useState(0);
  const reduce = useReducedMotion();

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return undefined;
      const cards = gsap.utils.toArray(root.querySelectorAll(".decision"));
      const triggers = cards.map((card, index) =>
        ScrollTrigger.create({
          trigger: card,
          start: "top 58%",
          end: "bottom 58%",
          onToggle: (self) => {
            if (self.isActive) setActiveCard(index);
          },
          onEnter: () => setActiveCard(index),
          onEnterBack: () => setActiveCard(index)
        })
      );

      return () => triggers.forEach((trigger) => trigger.kill());
    },
    { scope: rootRef }
  );

  useEffect(() => {
    onActiveChange?.(activeCard);
  }, [activeCard, onActiveChange]);

  return (
    <div className={`decisions-grid${className ? ` ${className}` : ""}`} ref={rootRef}>
      <div className="decisions-sticky">
        <div className="decision-visual">
          {content.map((item, index) => {
            const isActive = index === activeCard;
            const sweep = Boolean(item.glare && isActive);

            return (
              <motion.div
                key={item.id || item.title}
                className="decision-layer"
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  clipPath: isActive ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)"
                }}
                transition={
                  reduce ? { duration: 0 } : { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
                }
                style={{ zIndex: isActive ? 2 : 1 }}
                aria-hidden={!isActive}
              >
                {item.glare ? (
                  <GlareHover
                    key={sweep ? "sweep" : "idle"}
                    width="100%"
                    height="100%"
                    background="transparent"
                    borderRadius="0px"
                    borderColor="transparent"
                    glareColor="#f2e2c2"
                    glareOpacity={0.16}
                    glareAngle={-24}
                    glareSize={44}
                    softness={0.78}
                    variant="sheen"
                    blendMode="soft-light"
                    rimGlint={false}
                    mode="loop"
                    interval={9999}
                    transitionDuration={1800}
                    intro={sweep}
                    style={{ width: "100%", height: "100%", display: "block", border: "0" }}
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 980px) 92vw, 46vw"
                      className="decision-img"
                    />
                  </GlareHover>
                ) : (
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 980px) 92vw, 46vw"
                    className="decision-img"
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="decisions-list">
        {content.map((item, index) => (
          <article className="decision" key={item.id || item.title}>
            <motion.div
              className="decision-body"
              animate={{ opacity: activeCard === index ? 1 : 0.35 }}
              transition={reduce ? { duration: 0 } : { duration: 0.35, ease: "easeOut" }}
            >
              <span className="decision-tick" aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.copy || item.description}</p>
            </motion.div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default StickyScroll;
