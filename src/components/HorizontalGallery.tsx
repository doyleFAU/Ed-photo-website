import { Link } from "react-router-dom";
import { featuredImages } from "../data/images";
import { thumbUrl } from "../lib/images";

export function HorizontalGallery() {
  return (
    <section className="relative bg-charcoal py-16 md:py-20">
      <div className="px-6 md:px-10">
        <p className="text-xs uppercase tracking-[0.35em] text-gold">Selected Work</p>
        <h2 className="mt-2 font-display text-3xl text-cream sm:text-4xl md:text-5xl">
          Swipe the Collection
        </h2>
      </div>

      <div
        className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 md:gap-8 md:px-10 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        data-lenis-prevent
      >
        {featuredImages.map((img, i) => (
          <Link
            key={img.id}
            to={`/gallery?category=${img.category}`}
            className="relative block h-[58vh] min-w-[85vw] shrink-0 snap-center overflow-hidden md:h-[65vh] md:min-w-[45vw]"
          >
            <img
              src={thumbUrl(img.file)}
              alt={img.title}
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-5 md:p-8">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light md:text-sm">
                <span className="font-mono text-base font-bold text-cream md:text-lg">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mx-2 text-gold/60">—</span>
                <span>{img.category}</span>
              </span>
              <h3 className="mt-2 font-display text-xl font-semibold text-cream md:text-3xl">
                {img.title}
              </h3>
            </div>
          </Link>
        ))}

        <Link
          to="/gallery"
          className="flex h-[58vh] min-w-[70vw] shrink-0 snap-center flex-col items-center justify-center gap-4 text-cream md:h-[65vh] md:min-w-[25vw]"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-cream/30 md:h-20 md:w-20">
            →
          </span>
          <span className="text-xs uppercase tracking-[0.25em]">Full Gallery</span>
        </Link>
      </div>
    </section>
  );
}
