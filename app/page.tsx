import { IdentityProvider } from "@/components/InstitutionalIdentity";
import { CoalitionSection } from "@/components/CoalitionSection";
import { CommunitySection } from "@/components/CommunitySection";
import { FeasibilitySection } from "@/components/FeasibilitySection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { InvitationSection } from "@/components/InvitationSection";
import { PurposeSection } from "@/components/PurposeSection";
import { RealitySection } from "@/components/RealitySection";
import { VenezuelaRenaceSection } from "@/components/VenezuelaRenaceSection";

export default function Home() {
  return (
    <IdentityProvider>
    <main>
      <Header />
      <Hero />
      <PurposeSection />
      <RealitySection />
      <CommunitySection />
      <CoalitionSection />
      <FeasibilitySection />
      <VenezuelaRenaceSection />
      <InvitationSection />
      <Footer />
    </main>
    </IdentityProvider>
  );
}
