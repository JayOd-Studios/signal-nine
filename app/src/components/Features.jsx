import Image from "next/image";
import { features } from "../content.js";
import Reveal from "./Reveal.jsx";

export default function Features() {
  return (
    <section className="features" id="features" aria-labelledby="featuresTitle">
      <Reveal as="div" className="feature-head" index={0}>
        <p className="eyebrow">02 — The design</p>
        <h2 id="featuresTitle">Three decisions, kept.</h2>
      </Reveal>

      <div className="feature-grid">
        {features.map((feature, index) => (
          <Reveal as="article" key={feature.id} index={index}>
            <p className="num" aria-hidden="true">{feature.num}</p>
            <div className="feature-art">
              <Image
                src={feature.image}
                alt={feature.alt}
                width={1000}
                height={800}
                loading="lazy"
                decoding="async"
              />
            </div>
            <h3>{feature.title}</h3>
            <p>{feature.copy}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
