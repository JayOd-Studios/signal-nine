"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

import CircularText from "@/components/CircularText";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
const MARKERS = Array.from({ length: 12 }, (_, index) => index);
const SPIN_TEXT = "SIGNAL NINE, TIME WITHOUT A SCREEN,";

const pad = (value) => String(value).padStart(2, "0");

function formatTime(total) {
  const wrapped = ((total % 1440) + 1440) % 1440;
  return `${pad(Math.floor(wrapped / 60))}:${pad(wrapped % 60)}`;
}

function minuteAngle(total) {
  return (((total % 60) + 60) % 60) * 6;
}

function hourAngle(total) {
  const hours = Math.floor(total / 60) % 12;
  const minutes = ((total % 60) + 60) % 60;
  return (hours + minutes / 60) * 30;
}

function nearestAngle(desired, current) {
  let angle = desired;
  while (angle - current > 180) angle -= 360;
  while (current - angle > 180) angle += 360;
  return angle;
}

export default function Watch() {
  const reduce = useReducedMotion();
  const stageRef = useRef(null);
  const draggingRef = useRef(false);
  const hourBaseRef = useRef(0);
  const displayedRef = useRef(0);

  const [ringSize, setRingSize] = useState(0);
  const [zone, setZone] = useState("");
  const [manual, setManual] = useState(false);
  const [time, setTime] = useState({ total: 0, ready: false });

  const minuteTarget = useMotionValue(0);
  const hourTarget = useMotionValue(0);
  const minuteSpring = useSpring(minuteTarget, { stiffness: 260, damping: 24, mass: 1 });
  const hourSpring = useSpring(hourTarget, { stiffness: 260, damping: 24, mass: 1 });

  const setHands = useCallback(
    (total, { jump = false } = {}) => {
      const nextMinute = minuteAngle(total);
      const nextHour = hourAngle(total);
      const minute = jump ? nextMinute : nearestAngle(nextMinute, minuteTarget.get());
      const hour = jump ? nextHour : nearestAngle(nextHour, hourTarget.get());

      minuteTarget.set(minute);
      hourTarget.set(hour);

      if (jump) {
        minuteSpring.jump(minute);
        hourSpring.jump(hour);
      }
    },
    [hourSpring, hourTarget, minuteSpring, minuteTarget]
  );

  useIsoLayoutEffect(() => {
    let zoneLabel = "Local time";
    try {
      zoneLabel = Intl.DateTimeFormat().resolvedOptions().timeZone || zoneLabel;
    } catch {
      zoneLabel = "Local time";
    }
    setZone(zoneLabel.replace(/_/g, " "));

    const now = new Date();
    const total = now.getHours() * 60 + now.getMinutes();
    displayedRef.current = total;
    setTime({ total, ready: true });
    setHands(total, { jump: true });
  }, [setHands]);

  useIsoLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const measure = () => setRingSize(Math.round(stage.getBoundingClientRect().width));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (manual) return undefined;

    let timer = 0;
    const schedule = () => {
      const now = new Date();
      const elapsed = now.getSeconds() * 1000 + now.getMilliseconds();
      const delay = Math.max(200, 60000 - elapsed + 40);
      timer = window.setTimeout(() => {
        const next = new Date();
        const total = next.getHours() * 60 + next.getMinutes();
        displayedRef.current = total;
        setTime({ total, ready: true });
        setHands(total);
        schedule();
      }, delay);
    };

    schedule();
    return () => window.clearTimeout(timer);
  }, [manual, setHands]);

  const applyMinute = useCallback(
    (minute, baseHour) => {
      const total = baseHour + minute;
      displayedRef.current = total;
      setTime({ total, ready: true });
      setManual(true);
      setHands(total);
    },
    [setHands]
  );

  const minuteFromPoint = (clientX, clientY) => {
    const stage = stageRef.current;
    const rect = stage.getBoundingClientRect();
    const dx = clientX - (rect.left + rect.width / 2);
    const dy = clientY - (rect.top + rect.height / 2);
    const angle = (Math.atan2(dx, -dy) * 180) / Math.PI;
    return ((Math.round(angle / 6) % 60) + 60) % 60;
  };

  const handlePointerDown = (event) => {
    const stage = stageRef.current;
    if (!stage) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    const rect = stage.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    if (Math.hypot(dx, dy) > Math.min(rect.width, rect.height) * 0.44) return;

    event.preventDefault();
    stage.focus({ preventScroll: true });
    draggingRef.current = true;
    hourBaseRef.current = Math.floor(displayedRef.current / 60) * 60;
    try {
      stage.setPointerCapture(event.pointerId);
    } catch {
      /* pointer capture is optional */
    }
    applyMinute(minuteFromPoint(event.clientX, event.clientY), hourBaseRef.current);
  };

  const handlePointerMove = (event) => {
    if (!draggingRef.current) return;
    applyMinute(minuteFromPoint(event.clientX, event.clientY), hourBaseRef.current);
  };

  const endDrag = (event) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    try {
      stageRef.current?.releasePointerCapture(event.pointerId);
    } catch {
      /* pointer capture is optional */
    }
  };

  const handleKeyDown = (event) => {
    const steps = {
      ArrowRight: 1,
      ArrowUp: 1,
      ArrowLeft: -1,
      ArrowDown: -1,
      PageUp: 5,
      PageDown: -5
    };
    const step = steps[event.key];
    if (!step) return;

    event.preventDefault();
    const current = displayedRef.current;
    const base = Math.floor(current / 60) * 60;
    const next = ((((current % 60) + step) % 60) + 60) % 60;
    hourBaseRef.current = base;
    applyMinute(next, base);
  };

  const resetLive = () => {
    const now = new Date();
    const total = now.getHours() * 60 + now.getMinutes();
    displayedRef.current = total;
    setManual(false);
    setTime({ total, ready: true });
    setHands(total);
  };

  const timeText = time.ready ? formatTime(time.total) : "--:--";
  const minuteValue = time.ready ? ((time.total % 60) + 60) % 60 : 0;
  const ringPx = ringSize ? Math.round(ringSize * 0.94) : 0;
  const ringFont = ringSize ? Math.max(8, Math.min(10.5, ringSize * 0.0205)) : 10;

  return (
    <div className="hero-visual">
      <div
        className="watch-stage"
        ref={stageRef}
        role="slider"
        tabIndex={0}
        aria-label="Dial time"
        aria-valuemin={0}
        aria-valuemax={59}
        aria-valuenow={minuteValue}
        aria-valuetext={`${timeText}. Drag the minute hand or use the arrow keys to set the minute.`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onKeyDown={handleKeyDown}
      >
        {ringPx > 0 && (
          <div className="dial-ring" style={{ width: ringPx, height: ringPx }}>
            <CircularText
              text={SPIN_TEXT}
              spinDuration={60}
              onHover="pause"
              direction="clockwise"
              size={ringPx}
              fontSize={ringFont}
              fontWeight={500}
              letterSpacing={0.5}
              color="var(--brass)"
              fill={false}
              repeat={4}
              ring={false}
              tilt={0}
              hoverTilt={0}
              draggable={false}
              className="dial-ring-text"
            />
          </div>
        )}

        <div className="watch-float">
          <span className="watch-case">
            <span className="watch-crown" aria-hidden="true" />
            <span className="watch-bezel">
              <span className="watch-dial">
                <span className="watch-ticks" aria-hidden="true" />
                <span className="watch-markers" aria-hidden="true">
                  {MARKERS.map((index) => (
                    <i key={index} style={{ "--i": index }} />
                  ))}
                </span>
                <span className="watch-sign" aria-hidden="true">
                  Signal Nine
                </span>
                <span className="watch-quartz" aria-hidden="true">
                  Quartz · local
                </span>
                <motion.span
                  className="watch-hand hour"
                  aria-hidden="true"
                  style={reduce ? { rotate: hourTarget } : { rotate: hourSpring }}
                />
                <motion.span
                  className="watch-hand minute"
                  aria-hidden="true"
                  style={reduce ? { rotate: minuteTarget } : { rotate: minuteSpring }}
                />
                <span className="watch-pin" aria-hidden="true" />
              </span>
            </span>
          </span>
        </div>
      </div>

      <div className="watch-readout">
        <p className="watch-meta">
          <span className="watch-led" aria-hidden="true" />
          <span>{manual ? "Set by hand" : "Your local time"}</span>
          {zone && <span className="watch-zone">· {zone}</span>}
        </p>
        <p className="watch-time-row">
          <time className="watch-time num" dateTime={time.ready ? timeText : undefined}>
            {timeText}
          </time>
          {manual && (
            <button type="button" className="watch-reset" onClick={resetLive}>
              Use local time
            </button>
          )}
        </p>
        <p className="watch-hint">Drag the minute hand, or tap the dial to set it.</p>
      </div>
    </div>
  );
}
