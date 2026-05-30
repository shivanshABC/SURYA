import Navbar from "@/components/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import SolarCalculator from "@/components/sections/SolarCalculator";
import BillAnalysis from "@/components/sections/BillAnalysis";
import HomeownerJourney from "@/components/sections/HomeownerJourney";
import InstallerOS from "@/components/sections/InstallerOS";
import FinancingSection from "@/components/sections/FinancingSection";
import SubsidySection from "@/components/sections/SubsidySection";
import IndiaInsights from "@/components/sections/IndiaInsights";
import NetworkEffects from "@/components/sections/NetworkEffects";
import CompetitiveAdvantage from "@/components/sections/CompetitiveAdvantage";
import ROISimulator from "@/components/sections/ROISimulator";
import Testimonials from "@/components/sections/Testimonials";
import PricingSection from "@/components/sections/PricingSection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <HeroSection />
      <SolarCalculator />
      <BillAnalysis />
      <HomeownerJourney />
      <InstallerOS />
      <FinancingSection />
      <SubsidySection />
      <IndiaInsights />
      <NetworkEffects />
      <CompetitiveAdvantage />
      <ROISimulator />
      <Testimonials />
      <PricingSection />
      <Footer />
    </main>
  );
}
