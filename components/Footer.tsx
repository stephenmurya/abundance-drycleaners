import Link from "next/link";

import { navLinks, siteConfig } from "@/lib/site-data";

const footerServices = [
  "Dry Cleaning",
  "Laundry & Washing",
  "Expert Pressing",
  "Shirt Services",
  "Suit & Corporate Wear Care",
  "Bedding & Household Items"
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="page-shell grid gap-10 py-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">{siteConfig.name}</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
            Reliable dry cleaning and laundry service for Lagos Island professionals, residents, and households who want
            crisp finishing without stress.
          </p>
          <p className="mt-5 text-sm font-medium text-slate-800">{siteConfig.address}</p>
          <p className="mt-2 text-sm text-slate-600">{siteConfig.hours}</p>
          <p className="text-sm text-slate-600">{siteConfig.sunday}</p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-slate-900">Explore</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link className="transition hover:text-brand-700" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-slate-900">Popular Services</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            {footerServices.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200">
        <div className="page-shell flex flex-col gap-2 py-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {new Date().getFullYear()} {siteConfig.fullName}. All rights reserved.
          </p>
          <p>Call or WhatsApp {siteConfig.phoneDisplay} Now</p>
        </div>
      </div>
    </footer>
  );
}
