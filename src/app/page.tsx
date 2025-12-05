import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PerfectHoliday from "@/components/PerfectHoliday";
import BreathtakingCities from "@/components/BreathtakingCities";
import Mediterranean from "@/components/Mediterranean";
import TravelReviews from "@/components/TravelReviews";
import BlogSection from "@/components/BlogSection";
import PackUpSection from "@/components/PackUpSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <PerfectHoliday />
      <BreathtakingCities />
      <Mediterranean />
      <TravelReviews />
      <BlogSection />
      <PackUpSection />
      <Footer />
    </div>
  );
}
