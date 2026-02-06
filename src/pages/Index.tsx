import Hero from "@/components/sections/Hero";
import ConsciousnessSection from "@/components/sections/ConsciousnessSection";
import BeliefBreaking from "@/components/sections/BeliefBreaking";
import WeightProtection from "@/components/sections/WeightProtection";
import InvisibleCycle from "@/components/sections/InvisibleCycle";
import WhatYouLearn from "@/components/sections/WhatYouLearn";
import WhoIsItFor from "@/components/sections/WhoIsItFor";
import PricingSection from "@/components/sections/PricingSection";
import AuthoritySection from "@/components/sections/AuthoritySection";
import FinalCTA from "@/components/sections/FinalCTA";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <ConsciousnessSection />
      <BeliefBreaking />
      <WeightProtection />
      <InvisibleCycle />
      <WhatYouLearn />
      <WhoIsItFor />
      <PricingSection />
      <AuthoritySection />
      <FinalCTA />
    </main>
  );
};

export default Index;
