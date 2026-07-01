import { useState } from "react";
import { site } from "../data/content";
import { buildMailtoUrl, isValidEmail, sanitizeText } from "../lib/security";

export function Contact() {
  const [error, setError] = useState("");

  return (
    <section id="contact" className="px-4 py-20 safe-bottom sm:px-6 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-gold">Contact</p>
            <h2 className="mt-4 font-display text-3xl text-charcoal sm:text-4xl md:text-5xl">
              Let's discuss your next listing
            </h2>
            <p className="mt-6 max-w-md text-muted">
              For inquiries into my work or availability, please reach out. I thank
              you for your interest, and I will do my best to get back to you soon.
            </p>

            <div className="mt-10 space-y-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Location</p>
                <p className="mt-1 text-charcoal">{site.location}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Phone</p>
                <a
                  href={site.phoneHref}
                  className="mt-1 block min-h-11 py-1 text-charcoal transition-colors hover:text-gold"
                >
                  {site.phone}
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Email</p>
                <a
                  href={site.emailHref}
                  className="mt-1 block min-h-11 break-all py-1 text-charcoal transition-colors hover:text-gold"
                >
                  {site.email}
                </a>
              </div>
            </div>
          </div>

          <form
            className="space-y-6"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              setError("");

              const form = e.currentTarget;
              const data = new FormData(form);

              if (data.get("company")) return;

              const name = sanitizeText(String(data.get("name") ?? ""), 80);
              const email = sanitizeText(String(data.get("email") ?? ""), 254);
              const message = sanitizeText(String(data.get("message") ?? ""), 2000);

              if (!name || !message) {
                setError("Please fill in your name and message.");
                return;
              }

              if (!isValidEmail(email)) {
                setError("Please enter a valid email address.");
                return;
              }

              window.location.href = buildMailtoUrl({
                to: site.emailHref,
                name,
                email,
                message,
              });
            }}
          >
            <div className="absolute left-[-9999px] h-px w-px overflow-hidden" aria-hidden>
              <label htmlFor="company">Company</label>
              <input
                id="company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div>
              <label htmlFor="name" className="text-xs uppercase tracking-[0.2em] text-muted">
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                autoComplete="name"
                maxLength={80}
                className="mt-2 w-full border-b border-charcoal/20 bg-transparent py-3 text-base outline-none transition-colors focus:border-gold"
              />
            </div>
            <div>
              <label htmlFor="email" className="text-xs uppercase tracking-[0.2em] text-muted">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                inputMode="email"
                maxLength={254}
                className="mt-2 w-full border-b border-charcoal/20 bg-transparent py-3 text-base outline-none transition-colors focus:border-gold"
              />
            </div>
            <div>
              <label htmlFor="message" className="text-xs uppercase tracking-[0.2em] text-muted">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                maxLength={2000}
                className="mt-2 w-full resize-y border-b border-charcoal/20 bg-transparent py-3 text-base outline-none transition-colors focus:border-gold"
              />
            </div>

            {error && (
              <p className="text-sm text-charcoal" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="min-h-12 w-full bg-charcoal px-8 py-4 text-xs uppercase tracking-[0.2em] text-cream transition-colors hover:bg-gold hover:text-charcoal sm:w-auto"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
