"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

import { Button } from "@/components/ui/button";
import { NumberTicker } from "@/components/magicui/number-ticker";
import Watch from "./Watch.jsx";

export default function Hero() {
  const heroRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 34]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const copyStyle = mounted && !reduceMotion ? { y: copyY, opacity: copyOpacity } : undefined;

  return (
    <section className="hero" id="top" aria-labelledby="heroTitle" ref={heroRef}>
      <div className="hero-grid" aria-hidden="true"></div>
      <div className="hero-inner">
        <motion.div className="hero-copy" style={copyStyle}>
          <p className="eyebrow">
            <span className="live" aria-hidden="true"></span> The desk companion
          </p>
          <h1 id="heroTitle">
            <span className="hero-line"><span>Time,</span></span>{" "}
            <span className="hero-line"><span>without</span></span>{" "}
            <span className="hero-line"><span><em>a screen.</em></span></span>
          </h1>
          <p className="lede">
            A machined brass dial, two hands, and nothing to check. Signal Nine keeps time quietly on your desk and asks nothing of you — no account, no app, no notifications.
          </p>
          <div className="cta-row">
            <Button asChild className="solid h-auto rounded-full focus-visible:ring-0">
              <a href="#order">Preorder — $180</a>
            </Button>
            <a className="quiet" href="#features">
              See how it works <span aria-hidden="true">↓</span>
            </a>
          </div>
          <dl className="hero-stats">
            <div><dt>Battery</dt><dd><NumberTicker value={72} /> hours</dd></div>
            <div><dt>Body</dt><dd><NumberTicker value={380} /> g brass</dd></div>
            <div><dt>Sync</dt><dd>Silent, passive</dd></div>
          </dl>
        </motion.div>

        <Watch heroRef={heroRef} />
      </div>
    </section>
  );
}
