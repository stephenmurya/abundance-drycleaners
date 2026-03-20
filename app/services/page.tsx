import type { Metadata } from "next";

import { CallToAction } from "@/components/CallToAction";
import { Hero } from "@/components/Hero";
import { ProcessStep } from "@/components/ProcessStep";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { detailedServices, processSteps, siteConfig } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services"
};

export default function ServicesPage() {
  return (
    <>
      <Hero
        badge="Services for Lagos Island Professionals"
        description="Our service mix is built for people who need dependable dry cleaning, laundry, and expert finishing in a central Lagos Island location. Bring in your office wear, traditional fabrics, shirts, or household items and let us return them fresh and ready."
        highlights={[
          "Dry cleaning and washing for workwear, occasion wear, and everyday clothing",
          "Dedicated shirt service for weekly office rotation",
          "Careful handling for fabrics, bedding, and household essentials",
          siteConfig.serviceArea
        ]}
        imageAlt="Black Nigerian woman receiving folded laundry from a dry cleaning attendant"
        imageSrc="/images/folded-laundry.svg"
        title="Services that keep your wardrobe and household looking sharp"
      />

      <section className="section-shell">
        <div className="page-shell">
          <SectionHeading
            eyebrow="Detailed Services"
            description="Each service is designed around neat finishing, careful handling, and convenience for clients with little time to waste."
            title="Everything we clean, press, and prepare"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {detailedServices.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell bg-white">
        <div className="page-shell">
          <SectionHeading
            eyebrow="Simple Process"
            description="A clear four-step routine that makes service easy whether you are dropping by before work, after meetings, or on a Saturday errand run."
            title="Drop-off to collection without stress"
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-4">
            {processSteps.map((item) => (
              <ProcessStep item={item} key={item.step} />
            ))}
          </div>
        </div>
      </section>

      <CallToAction
        description="Need corporate suit dry cleaning, perfect shirt pressing, or household laundry handled with care? Call or WhatsApp now and we will help you get started."
        title="Call or WhatsApp 0803 333 7555 now"
      />
    </>
  );
}
