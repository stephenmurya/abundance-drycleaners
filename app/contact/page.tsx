import type { Metadata } from "next";

import { CallToAction } from "@/components/CallToAction";
import { ContactButtons } from "@/components/ContactButtons";
import { ContactDetails } from "@/components/ContactDetails";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { contactHighlights, galleryItems, siteConfig } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact"
};

export default function ContactPage() {
  return (
    <>
      <Hero
        badge="Contact Abundance Drycleaners"
        description="Need a reliable dry cleaner in central Lagos Island? Reach out by phone or WhatsApp, visit our Bamgbose Street shop, or send a quick message through the contact form below."
        highlights={contactHighlights}
        imageAlt="Black Nigerian dry cleaning staff welcoming customers at the service counter"
        imageSrc="/images/team-counter.svg"
        title="Visit, call, or message our Lagos Island team"
      />

      <section className="section-shell">
        <div className="page-shell grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="space-y-6">
            <ContactDetails />
            <div className="surface-card">
              <h2 className="text-2xl font-semibold text-slate-900">Need a quick response?</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                The fastest way to reach us is to call directly or send a WhatsApp message for laundry, dry cleaning,
                pricing, or pickup timing.
              </p>
              <div className="mt-6">
                <ContactButtons />
              </div>
            </div>
          </div>

          <div className="surface-card">
            <SectionHeading
              eyebrow="Contact Form"
              description="This form uses a placeholder Formspree endpoint for quick integration. Replace it with your own Formspree ID when you are ready to receive messages."
              title="Send us a message"
            />
            <form
              action="https://formspree.io/f/your-form-id"
              className="mt-8 space-y-5"
              method="POST"
            >
              <input name="_subject" type="hidden" value="New enquiry from Abundance Drycleaners website" />
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-900" htmlFor="name">
                  Full Name
                </label>
                <input
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  id="name"
                  name="name"
                  placeholder="Your name"
                  required
                  type="text"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-900" htmlFor="phone">
                  Phone Number
                </label>
                <input
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  id="phone"
                  name="phone"
                  placeholder="0803 333 7555"
                  required
                  type="tel"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-900" htmlFor="message">
                  Message
                </label>
                <textarea
                  className="min-h-[160px] w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  id="message"
                  name="message"
                  placeholder="Tell us what you need cleaned or pressed."
                  required
                />
              </div>
              <button className="btn-primary w-full sm:w-auto" type="submit">
                Submit Enquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="section-shell bg-white">
        <div className="page-shell grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <SectionHeading
              eyebrow="Find Us"
              description="Use the map below for quick directions to 99 Bamgbose Street, Lagos Island. The shop is well placed for customers coming from Marina and nearby commercial areas."
              title="Central Lagos Island location"
            />
            <div className="mt-8 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-soft">
              <iframe
                className="h-[360px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={siteConfig.mapEmbedUrl}
                title="Map showing 99 Bamgbose Street, Lagos Island, Lagos, Nigeria"
              />
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Gallery"
              description="Additional customer and staff visuals help the contact page feel warm and trustworthy while staying culturally relevant to the local audience."
              title="A welcoming service environment"
            />
            <Gallery items={galleryItems.slice(1, 5)} />
          </div>
        </div>
      </section>

      <CallToAction
        description="Call, WhatsApp, or stop by 99 Bamgbose Street today and let Abundance Drycleaners help you keep your garments, shirts, and household fabrics fresh and spotless."
        title="Call or WhatsApp 0803 333 7555 now"
      />
    </>
  );
}
