import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { StatsBar } from "@/components/sections/StatsBar";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SignatureService } from "@/components/sections/SignatureService";
import { BeforeAfterGallery } from "@/components/sections/BeforeAfterGallery";
import { PricingSection } from "@/components/sections/PricingSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { BrandsServiced } from "@/components/sections/BrandsServiced";
import { LocationMap } from "@/components/sections/LocationMap";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { ServiceAreas } from "@/components/sections/ServiceAreas";
import { BookingForm } from "@/components/sections/BookingForm";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <StatsBar />
        <ServicesSection />
        <SignatureService />
        <BeforeAfterGallery />
        <PricingSection />
        <WhyChooseUs />
        <BrandsServiced />
        <LocationMap />
        <Testimonials />
        <FAQ />
        <ServiceAreas />
        <BookingForm />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}