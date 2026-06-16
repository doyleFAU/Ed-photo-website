import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/gsap";

type RevealDirection = "left" | "right" | "bottom" | "inset";

const clipStart: Record<RevealDirection, string> = {
  left: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
  right: "polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)",
  bottom: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
  inset: "inset(14% 10% 14% 10%)",
};

const clipEnd: Record<RevealDirection, string> = {
  left: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
  right: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
  bottom: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
  inset: "inset(0% 0% 0% 0%)",
};

type ImageRevealProps = {
  src: string;
  alt: string;
  direction?: RevealDirection;
  className?: string;
  parallax?: number;
};

export function ImageReveal({
  src,
  alt,
  direction = "left",
  className = "",
  parallax = 0,
}: ImageRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const img = imgRef.current;
    if (!container || !img) return;

    if (prefersReducedMotion()) {
      gsap.set(container, { clipPath: clipEnd[direction] });
      return;
    }

    gsap.set(container, { clipPath: clipStart[direction] });

    const reveal = gsap.to(container, {
      clipPath: clipEnd[direction],
      ease: "power3.inOut",
      scrollTrigger: {
        trigger: container,
        start: "top 85%",
        end: "top 35%",
        scrub: 1.2,
      },
    });

    let parallaxTween: gsap.core.Tween | undefined;
    if (parallax !== 0) {
      parallaxTween = gsap.fromTo(
        img,
        { yPercent: parallax },
        {
          yPercent: -parallax,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }

    return () => {
      reveal.scrollTrigger?.kill();
      reveal.kill();
      parallaxTween?.scrollTrigger?.kill();
      parallaxTween?.kill();
    };
  }, [direction, parallax]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full scale-110 object-cover"
      />
    </div>
  );
}
