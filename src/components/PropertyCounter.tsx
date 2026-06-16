import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "../lib/gsap";

const TARGET = 600;

type PropertyCounterProps = {
  sectionRef: React.RefObject<HTMLElement | null>;
};

export function PropertyCounter({ sectionRef }: PropertyCounterProps) {
  const [count, setCount] = useState(0);
  const [complete, setComplete] = useState(false);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (prefersReducedMotion()) {
      setCount(TARGET);
      setComplete(true);
      return;
    }

    const counter = { val: 0 };

    const tween = gsap.to(counter, {
      val: TARGET,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top 72%",
        end: "center 42%",
        scrub: 1,
        onUpdate: (self) => {
          const value = Math.min(TARGET, Math.round(counter.val));
          setCount(value);
          setComplete(self.progress >= 0.98);
        },
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [sectionRef]);

  return (
    <div ref={counterRef} className="text-center">
      <p className="font-display text-5xl font-semibold tabular-nums tracking-tight text-charcoal md:text-6xl lg:text-7xl">
        <span>{complete ? TARGET : count}</span>
        {complete && (
          <span className="text-gold">+</span>
        )}
      </p>
      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.35em] text-muted">
        properties shot
      </p>
    </div>
  );
}
