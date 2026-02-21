import HeroSection from "./components/sections/HeroSection";
import About from "./components/sections/About";
import RealEstateSection from "./components/sections/RealEstateSection";
import ResortSection from "./components/sections/ResortSection";
import ReviewsSection from "./components/sections/ReviewsSection";
import WhatsAppCTA from "./components/sections/WhatsAppCTA";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <About />
      <RealEstateSection/>
      <ResortSection/>
      <ReviewsSection/>
      <WhatsAppCTA/>
    </main>
  );
}