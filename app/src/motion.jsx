import { createContext, useContext, useEffect, useState } from "react";

const MotionContext = createContext(false);

export { MotionContext };

export function useMotion() {
  return useContext(MotionContext);
}

export function useMotionEnabled() {
  const [reduced, setReduced] = useState(() =>
    typeof window === "undefined"
      ? true
      : window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);

  const motion = !reduced && "IntersectionObserver" in window;

  useEffect(() => {
    document.documentElement.classList.toggle("has-motion", motion);
    return () => document.documentElement.classList.remove("has-motion");
  }, [motion]);

  return motion;
}
