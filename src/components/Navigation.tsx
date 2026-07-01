import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { gsap, ScrollTrigger } from "../lib/gsap";
import { site } from "../data/content";

type NavigationProps = {
  ready: boolean;
};

const links = [
  { to: "/", label: "Home" },
  { to: "/gallery", label: "Gallery" },
  { to: "/#contact", label: "Contact" },
];

export function Navigation({ ready }: NavigationProps) {
  const navRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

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
      if (menuOpen) return;
      gsap.to(nav, {
        y: -100,
        duration: 0.4,
      });
    };

    const trigger = ScrollTrigger.create({
      start: "top top",
      end: "max",
      onUpdate: (self) => {
        if (menuOpen) return;
        if (self.scroll() > 80 && self.direction === 1) hide();
        else if (self.direction === -1 || self.scroll() < 80) show();
      },
    });

    return () => trigger.kill();
  }, [ready, menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      ref={navRef}
      className={`fixed top-0 z-50 w-full px-4 py-4 safe-top md:px-10 md:py-5 ${ready ? "" : "pointer-events-none opacity-0"}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <Link to="/" className="group min-w-0">
          <span className="font-display text-lg tracking-wide text-charcoal sm:text-xl md:text-2xl">
            {site.name}
          </span>
          <span className="ml-2 hidden text-xs uppercase tracking-[0.25em] text-muted transition-colors group-hover:text-gold sm:inline">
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

        <div className="flex items-center gap-3">
          <Link
            to="/#contact"
            className="hidden min-h-11 items-center border border-charcoal/20 px-5 py-2.5 text-xs uppercase tracking-[0.2em] transition-all hover:border-gold hover:bg-gold hover:text-cream md:inline-flex"
          >
            Book a Shoot
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition-colors hover:border-gold md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            <span className="flex h-4 w-5 flex-col justify-between">
              <span
                className={`block h-0.5 w-full bg-charcoal transition-transform ${
                  menuOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-full bg-charcoal transition-opacity ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-full bg-charcoal transition-transform ${
                  menuOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          className="absolute inset-x-0 top-full border-t border-charcoal/10 bg-cream/95 px-4 py-4 shadow-lg backdrop-blur-md md:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {links.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-12 items-center rounded-lg px-4 text-sm uppercase tracking-[0.2em] transition-colors ${
                  location.pathname === to
                    ? "bg-charcoal text-cream"
                    : "text-charcoal hover:bg-charcoal/5"
                }`}
              >
                {label}
              </Link>
            ))}
            <Link
              to="/#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex min-h-12 items-center justify-center bg-gold px-4 text-sm uppercase tracking-[0.2em] text-charcoal"
            >
              Book a Shoot
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
