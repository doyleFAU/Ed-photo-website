import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, prefersReducedMotion } from "../lib/gsap";
import { services, clients } from "../data/content";

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    gsap.fromTo(
      section.querySelectorAll("[data-service-row]"),
      { x: -40, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.18,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
        },
      },
    );

    gsap.fromTo(
      section.querySelectorAll("[data-client-pill]"),
      { y: 16, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section.querySelector("[data-clients]"),
          start: "top 85%",
        },
      },
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-charcoal px-6 py-28 md:px-10 md:py-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-gold/5 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-gold/40 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 border-b border-cream/10 pb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">
              Services
            </p>
            <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight text-cream md:text-6xl">
              Crafted for listings that demand attention
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-cream/55 md:text-right md:text-base">
            Every shoot is tailored to the property — from sunlit interiors to
            twilight exteriors that stop the scroll.
          </p>
        </div>

        <div className="mt-4 divide-y divide-cream/10">
          {services.map((service, i) => (
            <Link
              key={service.title}
              to={`/gallery?category=${service.category}`}
              data-service-row
              className="group grid gap-4 py-10 transition-colors hover:bg-cream/[0.03] md:grid-cols-12 md:items-center md:gap-8 md:py-14"
            >
              <div className="md:col-span-2">
                <span className="font-display text-5xl font-bold leading-none text-cream/15 transition-colors duration-500 group-hover:text-gold/50 md:text-7xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="md:col-span-4">
                <h3 className="font-display text-2xl font-semibold text-cream transition-colors group-hover:text-gold-light md:text-4xl">
                  {service.title}
                </h3>
              </div>

              <p className="md:col-span-5 text-base leading-relaxed text-cream/60 md:text-lg">
                {service.description}
              </p>

              <div className="hidden md:col-span-1 md:flex md:justify-end">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/30 transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-charcoal">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div data-clients className="mt-20 pt-12">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-cream/40">
            Trusted by Palm Beach brokerages
          </p>
          <div className="flex flex-wrap gap-3">
            {clients.map((client) => (
              <span
                key={client}
                data-client-pill
                className="rounded-full border border-cream/15 bg-cream/5 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-cream/70 transition-colors hover:border-gold/50 hover:bg-gold/10 hover:text-cream"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
