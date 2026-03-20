import type { Metadata } from "next";
import Image from "next/image";

import { CallToAction } from "@/components/CallToAction";
import { ContactDetails } from "@/components/ContactDetails";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { teamItems } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About"
};

export default function AboutPage() {
  return (
    <>
      <Hero
        badge="About Abundance Drycleaners"
        description="Abundance Drycleaners has been serving Lagos Island with reliable dry cleaning and pressing services for years. Located at 99 Bamgbose Street, we deliver spotless results for all your clothing needs - from office wear to everyday fabrics."
        highlights={[
          "A dependable option for corporate wear and daily laundry needs",
          "Friendly service from a central location near Marina",
          "Consistent finishing for shirts, suits, fabrics, and bedding",
          "Professional support for busy Lagos Island schedules"
        ]}
        imageAlt="Black Nigerian dry cleaning staff welcoming customers at the service counter"
        imageSrc="/images/team-counter.svg"
        title="A straightforward local business built on clean results and reliable service"
      />

      <section className="section-shell">
        <div className="page-shell grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="surface-card">
            <SectionHeading
              eyebrow="Our Story"
              description="We understand what central Lagos clients need: clean garments, careful handling, and a dependable place to return to when appearance matters. Whether it is workwear for the week, shirts for daily office use, or fabrics for family events, our focus is simple - crisp finishing and consistent service."
              title="Serving the Island with practical, professional garment care"
            />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-5">
                <h3 className="text-lg font-semibold text-slate-900">Location Advantage</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Positioned on Bamgbose Street near Marina for easy drop-off and collection during your workday or weekend routine.
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-5">
                <h3 className="text-lg font-semibold text-slate-900">Working Hours</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Mon-Sat 8:00 AM - 6:00 PM. Sunday closed. Hours are easy to adjust later as your schedule changes.
                </p>
              </div>
            </div>
          </div>
          <ContactDetails />
        </div>
      </section>

      <section className="section-shell bg-white">
        <div className="page-shell">
          <SectionHeading
            eyebrow="Team Focus"
            description="These placeholder profiles keep the site human and welcoming while staying aligned with the all-Black/African visual direction requested for the brand."
            title="The people behind the polished finish"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {teamItems.map((member) => (
              <article key={member.name} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-soft">
                <div className="relative aspect-[4/3]">
                  <Image
                    alt={member.image.alt}
                    className="h-full w-full object-cover"
                    fill
                    sizes="(min-width: 768px) 30vw, 100vw"
                    src={member.image.src}
                  />
                </div>
                <div className="p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">{member.role}</p>
                  <h3 className="mt-3 text-xl font-semibold text-slate-900">{member.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{member.blurb}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CallToAction
        description="From spotless office shirts to carefully finished occasion wear, Abundance Drycleaners is ready to help you keep your wardrobe fresh from a trusted Lagos Island location."
        title="Reliable pressing and spotless results start here"
      />
    </>
  );
}
