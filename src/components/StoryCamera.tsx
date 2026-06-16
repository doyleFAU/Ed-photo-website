import lensSrc from "../assets/camera-lens.svg";
import MetallicPaint from "./MetallicPaint";

export function StoryCamera() {
  return (
    <div
      className="relative z-10 mx-auto my-12 w-[min(100%,32rem)] md:my-16 md:w-[min(100%,40rem)] lg:w-[min(100%,48rem)]"
      aria-hidden
    >
      <svg
        viewBox="0 0 280 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full drop-shadow-lg"
      >
        {/* Strap lug */}
        <rect x="52" y="48" width="10" height="8" rx="2" fill="#2d2d32" />
        <rect x="218" y="48" width="10" height="8" rx="2" fill="#2d2d32" />

        {/* Top plate / viewfinder */}
        <rect x="95" y="38" width="90" height="28" rx="6" fill="#2d2d32" />
        <rect x="118" y="44" width="44" height="16" rx="3" fill="#1a1a1e" />

        {/* Shutter button */}
        <circle cx="210" cy="52" r="7" fill="#b8956b" />
        <circle cx="210" cy="52" r="4" fill="#d4b896" />

        {/* Camera body */}
        <rect x="40" y="62" width="200" height="118" rx="18" fill="#1a1a1e" />
        <rect x="40" y="62" width="200" height="118" rx="18" stroke="#3d3d42" strokeWidth="1.5" />

        {/* Grip texture lines */}
        <line x1="58" y1="90" x2="58" y2="155" stroke="#3d3d42" strokeWidth="2" strokeLinecap="round" />
        <line x1="66" y1="90" x2="66" y2="155" stroke="#3d3d42" strokeWidth="2" strokeLinecap="round" />

        {/* Flash */}
        <rect x="195" y="78" width="28" height="18" rx="4" fill="#3d3d42" />
        <rect x="199" y="82" width="20" height="10" rx="2" fill="#4a4a50" />

        {/* Lens barrel outer ring */}
        <circle cx="140" cy="121" r="54" fill="#2d2d32" />
        <circle cx="140" cy="121" r="54" stroke="#3d3d42" strokeWidth="2" />

        {/* Gold accent ring */}
        <circle
          cx="140"
          cy="121"
          r="48"
          fill="none"
          stroke="#b8956b"
          strokeWidth="2.5"
          opacity="0.85"
        />

        {/* Inner barrel */}
        <circle cx="140" cy="121" r="42" fill="#1a1a1e" />

        {/* Lens glass placeholder — metallic paint renders on top */}
        <circle cx="140" cy="121" r="36" fill="#111111" />

        {/* Subtle highlight arc on body */}
        <path
          d="M 55 75 Q 140 68 225 75"
          stroke="#ffffff"
          strokeWidth="1"
          strokeOpacity="0.06"
          fill="none"
        />
      </svg>

      {/* Metallic lens overlay */}
      <div className="absolute left-1/2 top-[60.5%] h-[36%] w-[36%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full ring-1 ring-gold/30">
        <MetallicPaint
          imageSrc={lensSrc}
          seed={42}
          scale={4}
          patternSharpness={1}
          noiseScale={0.5}
          speed={0.3}
          liquid={0.75}
          mouseAnimation={false}
          brightness={2}
          contrast={0.5}
          refraction={0.01}
          blur={0.015}
          chromaticSpread={2}
          fresnel={1}
          angle={0}
          waveAmplitude={1}
          distortion={1}
          contour={0.2}
          lightColor="#ffffff"
          darkColor="#111111"
          tintColor="#b8956b"
        />
      </div>
    </div>
  );
}
