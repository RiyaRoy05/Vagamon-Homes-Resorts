import HeroSection from "@/app/components/sections/HeroSection";
import About from "@/app/components/sections/About";
import RealEstateSection from "@/app/components/sections/RealEstateSection";
import ResortSection from "@/app/components/sections/ResortSection";
import ReviewsSection from "@/app/components/sections/ReviewsSection";
import WhatsAppCTA from "@/app/components/sections/WhatsAppCTA";

export const metadata = {
  title: "Vagamon Homes & Resorts | Real Estate & Resort Booking",
  description:
    "Explore premium real estate properties and resorts in Vagamon. Buy land, villas, and book nature resorts with direct WhatsApp contact.",
};

export default function Home() {
  return (
    <main>
      <HeroSection />
      <section className="bg-white">
        <About />
      </section>
      <div className="w-24 h-1 bg-green-600 mx-auto my-16"></div>
      <section className="bg-gray-50">
        <RealEstateSection />
      </section>
      <section className="bg-green-50 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-lg md:text-xl font-semibold text-gray-900">
            10+ Verified Properties • 5+ Premium Resorts • Direct WhatsApp Contact
          </p>
          <p className="text-gray-600 mt-2">
            Trusted listings focused exclusively on Vagamon
          </p>
        </div>
      </section>
      <section className="bg-white">
        <ResortSection />
      </section>
      <div className="w-24 h-1 bg-green-600 mx-auto my-16 rounded"></div>
      <section className="bg-gray-50">
        <ReviewsSection />
      </section>
      <WhatsAppCTA />
    </main>
  );
}