import { useEffect, useRef, useCallback } from "react";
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
  const touchStartX = useRef(0);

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

  const goPrev = () => onNavigate((index - 1 + images.length) % images.length);
  const goNext = () => onNavigate((index + 1) % images.length);

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-charcoal/95 backdrop-blur-sm safe-top safe-bottom"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? 0;
      }}
      onTouchEnd={(e) => {
        const endX = e.changedTouches[0]?.clientX ?? 0;
        const delta = endX - touchStartX.current;
        if (Math.abs(delta) < 48) return;
        if (delta > 0) goPrev();
        else goNext();
      }}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 z-10 flex min-h-11 min-w-11 items-center justify-center text-cream/80 transition-colors hover:text-cream md:right-10 md:top-10"
        aria-label="Close lightbox"
      >
        <span className="text-3xl leading-none">×</span>
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          goPrev();
        }}
        className="absolute left-3 z-10 flex min-h-11 min-w-11 items-center justify-center rounded-full border border-cream/20 text-cream transition-all hover:border-gold hover:bg-gold hover:text-charcoal md:left-4 md:h-12 md:w-12"
        aria-label="Previous image"
      >
        ←
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          goNext();
        }}
        className="absolute right-3 z-10 flex min-h-11 min-w-11 items-center justify-center rounded-full border border-cream/20 text-cream transition-all hover:border-gold hover:bg-gold hover:text-charcoal md:right-4 md:h-12 md:w-12"
        aria-label="Next image"
      >
        →
      </button>

      <figure
        className="relative mx-4 max-h-[85vh] max-w-6xl animate-[lightboxIn_0.5s_ease-out] sm:mx-6"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          key={current.id}
          src={imageUrl(current.file, 2000, 1333)}
          alt={current.title}
          className="max-h-[70vh] w-full object-contain sm:max-h-[80vh] sm:w-auto"
        />
        <figcaption className="mt-4 flex flex-col gap-2 text-cream sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-xl sm:text-2xl">{current.title}</h3>
            <p className="text-xs uppercase tracking-[0.25em] text-gold">{current.category}</p>
          </div>
          <span className="font-mono text-sm text-cream/50">
            {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
          </span>
        </figcaption>
        <p className="mt-2 text-center text-xs text-cream/40 sm:hidden">Swipe to browse</p>
      </figure>
    </div>
  );
}
