"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

import { plates } from "../content.js";
import Reveal from "./Reveal.jsx";

function ParallaxPlate({ plate, index }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const direction = index % 2 === 0 ? 1 : -1;
  const y = useTransform(scrollYProgress, [0, 1], [18 * direction, -18 * direction]);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Reveal as="figure" index={index} innerRef={ref}>
      <motion.div
        className="plate"
        style={mounted && !reduceMotion ? { y } : undefined}
      >
        <Image
          src={plate.image}
          alt={plate.alt}
          width={1200}
          height={900}
          loading="lazy"
          decoding="async"
        />
      </motion.div>
      <figcaption>{plate.caption}</figcaption>
    </Reveal>
  );
}

export default function InTheWild() {
  return (
    <section className="inwild" aria-labelledby="wildTitle">
      <Reveal as="div" className="inwild-head" index={0}>
        <p className="eyebrow">03 — In the wild</p>
        <h2 id="wildTitle">Desks, shelves, studios.</h2>
      </Reveal>
      <div className="plates">
        {plates.map((plate, index) => (
          <ParallaxPlate key={plate.id} plate={plate} index={index} />
        ))}
      </div>
    </section>
  );
}
