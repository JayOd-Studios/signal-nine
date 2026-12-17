"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform
} from "motion/react";

import { useMotion } from "../motion.jsx";

const markers = Array.from({ length: 12 }, (_, index) => index);

export default function Watch({ heroRef }) {
  const motionEnabled = useMotion();
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const tiltRef = useRef(null);
  const hourRef = useRef(null);
  const minuteRef = useRef(null);
  const clockRef = useRef(null);
  const zoneRef = useRef(null);
  const hintRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const watchY = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const watchScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const watchRotate = useTransform(scrollYProgress, [0, 1], [0, 9]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    let formatter = null;
    let zone = "Local";

    try {
      formatter = new Intl.DateTimeFormat(undefined, {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
      zone = Intl.DateTimeFormat().resolvedOptions().timeZone || zone;
    } catch {
      formatter = null;
    }

    if (zoneRef.current) zoneRef.current.textContent = zone.replace(/_/g, " ");
    if (hintRef.current) {
      hintRef.current.textContent = motionEnabled ? "Hover or tap to move" : "Live local time";
    }

    const paint = () => {
      const now = new Date();
      const seconds = now.getSeconds() + now.getMilliseconds() / 1000;
      const minutes = now.getMinutes() + seconds / 60;
      const hours = (now.getHours() % 12) + minutes / 60;

      if (hourRef.current) hourRef.current.style.setProperty("--rot", `${(hours * 30).toFixed(3)}deg`);
      if (minuteRef.current) minuteRef.current.style.setProperty("--rot", `${(minutes * 6).toFixed(3)}deg`);

      if (clockRef.current) {
        const label = formatter
          ? formatter.format(now)
          : `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;
        if (clockRef.current.textContent !== label) {
          clockRef.current.textContent = label;
          clockRef.current.setAttribute("datetime", now.toISOString());
        }
      }
    };

    paint();

    if (!motionEnabled) {
      const interval = window.setInterval(paint, 1000);
      return () => window.clearInterval(interval);
    }

    let frame = 0;
    const tick = () => {
      paint();
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [motionEnabled]);

  useEffect(() => {
    const hero = heroRef.current;
    const tilt = tiltRef.current;
    if (!motionEnabled || !hero || !tilt) return;

    const onMove = (event) => {
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      tilt.style.setProperty("--tilt-y", `${(x * 30).toFixed(2)}deg`);
      tilt.style.setProperty("--tilt-x", `${(-y * 24).toFixed(2)}deg`);
      tilt.style.setProperty("--move-x", `${(x * 26).toFixed(1)}px`);
      tilt.style.setProperty("--move-y", `${(y * 18).toFixed(1)}px`);
      hero.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`);
      hero.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`);
    };

    const onLeave = () => {
      tilt.style.setProperty("--tilt-y", "0deg");
      tilt.style.setProperty("--tilt-x", "0deg");
      tilt.style.setProperty("--move-x", "0px");
      tilt.style.setProperty("--move-y", "0px");
    };

    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, [motionEnabled, heroRef]);

  const scrollStyle =
    mounted && !reduceMotion
      ? { y: watchY, scale: watchScale, rotate: watchRotate }
      : undefined;

  return (
    <div className="hero-visual">
      <span className="watch-halo" aria-hidden="true"></span>
      <p className="watch-coord" aria-hidden="true">
        <span>SN—09</span>
        <span>Brass / local</span>
      </p>

      <motion.div className="watch-scroll" style={scrollStyle}>
        <div
          className={`watch-stage${spinning ? " is-spinning" : ""}`}
          id="watchStage"
          aria-hidden="true"
          onClick={() => {
            if (motionEnabled && !spinning) setSpinning(true);
          }}
          onAnimationEnd={(event) => {
            if (event.animationName === "sn-watch-spin") setSpinning(false);
          }}
        >
          <span className="watch-shadow"></span>
          <span className="watch-float">
            <span className="watch-tilt" ref={tiltRef}>
              <span className="watch-spin">
                <span className="watch-object">
                  <span className="watch-case">
                    <span className="watch-crown"></span>
                    <span className="watch-bezel">
                      <span className="watch-dial">
                        <span className="watch-ticks"></span>
                        <span className="watch-markers">
                          {markers.map((index) => (
                            <i key={index} style={{ "--i": index }}></i>
                          ))}
                        </span>
                        <span className="watch-sign">Signal Nine</span>
                        <span className="watch-quartz">Quartz · local</span>
                        <span className="watch-hand hour" id="hourHand" ref={hourRef}></span>
                        <span className="watch-hand minute" id="minuteHand" ref={minuteRef}></span>
                        <span className="watch-pin"></span>
                      </span>
                      <span className="watch-glass"></span>
                    </span>
                  </span>
                </span>
              </span>
            </span>
          </span>
        </div>
      </motion.div>

      <p className="watch-readout">
        <span className="watch-zone">
          <span className="live" aria-hidden="true"></span> Your local time{" "}
          <span id="watchZone" ref={zoneRef}>—</span>
        </span>
        <span className="watch-time">
          <time id="watchClock" ref={clockRef} dateTime="">--:--</time>
        </span>
        <span className="watch-hint" id="watchHint" ref={hintRef}>Hover or tap to move</span>
      </p>
    </div>
  );
}
