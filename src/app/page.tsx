import { ContactCta } from "@/components/contact-cta";
import { EmergencyBand } from "@/components/emergency-band";
import { FaqChatWidget } from "@/components/faq-chat-widget";
import { FaqSection } from "@/components/faq-section";
import { HeroSection } from "@/components/hero-section";
import { OwnerStory } from "@/components/owner-story";
import { ProcessSection } from "@/components/process-section";
import { ServiceAreaStrip } from "@/components/service-area-strip";
import { ServiceGrid } from "@/components/service-grid";
import { SiteHeader } from "@/components/site-header";
import { StickyMobileCta } from "@/components/sticky-mobile-cta";
import { TrustSection } from "@/components/trust-section";
import { siteContent } from "@/lib/site-content";

export default function Home() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteContent.businessName,
    url: "https://a1mitigation.com",
    telephone: siteContent.phoneDisplay,
    areaServed: siteContent.serviceArea,
    image: "https://a1mitigation.com/media/a1-hero-poster.jpg",
    description: siteContent.description,
    makesOffer: siteContent.services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.description,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
      <SiteHeader content={siteContent} />
      <main>
        <HeroSection content={siteContent} />
        <EmergencyBand items={siteContent.emergencyServices} />
        <ServiceAreaStrip content={siteContent} />
        <ServiceGrid services={siteContent.services} />
        <TrustSection content={siteContent} />
        <ProcessSection steps={siteContent.process} />
        <OwnerStory content={siteContent} />
        <FaqSection content={siteContent} />
        <ContactCta content={siteContent} />
      </main>
      <StickyMobileCta content={siteContent} />
      <FaqChatWidget content={siteContent} />
    </>
  );
}
