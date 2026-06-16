import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { gsap, ScrollTrigger } from "../lib/gsap";
import { site } from "../data/content";

type NavigationProps = {
  ready: boolean;
};

export function Navigation({ ready }: NavigationProps) {
  const navRef = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => {
    if (!ready) return;

    const nav = navRef.current;
    if (!nav) return;

    gsap.fromTo(
      nav,
      { y: -16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
    );
  }, [ready]);

  useEffect(() => {
    if (!ready) return;

    const nav = navRef.current;
    if (!nav) return;

    const show = () => {
      gsap.to(nav, {
        y: 0,
        backgroundColor: "rgba(247, 244, 239, 0.92)",
        backdropFilter: "blur(12px)",
        boxShadow: "0 1px 0 rgba(26,26,30,0.08)",
        duration: 0.4,
      });
    };

    const hide = () => {
      gsap.to(nav, {
        y: -100,
        duration: 0.4,
      });
    };

    const trigger = ScrollTrigger.create({
      start: "top top",
      end: "max",
      onUpdate: (self) => {
        if (self.scroll() > 80 && self.direction === 1) hide();
        else if (self.direction === -1 || self.scroll() < 80) show();
      },
    });

    return () => trigger.kill();
  }, [ready]);

  const links = [
    { to: "/", label: "Home" },
    { to: "/gallery", label: "Gallery" },
    { to: "/#contact", label: "Contact" },
  ];

  return (
    <header
      ref={navRef}
      className={`fixed top-0 z-50 w-full px-6 py-5 md:px-10 ${ready ? "" : "pointer-events-none opacity-0"}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link to="/" className="group">
          <span className="font-display text-xl tracking-wide text-charcoal md:text-2xl">
            {site.name}
          </span>
          <span className="ml-2 text-xs uppercase tracking-[0.25em] text-muted group-hover:text-gold transition-colors">
            {site.tagline}
          </span>
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`relative text-xs uppercase tracking-[0.2em] transition-colors hover:text-gold ${
                location.pathname === to ? "text-gold" : "text-charcoal"
              }`}
            >
              {label}
              {location.pathname === to && (
                <span className="absolute -bottom-1 left-0 h-px w-full bg-gold" />
              )}
            </Link>
          ))}
        </nav>

        <Link
          to="/#contact"
          className="hidden border border-charcoal/20 px-5 py-2.5 text-xs uppercase tracking-[0.2em] transition-all hover:border-gold hover:bg-gold hover:text-cream md:inline-block"
        >
          Book a Shoot
        </Link>
      </div>
    </header>
  );
}
