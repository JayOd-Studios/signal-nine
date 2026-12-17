"use client";

import SplitText from "@/components/SplitText";

export default function SectionHeading({ text, id, tag = "h2", className = "" }) {
  return (
    <div className={`section-heading${className ? ` ${className}` : ""}`} id={id}>
      <SplitText
        text={text}
        tag={tag}
        splitType="words"
        delay={45}
        duration={0.9}
        ease="power3.out"
        effect="rise"
        trigger="view"
        staggerFrom="start"
        textAlign="left"
        threshold={0.12}
        rootMargin="-70px"
        className="section-h2"
      />
    </div>
  );
}
