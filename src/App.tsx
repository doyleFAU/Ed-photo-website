import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ScrollTrigger, killAllScrollTriggers } from "./lib/gsap";
import { useLenis } from "./hooks/useLenis";
import { Navigation } from "./components/Navigation";
import { Preloader } from "./components/Preloader";
import { HomePage } from "./pages/HomePage";
import { GalleryPage } from "./pages/GalleryPage";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    killAllScrollTriggers();
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 100);
        return;
      }
    }
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [pathname, hash]);

  return null;
}

function AppContent() {
  const [ready, setReady] = useState(false);
  useLenis();

  const handleLoadComplete = useCallback(() => {
    setReady(true);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, []);

  return (
    <>
      {!ready && <Preloader onComplete={handleLoadComplete} />}
      <Navigation ready={ready} />
      <ScrollToTop />
      <main>
        <Routes>
          <Route path="/" element={<HomePage ready={ready} />} />
          <Route path="/gallery" element={<GalleryPage />} />
        </Routes>
      </main>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
