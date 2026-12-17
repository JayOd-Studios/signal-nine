"use client";

import { useRef, useState } from "react";

import CountUp from "@/components/CountUp";
import Magnet from "@/components/Magnet";
import { BlurFade } from "@/components/ui/blur-fade";
import SectionLabel from "./SectionLabel.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { firstRun, orderNotes, unitPrice } from "../content.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function NoteRow({ children }) {
  return (
    <div className="order-note">
      <span className="note-tick" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

export default function Order() {
  const [email, setEmail] = useState("");
  const [qtyInput, setQtyInput] = useState("1");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const emailRef = useRef(null);

  const parsed = parseInt(qtyInput, 10);
  const qty = Number.isFinite(parsed) && parsed > 0 ? Math.min(parsed, firstRun) : 0;
  const effectiveQty = Math.max(1, qty);
  const total = qty * unitPrice;
  const totalText = qty > 0 ? `$${total}` : "$—";

  const clearState = () => {
    setConfirmed(false);
    setSuccess("");
  };

  const changeQty = (raw) => {
    setQtyInput(raw.replace(/[^\d]/g, "").slice(0, 3));
    clearState();
  };

  const stepQty = (delta) => {
    setQtyInput(String(Math.min(firstRun, Math.max(1, effectiveQty + delta))));
    clearState();
  };

  const blurQty = () => {
    setQtyInput(String(effectiveQty));
  };

  function handleSubmit(event) {
    event.preventDefault();
    const value = email.trim();

    if (qty !== effectiveQty) setQtyInput(String(effectiveQty));

    if (!EMAIL_RE.test(value)) {
      setSuccess("");
      setConfirmed(false);
      setError("That address looks incomplete. Try name@example.com.");
      emailRef.current?.focus();
      return;
    }

    setError("");
    setConfirmed(true);
    setSuccess(
      `Reserved: ${effectiveQty} × Signal Nine, $${effectiveQty * unitPrice}. This sample sends no email and takes no payment.`
    );
  }

  return (
    <section className="order" id="order" aria-labelledby="orderTitle">
      <div className="order-inner">
        <header className="order-head">
          <SectionLabel>Preorder</SectionLabel>
          <SectionHeading id="orderTitle" text="Reserve one from the first run." />
        </header>

        <div className="order-grid">
          <div className="order-copy">
            <p className="order-lede">
              The first run is{" "}
              <span className="num order-run">
                <span className="m-static">500</span>
                <span className="m-live">
                  <CountUp to={firstRun} from={0} duration={1.6} trigger="view" easing="easeOut" />
                </span>
              </span>{" "}
              pieces. Reservations are free to cancel until the day it ships, and we will only
              email you twice: once to confirm, once when it leaves the workshop.
            </p>

            <div className="order-notes-wrap">
              <ul className="order-notes m-static">
                {orderNotes.map((note) => (
                  <li key={note}>
                    <NoteRow>{note}</NoteRow>
                  </li>
                ))}
              </ul>

              <div className="order-notes m-live m-live-block">
                {orderNotes.map((note, index) => (
                  <BlurFade
                    key={note}
                    inView
                    delay={index * 0.1}
                    duration={0.5}
                    offset={5}
                    blur="4px"
                  >
                    <NoteRow>{note}</NoteRow>
                  </BlurFade>
                ))}
              </div>
            </div>
          </div>

          <form className={`order-form${confirmed ? " is-done" : ""}`} id="orderForm" noValidate onSubmit={handleSubmit}>
            <div className="order-field">
              <label className="field-label" htmlFor="email">
                Email address
              </label>
              <div className={`field-wrap${error ? " has-error" : ""}`}>
                <input
                  ref={emailRef}
                  className="field-input"
                  id="email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  aria-invalid={error ? "true" : undefined}
                  aria-describedby="emailMessage"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (error) setError("");
                    if (confirmed) clearState();
                  }}
                />
              </div>
              <p
                id="emailMessage"
                className={`field-msg${error ? " is-error" : ""}${success ? " is-ok" : ""}`}
                role={error ? "alert" : "status"}
              >
                {error || success}
              </p>
            </div>

            <div className="order-field">
              <label className="field-label" htmlFor="quantity">
                Quantity
              </label>
              <div className="qty-control">
                <button
                  type="button"
                  className="qty-btn"
                  aria-label="Decrease quantity"
                  onClick={() => stepQty(-1)}
                  disabled={effectiveQty <= 1}
                >
                  −
                </button>
                <div className="field-wrap qty-wrap">
                  <input
                    className="field-input qty-input num"
                    id="quantity"
                    name="quantity"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    autoComplete="off"
                    value={qtyInput}
                    aria-describedby="qtyHint"
                    onChange={(event) => changeQty(event.target.value)}
                    onBlur={blurQty}
                  />
                </div>
                <button
                  type="button"
                  className="qty-btn"
                  aria-label="Increase quantity"
                  onClick={() => stepQty(1)}
                  disabled={qty >= firstRun}
                >
                  +
                </button>
                <span id="qtyHint" className="sr">
                  One to {firstRun} pieces. ${unitPrice} each.
                </span>
              </div>
            </div>

            <div className="order-total" aria-live="polite">
              <span className="order-total-label">Total</span>
              <span className="order-total-value num" id="orderTotal">
                {totalText}
              </span>
            </div>

            <Magnet
              padding={28}
              magnetStrength={1.8}
              maxOffset={4}
              spring={{ stiffness: 300, damping: 24 }}
              wrapperClassName="reserve-magnet"
              innerClassName="reserve-magnet-inner"
              style={{ display: "block", width: "100%" }}
            >
              <button className="reserve-btn" type="submit">
                <span>Reserve</span>
              </button>
            </Magnet>

            <p className="order-fine">
              No payment today. This sample sends nothing, stores nothing and charges nothing.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
