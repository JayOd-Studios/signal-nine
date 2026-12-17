"use client";

import { useRef, useState } from "react";

import { Input } from "@/components/ui/input";
import { MotionButton } from "@/components/ui/motion-button";
import Reveal from "./Reveal.jsx";

export default function Order() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [fine, setFine] = useState("A sample form — nothing is sent, stored or charged.");
  const [confirmed, setConfirmed] = useState(false);
  const inputRef = useRef(null);

  function handleSubmit(event) {
    event.preventDefault();
    const value = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

    if (!valid) {
      setError("That address looks incomplete — try name@example.com.");
      inputRef.current?.focus();
      return;
    }

    setError("");
    setEmail("");
    setFine("Reserved, in spirit. This sample sends nothing and charges nothing.");
    setConfirmed(true);
  }

  return (
    <section className="order" id="order" aria-labelledby="orderTitle">
      <div className="order-copy">
        <Reveal as="p" className="eyebrow" index={0}>05 — Preorder</Reveal>
        <Reveal as="h2" id="orderTitle" index={1}>Reserve one from the first run.</Reveal>
        <Reveal as="p" index={2}>
          The first run is 500 pieces. Reservations are free to cancel until the day it ships, and we will only email you twice: once to confirm, once when it leaves the workshop.
        </Reveal>
        <Reveal as="ul" className="order-notes" role="list" index={3}>
          <li>March 2027 shipping</li>
          <li>Free cancellation</li>
          <li>Two-year warranty</li>
        </Reveal>
      </div>

      <Reveal
        as="form"
        className={`order-form${confirmed ? " is-done" : ""}`}
        id="orderForm"
        noValidate
        onSubmit={handleSubmit}
        index={4}
      >
        <label htmlFor="email">Email address</label>
        <div className="field">
          <Input
            ref={inputRef}
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            aria-describedby="emailError"
            aria-invalid={error ? "true" : undefined}
            className="h-auto w-auto rounded-full shadow-none focus-visible:ring-0 aria-invalid:ring-0"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (error) setError("");
            }}
          />
          <MotionButton
            className="solid h-auto rounded-full focus-visible:ring-0"
            type="submit"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
          >
            Reserve
          </MotionButton>
        </div>
        <p className="error" id="emailError" role="alert">{error}</p>
        <p className="fine">{fine}</p>
      </Reveal>
    </section>
  );
}
