"use client";

import SplitText from "@/components/SplitText";
import CountUp from "@/components/CountUp";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { TextAnimate } from "@/components/ui/text-animate";
import Watch from "./Watch.jsx";

const LEDE =
  "A machined brass dial, two hands, and nothing to check. Signal Nine keeps time quietly on your desk and asks nothing of you — no account, no app, no notifications.";

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="heroTitle">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker">
            <span className="kicker-tick" aria-hidden="true" />
            <span className="m-static">The desk companion</span>
            <TextAnimate
              as="span"
              by="word"
              animation="blurInUp"
              duration={0.7}
              delay={0.05}
              startOnView={false}
              once
              className="m-live kicker-animate"
            >
              The desk companion
            </TextAnimate>
          </p>

          <div id="heroTitle" className="hero-title">
            <SplitText
              text="Time, without a screen."
              tag="h1"
              splitType="lines"
              delay={140}
              duration={1.05}
              ease="power3.out"
              effect="rise"
              mask
              trigger="load"
              staggerFrom="start"
              textAlign="left"
              className="hero-h1"
            />
          </div>

          <div className="hero-lede-wrap m-live m-live-block">
            <TextGenerateEffect words={LEDE} duration={0.5} stagger={0.045} className="lede-generate" />
          </div>
          <p className="hero-lede m-static">{LEDE}</p>

          <div className="cta-row">
            <a className="btn-ink" href="#order">
              Preorder — <span className="num">$180</span>
            </a>
            <a className="quiet-link" href="#overview">
              Read the idea
            </a>
          </div>

          <dl className="hero-stats">
            <div>
              <dt>Battery</dt>
              <dd>
                <span className="m-static num">72 hours</span>
                <span className="m-live num" aria-label="72 hours">
                  <CountUp to={72} from={0} duration={1.6} trigger="load" easing="easeOut" /> hours
                </span>
              </dd>
            </div>
            <div>
              <dt>Body</dt>
              <dd>
                <span className="m-static num">380 g</span>
                <span className="m-live num" aria-label="380 g">
                  <CountUp to={380} from={0} duration={1.6} trigger="load" easing="easeOut" /> g
                </span>
              </dd>
            </div>
            <div>
              <dt>Sync</dt>
              <dd>Silent, passive</dd>
            </div>
          </dl>
        </div>

        <Watch />
      </div>

      <a className="hero-scroll" href="#overview" aria-label="Scroll to the idea">
        <span className="scroll-move" aria-hidden="true">
          <span className="scroll-tick" />
        </span>
        <span className="scroll-label" aria-hidden="true">
          Scroll
        </span>
      </a>
    </section>
  );
}
