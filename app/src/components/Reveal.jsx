import { useEffect, useRef, useState } from "react";
import { useMotion } from "../motion.jsx";

export default function Reveal({
  as: Tag = "div",
  index = 0,
  className = "",
  style,
  innerRef,
  children,
  ...rest
}) {
  const localRef = useRef(null);
  const nodeRef = innerRef || localRef;
  const motion = useMotion();
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = nodeRef.current;
    if (!node) return;

    if (!motion || !("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setInView(true);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [motion, nodeRef]);

  const classes = `${className ? `${className} ` : ""}will-reveal${inView ? " is-in" : ""}`;

  return (
    <Tag
      ref={nodeRef}
      className={classes}
      style={{ ...style, "--reveal-i": index }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
