import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/gsap";
import {
  galleryImages,
  galleryCategories,
  isGalleryCategory,
  type GalleryCategory,
  type GalleryImage,
} from "../data/images";
import { thumbUrl } from "../lib/images";
import { Lightbox } from "../components/Lightbox";
import { Footer } from "../components/Footer";

function categoryFromParams(params: URLSearchParams): GalleryCategory {
  const value = params.get("category");
  return isGalleryCategory(value) ? value : "all";
}

export function GalleryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filter, setFilter] = useState<GalleryCategory>(() =>
    categoryFromParams(searchParams),
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered =
    filter === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === filter);

  useEffect(() => {
    setFilter(categoryFromParams(searchParams));
  }, [searchParams]);

  useEffect(() => {
    window.scrollTo(0, 0);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, []);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;

    const cards = grid.querySelectorAll("[data-grid-item]");
    if (!cards.length) return;

    const tween = gsap.fromTo(
      cards,
      { opacity: 0, y: 28 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.05,
        ease: "power3.out",
        scrollTrigger: {
          trigger: grid,
          start: "top 85%",
        },
      },
    );

    const fallback = window.setTimeout(() => {
      gsap.set(cards, { clearProps: "opacity,transform" });
    }, 1000);

    return () => {
      window.clearTimeout(fallback);
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [filter]);

  const setCategory = (cat: GalleryCategory) => {
    setFilter(cat);
    if (cat === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const openLightbox = (img: GalleryImage) => {
    const idx = filtered.findIndex((i) => i.id === img.id);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  const categoryLabels: Record<GalleryCategory, string> = {
    all: "All Work",
    interior: "Interior",
    exterior: "Exterior",
    aerial: "Aerial",
    twilight: "Twilight",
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
            {filter === "all"
              ? "A curated collection of Palm Beach estates, waterfront properties, and luxury interiors."
              : `Viewing ${filtered.length} ${categoryLabels[filter].toLowerCase()} ${
                  filtered.length === 1 ? "photo" : "photos"
                }.`}
          </p>

          <div className="mt-10 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`shrink-0 px-4 py-3 text-xs uppercase tracking-[0.2em] transition-all min-h-11 ${
                  filter === cat
                    ? "bg-charcoal text-cream"
                    : "border border-charcoal/15 text-muted hover:border-gold hover:text-charcoal"
                }`}
              >
                {categoryLabels[cat]}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 md:px-10">
        {filtered.length === 0 ? (
          <p className="mx-auto max-w-7xl text-muted">No photos in this category yet.</p>
        ) : (
          <div
            ref={gridRef}
            className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
          >
            {filtered.map((img, i) => (
              <button
                key={img.id}
                type="button"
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
        )}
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
