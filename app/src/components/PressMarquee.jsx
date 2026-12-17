import { Fragment } from "react";
import Reveal from "./Reveal.jsx";

const promises = ["72-hour battery", "No app", "Machined in one piece", "Silent sync"];

export default function PressMarquee() {
  return (
    <>
      <Reveal as="div" className="press" index={0} aria-label="Press mentions">
        <span>Off-Grid</span>
        <span>Field Journal</span>
        <span>Signal Post</span>
        <span>Desk Quarterly</span>
        <span>Monocle Works</span>
      </Reveal>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].flatMap((copy) =>
            promises.map((promise, index) => (
              <Fragment key={`${copy}-${index}`}>
                <span>{promise}</span>
                <i></i>
              </Fragment>
            ))
          )}
        </div>
      </div>
    </>
  );
}
