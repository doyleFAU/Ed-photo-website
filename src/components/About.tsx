import { ImageReveal } from "./ImageReveal";
import { aboutSections } from "../data/content";
import { imageUrl } from "../lib/images";

export function About() {
  return (
    <section id="about" className="px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.35em] text-gold">About</p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-charcoal md:text-5xl">
            A photographer trusted by Palm Beach's finest brokerages
          </h2>
          <p className="mt-6 text-muted">
            For over two decades, Giles Bradford has captured the architecture,
            light, and lifestyle of South Florida's most extraordinary properties —
            from lakefront estates on the Intracoastal to penthouse residences
            overlooking the Atlantic.
          </p>
        </div>

        <div className="space-y-24 md:space-y-32">
          {aboutSections.map((section, i) => (
            <div
              key={section.title}
              className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <ImageReveal
                src={imageUrl(section.image, 1200, 800)}
                alt={section.title}
                direction={section.reveal}
                parallax={6}
                className="aspect-[4/3] md:aspect-[5/4]"
              />

              <div>
                <h3 className="font-display text-3xl text-charcoal md:text-4xl">
                  {section.title}
                </h3>
                <blockquote className="mt-6 border-l-2 border-gold pl-6">
                  <p className="font-display text-xl italic leading-relaxed text-charcoal-soft md:text-2xl">
                    "{section.quote}"
                  </p>
                  <cite className="mt-4 block text-sm not-italic uppercase tracking-[0.2em] text-muted">
                    — {section.author}
                  </cite>
                </blockquote>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
