import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/gsap";
import { galleryImages, type GalleryImage } from "../data/images";
import { thumbUrl } from "../lib/images";
import { Lightbox } from "../components/Lightbox";
import { Footer } from "../components/Footer";

const categories = ["all", "interior", "exterior", "aerial", "twilight"] as const;

export function GalleryPage() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered =
    filter === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === filter);

  useEffect(() => {
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, []);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;

    const cards = grid.querySelectorAll("[data-grid-item]");
    gsap.fromTo(
      cards,
      {
        clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
        opacity: 0.6,
      },
      {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        opacity: 1,
        duration: 0.8,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: {
          trigger: grid,
          start: "top 80%",
        },
      },
    );

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === grid) st.kill();
      });
    };
  }, [filter]);

  const openLightbox = (img: GalleryImage) => {
    const idx = filtered.findIndex((i) => i.id === img.id);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  return (
    <>
      <section className="px-6 pb-8 pt-32 md:px-10 md:pt-40">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/"
            className="text-xs uppercase tracking-[0.25em] text-muted transition-colors hover:text-gold"
          >
            ← Back Home
          </Link>

          <h1 className="mt-6 font-display text-5xl text-charcoal md:text-6xl">Gallery</h1>
          <p className="mt-4 max-w-xl text-muted">
            A curated collection of Palm Beach estates, waterfront properties, and
            luxury interiors.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 text-xs uppercase tracking-[0.2em] transition-all ${
                  filter === cat
                    ? "bg-charcoal text-cream"
                    : "border border-charcoal/15 text-muted hover:border-gold hover:text-charcoal"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 md:px-10">
        <div
          ref={gridRef}
          className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {filtered.map((img, i) => (
            <button
              key={img.id}
              data-grid-item
              onClick={() => openLightbox(img)}
              className={`group relative overflow-hidden text-left ${
                i % 7 === 0 ? "sm:col-span-2 sm:row-span-2" : ""
              } ${i % 7 === 0 ? "aspect-[16/10] sm:aspect-auto sm:min-h-[480px]" : "aspect-[4/3]"}`}
            >
              <img
                src={thumbUrl(img.file)}
                alt={img.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-500 group-hover:bg-charcoal/30" />
              <div className="absolute inset-x-0 bottom-0 translate-y-full p-5 transition-transform duration-500 group-hover:translate-y-0">
                <span className="text-[10px] uppercase tracking-[0.3em] text-gold-light">
                  {img.category}
                </span>
                <h3 className="font-display text-xl text-cream">{img.title}</h3>
              </div>
            </button>
          ))}
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          images={filtered}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}

      <Footer />
    </>
  );
}
