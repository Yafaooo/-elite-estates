import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AdvancedFilter } from "@/components/AdvancedFilter";
import { PropertyGrid } from "@/components/PropertyGrid";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col w-full overflow-x-hidden">
      <Navbar />
      <Hero />
      <AdvancedFilter />
      <PropertyGrid />
      <WhyChooseUs />
      <ContactSection />
      <Footer />
    </main>
  );
}
