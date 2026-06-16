import { Link } from "react-router-dom";
import { site } from "../data/content";

export function Footer() {
  return (
    <footer className="border-t border-charcoal/10 px-6 py-12 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <p className="font-display text-xl text-charcoal">{site.name}</p>
          <p className="text-xs uppercase tracking-[0.25em] text-muted">{site.tagline}</p>
        </div>

        <nav className="flex gap-8">
          <Link to="/" className="text-xs uppercase tracking-[0.2em] text-muted hover:text-gold">
            Home
          </Link>
          <Link
            to="/gallery"
            className="text-xs uppercase tracking-[0.2em] text-muted hover:text-gold"
          >
            Gallery
          </Link>
          <Link
            to="/#contact"
            className="text-xs uppercase tracking-[0.2em] text-muted hover:text-gold"
          >
            Contact
          </Link>
        </nav>

        <p className="text-xs text-muted">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
