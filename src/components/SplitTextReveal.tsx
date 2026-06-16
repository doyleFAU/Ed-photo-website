import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/gsap";

type SplitTextRevealProps = {
  lines: string[];
  className?: string;
  delay?: number;
};

export function SplitTextReveal({ lines, className = "", delay = 0 }: SplitTextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const spans = el.querySelectorAll("[data-line]");

    if (prefersReducedMotion()) {
      gsap.set(spans, { y: 0, opacity: 1 });
      return;
    }

    gsap.set(spans, { y: "110%", opacity: 0 });

    gsap.to(spans, {
      y: 0,
      opacity: 1,
      duration: 1.1,
      stagger: 0.12,
      delay,
      ease: "power4.out",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        toggleActions: "play none none reverse",
      },
    });
  }, [delay, lines]);

  return (
    <div ref={ref} className={className}>
      {lines.map((line, i) => (
        <div key={i} className="overflow-hidden">
          <span
            data-line
            className="block font-display text-[clamp(2.5rem,7vw,5.5rem)] font-medium leading-[0.95] tracking-tight text-charcoal"
          >
            {line}
          </span>
        </div>
      ))}
    </div>
  );
}
