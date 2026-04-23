import { useEffect, useRef } from "react";

/**
 * useScrollReveal
 * Attaches an IntersectionObserver to a container ref.
 * Any child with class "sr" (+ optional variant + delay) gets
 * the "sr-visible" class when it enters the viewport.
 *
 * Variant classes (add alongside "sr"):
 *   sr-up    — fade + slide up        (default)
 *   sr-left  — fade + slide from left
 *   sr-right — fade + slide from right
 *   sr-zoom  — fade + scale up
 *   sr-flip  — fade + rotateX
 *
 * Delay classes: sr-d1 … sr-d6
 */
const useScrollReveal = (threshold = 0.12) => {
  const ref = useRef(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("sr-visible");
            // Unobserve after first reveal so it only fires once
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    container.querySelectorAll(".sr").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [threshold]);

  return ref;
};

export default useScrollReveal;