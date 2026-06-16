import { useEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap";

type PreloaderProps = {
  onComplete: () => void;
};

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const onCompleteRef = useRef(onComplete);

  onCompleteRef.current = onComplete;

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const finish = () => onCompleteRef.current();

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      finish();
      return;
    }

    const obj = { value: 0 };
    let finished = false;

    const safeFinish = () => {
      if (finished) return;
      finished = true;
      finish();
    };

    const progressTween = gsap.to(obj, {
      value: 100,
      duration: 1.4,
      ease: "power2.inOut",
      onUpdate: () => setProgress(Math.round(obj.value)),
      onComplete: () => {
        gsap.to(panel, {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.7,
          ease: "power4.inOut",
          onComplete: safeFinish,
        });
      },
    });

    const fallback = window.setTimeout(safeFinish, 3500);

    return () => {
      window.clearTimeout(fallback);
      progressTween.kill();
    };
  }, []);

  return (
    <div
      ref={panelRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1a1a1e]"
    >
      <p className="font-display text-3xl tracking-wide text-[#f7f4ef] md:text-4xl">
        Giles Bradford
      </p>
      <p className="mt-2 text-xs uppercase tracking-[0.35em] text-[#b8956b]">Photography</p>
      <div className="mt-12 h-px w-48 overflow-hidden bg-[#2d2d32]">
        <div
          className="h-full origin-left bg-[#b8956b]"
          style={{ transform: `scaleX(${progress / 100})` }}
        />
      </div>
      <span className="mt-4 font-mono text-xs text-[#f7f4ef]/50">{progress}</span>
    </div>
  );
}
