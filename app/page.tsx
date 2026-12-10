import { CoalitionSection } from "@/components/CoalitionSection";
import { CommunitySection } from "@/components/CommunitySection";
import { FeasibilitySection } from "@/components/FeasibilitySection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PurposeSection } from "@/components/PurposeSection";
import { RealitySection } from "@/components/RealitySection";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <PurposeSection />
      <RealitySection />
      <CommunitySection />
      <CoalitionSection />
      <FeasibilitySection />
      <Footer />
    </main>
  );
}
