"use client";

import { useEffect, useRef } from "react";
import {
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring
} from "motion/react";

import { cn } from "@/lib/utils";

function formatNumber(value, decimalPlaces) {
  return Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces
  }).format(Number(value.toFixed(decimalPlaces)));
}

export function NumberTicker({
  value,
  direction = "up",
  delay = 0,
  className,
  decimalPlaces = 0,
  ...props
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const motionValue = useMotionValue(direction === "down" ? value : 0);
  const springValue = useSpring(motionValue, {
    damping: 45,
    stiffness: 140
  });
  const isInView = useInView(ref, { once: true, margin: "0px" });

  useEffect(() => {
    if (reduceMotion) {
      if (ref.current) ref.current.textContent = formatNumber(value, decimalPlaces);
      return;
    }

    if (!isInView) return;

    const timer = window.setTimeout(() => {
      motionValue.set(direction === "down" ? 0 : value);
    }, delay * 1000);

    return () => window.clearTimeout(timer);
  }, [
    motionValue,
    isInView,
    delay,
    value,
    direction,
    reduceMotion,
    decimalPlaces
  ]);

  useEffect(() => {
    if (reduceMotion) return;

    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = formatNumber(latest, decimalPlaces);
      }
    });
  }, [springValue, decimalPlaces, reduceMotion]);

  return (
    <span
      ref={ref}
      className={cn("inline-block tabular-nums", className)}
      {...props}
    >
      {formatNumber(0, decimalPlaces)}
    </span>
  );
}
