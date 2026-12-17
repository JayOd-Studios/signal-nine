import { specs } from "../content.js";
import Reveal from "./Reveal.jsx";

export default function Specs() {
  return (
    <section className="specs" id="specs" aria-labelledby="specsTitle">
      <Reveal as="div" className="specs-copy" index={0}>
        <p className="eyebrow">04 — Specifications</p>
        <h2 id="specsTitle">Everything, measured.</h2>
        <p className="muted">Shipped in a paper moulded tray. Two screws, one hex key, and a card with the name of the person who assembled it.</p>
      </Reveal>
      <dl className="spec-list">
        {specs.map(([label, value], index) => (
          <Reveal as="div" key={label} index={index}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
