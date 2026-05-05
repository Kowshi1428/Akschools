import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSlider from "@/components/HeroSlider";
import ValuesSection from "@/components/ValuesSection";
import PrincipalSection from "@/components/PrincipalSection";
import StatsSection from "@/components/StatsSection";
import FacilitiesSection from "@/components/FacilitiesSection";
import NewsSection from "@/components/NewsSection";

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <HeroSlider />
    <ValuesSection />
    <PrincipalSection />
    <StatsSection />
    <NewsSection />
    <FacilitiesSection />
    <Footer />
  </div>
);

export default Index;
