import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroSection } from "@/components/landing/hero";
import { FeatureSection } from "@/components/landing/feature-section";
import { TemplateShowcase } from "@/components/landing/template-showcase";
import { HowItWorks } from "@/components/landing/how-it-works";
import { BenefitsSection } from "@/components/landing/benefits";
import { Testimonials } from "@/components/landing/testimonials";
import { PricingSection } from "@/components/landing/pricing";
import { FaqSection } from "@/components/landing/faq";

export function LandingPage({ signedIn }: { signedIn: boolean }) {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader signedIn={signedIn} />
      <main>
        <HeroSection />
        <FeatureSection />
        <TemplateShowcase />
        <HowItWorks />
        <BenefitsSection />
        <Testimonials />
        <PricingSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </div>
  );
}
