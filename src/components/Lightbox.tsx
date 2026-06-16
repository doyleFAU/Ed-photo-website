import { useEffect, useCallback } from "react";
import { imageUrl } from "../lib/images";
import type { GalleryImage } from "../data/images";

type LightboxProps = {
  images: GalleryImage[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export function Lightbox({ images, index, onClose, onNavigate }: LightboxProps) {
  const current = images[index];

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((index + 1) % images.length);
      if (e.key === "ArrowLeft") onNavigate((index - 1 + images.length) % images.length);
    },
    [index, images.length, onClose, onNavigate],
  );

  useEffect(() => {
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [handleKey]);

  if (!current) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-charcoal/95 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
    >
      <button
        onClick={onClose}
        className="absolute right-6 top-6 z-10 text-cream/60 transition-colors hover:text-cream md:right-10 md:top-10"
        aria-label="Close lightbox"
      >
        <span className="text-3xl">×</span>
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onNavigate((index - 1 + images.length) % images.length);
        }}
        className="absolute left-4 z-10 hidden h-12 w-12 items-center justify-center rounded-full border border-cream/20 text-cream transition-all hover:border-gold hover:bg-gold hover:text-charcoal md:flex"
        aria-label="Previous image"
      >
        ←
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onNavigate((index + 1) % images.length);
        }}
        className="absolute right-4 z-10 hidden h-12 w-12 items-center justify-center rounded-full border border-cream/20 text-cream transition-all hover:border-gold hover:bg-gold hover:text-charcoal md:flex"
        aria-label="Next image"
      >
        →
      </button>

      <figure
        className="relative mx-6 max-h-[85vh] max-w-6xl animate-[lightboxIn_0.5s_ease-out]"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          key={current.id}
          src={imageUrl(current.file, 2000, 1333)}
          alt={current.title}
          className="max-h-[80vh] w-auto object-contain"
        />
        <figcaption className="mt-4 flex items-center justify-between text-cream">
          <div>
            <h3 className="font-display text-2xl">{current.title}</h3>
            <p className="text-xs uppercase tracking-[0.25em] text-gold">{current.category}</p>
          </div>
          <span className="font-mono text-sm text-cream/50">
            {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
