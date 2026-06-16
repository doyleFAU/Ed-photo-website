import { site } from "../data/content";

export function Contact() {
  return (
    <section id="contact" className="px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-gold">Contact</p>
            <h2 className="mt-4 font-display text-4xl text-charcoal md:text-5xl">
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
                  className="mt-1 block text-charcoal transition-colors hover:text-gold"
                >
                  {site.phone}
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Email</p>
                <a
                  href={site.emailHref}
                  className="mt-1 block text-charcoal transition-colors hover:text-gold"
                >
                  {site.email}
                </a>
              </div>
            </div>
          </div>

          <form
            className="space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const data = new FormData(form);
              const name = data.get("name");
              const email = data.get("email");
              const message = data.get("message");
              window.location.href = `${site.emailHref}?subject=Photography Inquiry from ${name}&body=${encodeURIComponent(String(message))}%0A%0AFrom: ${email}`;
            }}
          >
            <div>
              <label htmlFor="name" className="text-xs uppercase tracking-[0.2em] text-muted">
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                className="mt-2 w-full border-b border-charcoal/20 bg-transparent py-3 outline-none transition-colors focus:border-gold"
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
                className="mt-2 w-full border-b border-charcoal/20 bg-transparent py-3 outline-none transition-colors focus:border-gold"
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
                className="mt-2 w-full resize-none border-b border-charcoal/20 bg-transparent py-3 outline-none transition-colors focus:border-gold"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-charcoal px-8 py-4 text-xs uppercase tracking-[0.2em] text-cream transition-colors hover:bg-gold hover:text-charcoal md:w-auto"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
