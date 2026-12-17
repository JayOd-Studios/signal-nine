import Reveal from "./Reveal.jsx";

export default function Overview() {
  return (
    <section className="overview" id="overview" aria-labelledby="overviewTitle">
      <Reveal as="p" className="eyebrow" index={0}>01 — The idea</Reveal>
      <Reveal as="h2" id="overviewTitle" index={1}>
        A clock should tell the time, then get out of the way.
      </Reveal>
      <Reveal as="div" className="overview-grid" index={2}>
        <p>Most desk objects are competing for attention. Signal Nine was designed around the opposite brief: be accurate, be quiet, and be worth looking at twice a day.</p>
        <p>One hand moves once a minute. There is no screen to glow at night, no firmware to update, and no companion app to abandon in eighteen months.</p>
      </Reveal>
    </section>
  );
}
