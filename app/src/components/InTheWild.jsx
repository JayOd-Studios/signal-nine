"use client";

import { useRef } from "react";
import Image from "next/image";

import AnimatedContent from "@/components/AnimatedContent";
import SectionLabel from "./SectionLabel.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { plates } from "../content.js";
import { gsap, useGSAP } from "../gsap.js";

export default function InTheWild() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const trackRef = useRef(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return undefined;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const pin = pinRef.current;
        const track = trackRef.current;
        if (!pin || !track) return undefined;

        const panels = Array.from(track.querySelectorAll(".wild-panel"));
        const imgs = panels.map((panel) => panel.querySelector(".wild-img img"));
        const frames = panels.map((panel) => panel.querySelector(".wild-frame"));
        const captions = panels.map((panel) => panel.querySelector(".wild-caption"));
        const ticks = Array.from(pin.querySelectorAll(".wild-tick i"));

        const distance = () => Math.max(1, track.scrollWidth - window.innerWidth);

        const update = (progress) => {
          const vw = window.innerWidth;
          panels.forEach((panel, index) => {
            const rect = panel.getBoundingClientRect();
            const delta = (rect.left + rect.width / 2 - vw / 2) / vw;
            const near = Math.min(1, Math.max(0, 1 - Math.abs(delta) * 3.2));

            if (imgs[index]) {
              imgs[index].style.transform = `translate3d(${(-delta * 30).toFixed(2)}px, 0, 0) scale(1.08)`;
              imgs[index].style.filter = `saturate(${(0.55 + 0.45 * near).toFixed(3)})`;
            }

            if (captions[index]) {
              captions[index].style.transform = `translate3d(0, ${((1 - near) * 10).toFixed(2)}px, 0)`;
              captions[index].style.opacity = Math.min(1, near * 1.5).toFixed(3);
            }

            if (frames[index]) {
              const enter = Math.min(1, Math.max(0, (vw - rect.left) / (vw * 0.55)));
              const eased = 1 - Math.pow(1 - enter, 3);
              frames[index].style.clipPath = `inset(${((1 - eased) * 100).toFixed(2)}% 0% 0% 0%)`;
            }

            if (ticks[index]) {
              const threshold = panels.length > 1 ? index / (panels.length - 1) : 0;
              const fill =
                index === 0
                  ? 1
                  : Math.min(1, Math.max(0, (progress - (threshold - 0.2)) / 0.2));
              ticks[index].style.transform = `scaleY(${fill.toFixed(3)})`;
            }
          });
        };

        gsap.set(track, { x: 0 });
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: pin,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => update(self.progress),
            onRefresh: (self) => update(self.progress)
          }
        });

        update(0);

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
          gsap.set(track, { clearProps: "transform" });
          imgs.forEach((img) => {
            if (!img) return;
            img.style.transform = "";
            img.style.filter = "";
          });
          captions.forEach((caption) => {
            if (!caption) return;
            caption.style.transform = "";
            caption.style.opacity = "";
          });
          frames.forEach((frame) => {
            if (frame) frame.style.clipPath = "";
          });
          ticks.forEach((tick) => {
            tick.style.transform = "";
          });
        };
      });

      mm.add("(max-width: 899px) and (prefers-reduced-motion: no-preference)", () => {
        const items = Array.from(section.querySelectorAll(".wild-mobile-item"));
        const animations = [];

        items.forEach((item) => {
          const frame = item.querySelector(".wild-mobile-frame");
          const img = item.querySelector(".wild-mobile-img img");

          if (frame) {
            animations.push(
              gsap.fromTo(
                frame,
                { clipPath: "inset(100% 0% 0% 0%)" },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: 1,
                  ease: "power3.out",
                  scrollTrigger: { trigger: item, start: "top 82%", once: true }
                }
              )
            );
          }

          if (img) {
            animations.push(
              gsap.fromTo(
                img,
                { filter: "saturate(0.55)" },
                {
                  filter: "saturate(1)",
                  ease: "none",
                  scrollTrigger: { trigger: item, start: "top 74%", end: "bottom 38%", scrub: true }
                }
              )
            );
            animations.push(
              gsap.fromTo(
                img,
                { scale: 1.08 },
                {
                  scale: 1,
                  duration: 1.2,
                  ease: "power2.out",
                  scrollTrigger: { trigger: item, start: "top 82%", once: true }
                }
              )
            );
          }
        });

        return () => {
          animations.forEach((animation) => {
            animation.scrollTrigger?.kill();
            animation.kill();
          });
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [] }
  );

  return (
    <section className="inwild" id="wild" aria-labelledby="wildTitle" ref={sectionRef}>
      <div className="inwild-inner">
        <header className="inwild-head">
          <SectionLabel>In the wild</SectionLabel>
          <SectionHeading id="wildTitle" text="Desks, shelves, studios." />
        </header>

        <div className="wild-desktop">
          <div className="wild-pin" ref={pinRef}>
            <div className="wild-track" ref={trackRef}>
              {plates.map((plate) => (
                <figure className="wild-panel" key={plate.id}>
                  <div className="wild-frame">
                    <div className="wild-img">
                      <Image
                        src={plate.image}
                        alt={plate.alt}
                        fill
                        sizes="68vw"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                  <figcaption className="wild-caption">
                    <span className="wild-caption-rule" aria-hidden="true" />
                    <span>{plate.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="wild-progress" aria-hidden="true">
              {plates.map((plate) => (
                <span className="wild-tick" key={plate.id}>
                  <i />
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="wild-stack">
          {plates.map((plate) => (
            <figure className="wild-mobile-item" key={plate.id}>
              <AnimatedContent
                direction="vertical"
                distance={48}
                stagger={0.12}
                duration={0.9}
                ease="power3.out"
                threshold={0.12}
                once
                animateOpacity={false}
                trigger="scroll"
              >
                <div className="wild-mobile-frame">
                  <div className="wild-mobile-img">
                    <Image
                      src={plate.image}
                      alt={plate.alt}
                      fill
                      sizes="(max-width: 899px) 92vw, 46vw"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
                <figcaption className="wild-caption">
                  <span className="wild-caption-rule" aria-hidden="true" />
                  <span>{plate.caption}</span>
                </figcaption>
              </AnimatedContent>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
