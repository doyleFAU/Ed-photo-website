import { useRef } from "react";
import { SplitTextReveal } from "./SplitTextReveal";
import { StoryCamera } from "./StoryCamera";
import { PhotoMosaic } from "./PhotoMosaic";
import { PropertyCounter } from "./PropertyCounter";

export function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden px-6 py-24 md:px-10 md:py-32"
    >
      <PhotoMosaic sectionRef={sectionRef} />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mx-auto w-full max-w-3xl rounded-2xl bg-cream/80 px-8 py-10 text-center shadow-sm backdrop-blur-md md:px-12 md:py-12">
          <SplitTextReveal
            lines={["Every property", "has a story"]}
            className="text-center"
          />
        </div>

        <div className="relative mx-auto my-12 flex flex-col items-center md:my-16">
          <StoryCamera />

          <div className="mt-10 w-full max-w-xl rounded-2xl bg-cream/80 px-8 py-10 shadow-sm backdrop-blur-md md:mt-12 md:px-10 md:py-12">
            <PropertyCounter sectionRef={sectionRef} />
            <p className="mx-auto mt-8 max-w-lg text-center text-muted">
              From twilight exteriors to sun-drenched interiors, each image is crafted
              to elevate the listing and inspire the buyer.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
