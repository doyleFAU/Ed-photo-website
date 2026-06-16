import { useEffect, useRef } from "react";
import { galleryImages } from "../data/images";
import { thumbUrl } from "../lib/images";
import { gsap, prefersReducedMotion } from "../lib/gsap";

const MOSAIC_COUNT = 48;

const tileSpans = [
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-2",
  "col-span-1 row-span-1",
  "col-span-2 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-2",
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-2 row-span-1",
  "col-span-1 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-2",
  "col-span-2 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-2",
  "col-span-1 row-span-1",
  "col-span-2 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-2",
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-2 row-span-1",
  "col-span-1 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-2",
  "col-span-2 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
];

const mosaicImages = Array.from({ length: MOSAIC_COUNT }, (_, i) => {
  return galleryImages[i % galleryImages.length];
});

type PhotoMosaicProps = {
  sectionRef: React.RefObject<HTMLElement | null>;
};

export function PhotoMosaic({ sectionRef }: PhotoMosaicProps) {
  const mosaicRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const mosaic = mosaicRef.current;
    if (!section || !mosaic) return;

    const tiles = mosaic.querySelectorAll("[data-mosaic-tile]");

    if (prefersReducedMotion()) {
      gsap.set(tiles, { opacity: 1, scale: 1, y: 0 });
      return;
    }

    gsap.set(tiles, { opacity: 0, scale: 0.9, y: 20 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 85%",
        end: "bottom 25%",
        scrub: 1.2,
      },
    });

    tiles.forEach((tile, i) => {
      tl.to(
        tile,
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.35,
          ease: "power2.out",
        },
        i * 0.025,
      );
    });

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [sectionRef]);

  return (
    <div
      ref={mosaicRef}
      className="pointer-events-none absolute inset-0 z-0"
      aria-hidden
    >
      <div className="grid h-full min-h-full w-full grid-cols-4 auto-rows-[minmax(72px,1fr)] gap-1 sm:grid-cols-6 sm:auto-rows-[minmax(80px,1fr)] md:grid-cols-8 md:gap-1.5 lg:grid-cols-10">
        {mosaicImages.map((img, i) => (
          <div
            key={`${img.id}-${i}`}
            data-mosaic-tile
            className={`overflow-hidden ${tileSpans[i] ?? "col-span-1 row-span-1"}`}
          >
            <img
              src={thumbUrl(img.file)}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
