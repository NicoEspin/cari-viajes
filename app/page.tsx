import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { LandingMotion } from "@/components/motion/LandingMotion";
import { ExperiencesSection } from "@/components/sections/ExperiencesSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { HeroSection } from "@/components/sections/HeroSection";
import { InstagramSection } from "@/components/sections/InstagramSection";
import { GoogleReviewsSection } from "@/components/sections/GoogleReviewsSection";
import { ValuePropSection } from "@/components/sections/ValuePropSection";
import { WhatsAppCtaSection } from "@/components/sections/WhatsAppCtaSection";
import { WhatsAppFab } from "@/components/ui/WhatsAppFab";
import { faqItems } from "@/content/faq";
import { JsonLd } from "@/components/ui/JsonLd";

export default function Home() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />
      <Navbar />
      <main id="landing-root">
        <HeroSection />
        <ValuePropSection />
        <ExperiencesSection />
        <GallerySection />
        <GoogleReviewsSection />
        <WhatsAppCtaSection />
        <InstagramSection />
        <FaqSection />
      </main>
      <Footer />
      <WhatsAppFab />
      <LandingMotion />
    </>
  );
}
