import type { Metadata } from "next";

import { CallToAction } from "@/components/CallToAction";
import { FeatureCard } from "@/components/FeatureCard";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { benefits, galleryItems, heroStats, serviceOverview, siteConfig } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Home"
};

export default function HomePage() {
  return (
    <>
      <Hero
        badge={siteConfig.locationBadge}
        description={`${siteConfig.tagline}. Dependable dry cleaning, laundry, and expert pressing for Lagos Island professionals, residents, and households who need spotless garments without excuses.`}
        highlights={[
          "Fast access from Marina, Broad Street, and central Lagos Island offices",
          "Careful treatment for suits, shirts, traditional wear, and bedding",
          "Strong call and WhatsApp support for quick enquiries and bookings",
          "Trusted, professional finishing designed for work and everyday confidence"
        ]}
        imageAlt="Black Nigerian professional smiling while holding freshly pressed garments at Abundance Drycleaners"
        imageSrc="/images/hero-garments.svg"
        stats={heroStats}
        title={siteConfig.name}
      />

      <section className="section-shell">
        <div className="page-shell">
          <SectionHeading
            eyebrow="Core Services"
            description="From executive wear to household laundry, we focus on clean finishing, sharp pressing, and central convenience for people living or working on the Island."
            title="Reliable garment care for busy Lagos schedules"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {serviceOverview.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell bg-white">
        <div className="page-shell">
          <SectionHeading
            eyebrow="Why Choose Us"
            description="A straightforward, professional service style that keeps your clothes looking ready for meetings, worship, events, and daily life."
            title="Clean results without the back-and-forth"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {benefits.map((benefit) => (
              <FeatureCard key={benefit.title} {...benefit} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="page-shell">
          <SectionHeading
            eyebrow="Gallery"
            description="Every visual on this site is centered on Black African laundry professionals and customers, matching the culture and daily reality of the clients we serve in Lagos."
            title="Professional, welcoming laundry care in action"
          />
          <Gallery items={galleryItems.slice(0, 6)} />
        </div>
      </section>

      <CallToAction
        description="Need crisp shirts for work, spotless household linen, or careful dry cleaning for suits and occasion wear? Call or WhatsApp 0803 333 7555 now and let Abundance Drycleaners handle it."
        title="Get your clothes spotless today with a trusted Lagos Island dry cleaner"
      />
    </>
  );
}
