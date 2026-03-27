import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import GallerySection from "@/components/GallerySection";
import AmenitiesSection from "@/components/AmenitiesSection";
import ReviewsSection from "@/components/ReviewsSection";
import AvailabilitySection from "@/components/AvailabilitySection";
import LocationSection from "@/components/LocationSection";
import ContactSection from "@/components/ContactSection";
import FooterSection from "@/components/FooterSection";

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <HeroSection />
    <AboutSection />
    <GallerySection />
    <AmenitiesSection />
    <ReviewsSection />
    <AvailabilitySection />
    <LocationSection />
    <ContactSection />
    <FooterSection />
  </div>
);

export default Index;
