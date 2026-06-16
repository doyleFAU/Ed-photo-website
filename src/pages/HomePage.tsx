import { Hero } from "../components/Hero";
import { HorizontalGallery } from "../components/HorizontalGallery";
import { About } from "../components/About";
import { Services } from "../components/Services";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";
import { StorySection } from "../components/StorySection";

type HomePageProps = {
  ready: boolean;
};

export function HomePage({ ready }: HomePageProps) {
  return (
    <>
      <Hero ready={ready} />
      <HorizontalGallery />

      <StorySection />

      <About />
      <Services />
      <Contact />
      <Footer />
    </>
  );
}
