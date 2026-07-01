import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/gsap";
import { featuredImages } from "../data/images";
import { thumbUrl } from "../lib/images";

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [breakpoint]);

  return isMobile;
}

export function HorizontalGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (isMobile) return;

    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    if (prefersReducedMotion()) return;

    const getScrollDistance = () => track.scrollWidth - window.innerWidth;

    const tween = gsap.to(track, {
      x: () => -getScrollDistance(),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${getScrollDistance()}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    });

    track.querySelectorAll("[data-gallery-card]").forEach((card, i) => {
      gsap.fromTo(
        card,
        { clipPath: "inset(8% 6% 8% 6%)", scale: 0.95 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            containerAnimation: tween,
            start: "left 90%",
            end: "left 40%",
            scrub: true,
          },
        },
      );

      const img = card.querySelector("img");
      if (img) {
        gsap.fromTo(
          img,
          { x: i % 2 === 0 ? "-8%" : "8%" },
          {
            x: i % 2 === 0 ? "8%" : "-8%",
            ease: "none",
            scrollTrigger: {
              trigger: card,
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          },
        );
      }
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === section || st.vars.containerAnimation === tween) st.kill();
      });
    };
  }, [isMobile]);

  const header = (
    <div className={isMobile ? "px-6" : "absolute left-6 top-8 z-10 md:left-10 md:top-12"}>
      <p className="text-xs uppercase tracking-[0.35em] text-gold">Selected Work</p>
      <h2 className="mt-2 font-display text-3xl text-cream sm:text-4xl md:text-5xl">
        {isMobile ? "Swipe the Collection" : "Scroll the Collection"}
      </h2>
    </div>
  );

  if (isMobile) {
    return (
      <section className="relative bg-charcoal py-16">
        {header}
        <div
          className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          data-lenis-prevent
        >
          {featuredImages.map((img, i) => (
            <Link
              key={img.id}
              to={`/gallery?category=${img.category}`}
              className="relative block h-[58vh] min-w-[85vw] shrink-0 snap-center overflow-hidden"
            >
              <img
                src={thumbUrl(img.file)}
                alt={img.title}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-5">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light">
                  {String(i + 1).padStart(2, "0")} — {img.category}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-cream">
                  {img.title}
                </h3>
              </div>
            </Link>
          ))}

          <Link
            to="/gallery"
            className="flex h-[58vh] min-w-[70vw] shrink-0 snap-center flex-col items-center justify-center gap-4 text-cream"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-cream/30">
              →
            </span>
            <span className="text-xs uppercase tracking-[0.25em]">Full Gallery</span>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="relative bg-charcoal">
      {header}

      <div
        ref={trackRef}
        className="flex h-[100svh] items-center gap-6 px-6 pt-24 md:gap-8 md:px-10"
      >
        {featuredImages.map((img, i) => (
          <Link
            key={img.id}
            to={`/gallery?category=${img.category}`}
            data-gallery-card
            className="relative block h-[55vh] w-[75vw] shrink-0 overflow-hidden md:h-[65vh] md:w-[45vw]"
          >
            <img
              src={thumbUrl(img.file)}
              alt={img.title}
              className="h-[120%] w-[120%] max-w-none object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 md:p-8">
              <span className="text-sm font-bold uppercase tracking-[0.25em] text-gold-light md:text-base">
                <span className="font-mono text-base font-bold text-cream md:text-lg">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mx-2 text-gold/60">—</span>
                <span className="text-gold-light">{img.category}</span>
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold text-cream md:text-3xl">
                {img.title}
              </h3>
            </div>
          </Link>
        ))}

        <div className="flex h-[55vh] w-[40vw] shrink-0 items-center justify-center md:h-[65vh] md:w-[25vw]">
          <Link
            to="/gallery"
            className="group flex flex-col items-center gap-4 text-cream"
          >
            <span className="flex h-20 w-20 items-center justify-center rounded-full border border-cream/30 transition-all group-hover:border-gold group-hover:bg-gold group-hover:text-charcoal">
              →
            </span>
            <span className="text-xs uppercase tracking-[0.25em]">Full Gallery</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
