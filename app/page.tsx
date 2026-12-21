import { visitorAccess } from "@/lib/smart-access";
import { InstitutionalNoticeProvider } from "@/components/InstitutionalNotice";

export const dynamic = "force-dynamic";
import { IdentityProvider } from "@/components/InstitutionalIdentity";
import { CoalitionSection } from "@/components/CoalitionSection";
import { CommunitySection } from "@/components/CommunitySection";
import { FeasibilitySection } from "@/components/FeasibilitySection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TechnologyLab } from "@/components/TechnologyLab";
import { VolunteerForm } from "@/components/VolunteerForm";
import { Hero } from "@/components/Hero";
import { InvitationSection } from "@/components/InvitationSection";
import { PurposeSection } from "@/components/PurposeSection";
import { RealitySection } from "@/components/RealitySection";
import { VenezuelaRenaceSection } from "@/components/VenezuelaRenaceSection";

export default async function Home() {
  const access = await visitorAccess().catch(() => null);

  return (
    <InstitutionalNoticeProvider initialAccess={access}>
    {access?.accepted === true && <IdentityProvider>
    <main>
      <Header />
      <Hero />
      <PurposeSection />
      <TechnologyLab />
      <RealitySection />
      <CommunitySection />
      <CoalitionSection />
      <VenezuelaRenaceSection />
      <FeasibilitySection />
      <InvitationSection />
      <Footer />
      <VolunteerForm />
    </main>
    </IdentityProvider>}
    </InstitutionalNoticeProvider>
  );
}
