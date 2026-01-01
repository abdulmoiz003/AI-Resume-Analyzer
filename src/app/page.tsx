import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustedBy } from "@/components/TrustedBy";
import { StatsSection } from "@/components/StatsSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { HowItWorks } from "@/components/HowItWorks";
import { TemplatesSection } from "@/components/TemplatesSection";
import { FAQSection } from "@/components/FAQSection";
import { Footer } from "@/components/Footer";
import { BackgroundEffects } from "@/components/BackgroundEffects";

export default function Home() {
  return (
    <main className="min-h-screen text-slate-50 font-sans selection:bg-emerald-500/30 relative">
      <BackgroundEffects />
      <Header />
      <Hero />
      <TrustedBy />
      <StatsSection />
      <FeaturesSection />
      <HowItWorks />
      <TemplatesSection />
      <FAQSection />
      <Footer />
    </main>
  );
}
