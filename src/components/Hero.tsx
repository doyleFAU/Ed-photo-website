import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/gsap";
import { hero } from "../data/content";
import { imageUrl } from "../lib/images";

export function Hero({ ready }: { ready: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready) return;

    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;
    if (!section || !image || !content) return;

    if (prefersReducedMotion()) return;

    gsap.fromTo(
      content.querySelectorAll("[data-hero-item]"),
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.15,
        delay: 0.2,
        ease: "power3.out",
      },
    );

    gsap.to(image, {
      scale: 1.08,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    gsap.to(content, {
      y: 120,
      opacity: 0.3,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "center top",
        scrub: true,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === section) st.kill(true);
      });
    };
  }, [ready]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-end overflow-hidden"
    >
      <div ref={imageRef} className="absolute inset-0 origin-center scale-105">
        <img
          src={imageUrl("fountain.JPG", 2400, 1600)}
          alt="Palm Beach estate fountain"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/40 to-charcoal/25" />
      </div>

      <div
        ref={contentRef}
        className="relative z-10 w-full px-6 pb-16 pt-32 md:px-10 md:pb-24"
      >
        <div className="mx-auto max-w-7xl">
          <p
            data-hero-item
            className="mb-6 text-sm font-bold uppercase tracking-[0.35em] text-cream drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] md:text-base"
          >
            {hero.eyebrow}
          </p>

          <h1 className="max-w-4xl font-display text-[clamp(3rem,9vw,7rem)] font-bold leading-[0.92] tracking-tight text-cream drop-shadow-[0_2px_16px_rgba(0,0,0,0.5)]">
            {hero.headline.map((word, i) => (
              <span key={i} className="block overflow-hidden">
                <span data-hero-item className="inline-block">
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <p
            data-hero-item
            className="mt-8 max-w-xl text-balance text-base font-medium text-cream drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)] md:text-lg"
          >
            {hero.subline}
          </p>

          <div data-hero-item className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link
              to="/gallery"
              className="flex min-h-12 items-center justify-center bg-gold px-8 py-3.5 text-center text-xs uppercase tracking-[0.2em] text-charcoal transition-colors hover:bg-gold-light"
            >
              View Portfolio
            </Link>
            <Link
              to="/#contact"
              className="flex min-h-12 items-center justify-center border border-cream/30 px-8 py-3.5 text-center text-xs uppercase tracking-[0.2em] text-cream transition-colors hover:border-cream hover:bg-cream/10"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 z-10 hidden -translate-x-1/2 md:block">
        <div className="flex flex-col items-center gap-4 text-cream">
          <span className="text-sm font-bold uppercase tracking-[0.4em] text-cream md:text-base">
            Scroll
          </span>
          <div className="relative h-20 w-[3px] overflow-hidden rounded-full bg-cream/25 md:h-24 md:w-1">
            <div className="absolute inset-0 animate-[scrollLine_1.8s_ease-in-out_infinite] rounded-full bg-gold shadow-[0_0_12px_rgba(184,149,107,0.6)]" />
          </div>
        </div>
      </div>
    </section>
  );
}
