import type { IconName } from "@/components/Icons";

export type NavLink = {
  href: string;
  label: string;
};

export type ServiceItem = {
  icon: IconName;
  title: string;
  description: string;
};

export type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  description: string;
};

export type ProcessItem = {
  step: string;
  title: string;
  description: string;
  image: GalleryItem;
};

export type TeamItem = {
  name: string;
  role: string;
  blurb: string;
  image: GalleryItem;
};

export const siteConfig = {
  name: "Abundance Drycleaners",
  fullName: "Abundance Dry Cleaners Limited",
  tagline: "Abundant Cleanliness, Every Garment",
  alternateTagline: "Reliable Pressing & Spotless Results",
  address: "99 Bamgbose Street, Lagos Island, Lagos, Nigeria",
  shortAddress: "99 Bamgbose Street, Lagos Island",
  locationBadge: "Central Lagos Island Location",
  phoneDisplay: "0803 333 7555",
  phoneHref: "tel:+2348033337555",
  whatsappHref:
    "https://wa.me/2348033337555?text=Hello%20Abundance%20Drycleaners%2C%20I%27d%20like%20to%20book%20a%20laundry%20or%20dry%20cleaning%20service.",
  hours: "Mon-Sat 8:00 AM - 6:00 PM",
  sunday: "Sunday Closed",
  mapEmbedUrl:
    "https://www.google.com/maps?q=99+Bamgbose+Street,+Lagos+Island,+Lagos,+Nigeria&z=15&output=embed",
  serviceArea:
    "Serving busy professionals, office workers, traders, and residents around Marina, Broad Street, and central Lagos Island."
};

export const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export const heroStats = [
  { value: siteConfig.shortAddress, label: "Easy-to-find Lagos Island address" },
  { value: "Corporate Wear Ready", label: "Sharp suits, shirts, and office essentials" },
  { value: siteConfig.hours, label: "Convenient weekday and Saturday hours" }
];

export const serviceOverview: ServiceItem[] = [
  {
    icon: "sparkles",
    title: "Dry Cleaning",
    description:
      "Careful dry cleaning for suits, dresses, blazers, uniforms, and delicate garments that need a polished finish."
  },
  {
    icon: "shirt",
    title: "Laundry & Washing",
    description:
      "Dependable everyday washing for workwear, weekend outfits, and household clothing with neat folding on collection."
  },
  {
    icon: "iron",
    title: "Expert Pressing",
    description:
      "Crisp collars, smooth trousers, and clean finishing for clients who need a reliable professional appearance."
  },
  {
    icon: "briefcase",
    title: "Corporate Wear Care",
    description:
      "Business shirts, skirts, jackets, and executive suits handled with the consistency Lagos Island professionals need."
  }
];

export const detailedServices: ServiceItem[] = [
  ...serviceOverview,
  {
    icon: "fabric",
    title: "Fabric & Material Cleaning",
    description:
      "Thoughtful cleaning for cotton, linen, lace, Ankara, silk blends, and other everyday or occasion fabrics."
  },
  {
    icon: "shirt",
    title: "Shirt Services",
    description:
      "Wash, starch, press, and fold shirt care for busy office workers who need a clean stack ready for the week."
  },
  {
    icon: "bedding",
    title: "Bedding & Household Items",
    description:
      "Freshening for bedsheets, duvets, pillowcases, towels, and other household items that deserve a spotless finish."
  }
];

export const benefits: ServiceItem[] = [
  {
    icon: "sparkles",
    title: "Spotless Quality",
    description:
      "We focus on clean finishing, careful stain attention, and garments that come back ready to wear with confidence."
  },
  {
    icon: "iron",
    title: "Expert Pressing",
    description:
      "Every crease, cuff, and collar is handled with precision so your outfits look neat and structured."
  },
  {
    icon: "mapPin",
    title: "Convenient Island Location",
    description:
      "Located on Bamgbose Street near Marina for quick drop-off and collection during a busy Lagos Island routine."
  },
  {
    icon: "shield",
    title: "Trusted Reliability",
    description:
      "A no-nonsense service approach that respects your time, your clothes, and your need for consistent results."
  }
];

export const galleryItems: GalleryItem[] = [
  {
    src: "/images/hero-garments.svg",
    alt: "Black Nigerian professional smiling while holding freshly pressed garments at Abundance Drycleaners",
    title: "Freshly Pressed Confidence",
    description: "A polished handover for professionals who want clean, crisp clothing in the heart of Lagos Island."
  },
  {
    src: "/images/folded-laundry.svg",
    alt: "Black Nigerian woman receiving folded laundry from a dry cleaning attendant",
    title: "Friendly Collection Service",
    description: "Quick pickup and dependable presentation for customers collecting neatly folded laundry."
  },
  {
    src: "/images/pressing-suit.svg",
    alt: "Black Nigerian man smiling while pressing a suit at Abundance Drycleaners",
    title: "Sharp Suit Pressing",
    description: "Executive wear finished with careful pressing for meetings, church, and special occasions."
  },
  {
    src: "/images/shirt-care.svg",
    alt: "Black African laundry professional arranging crisp white shirts on a rack",
    title: "Ready-for-Work Shirts",
    description: "Freshly washed and pressed shirts prepared for the next working day."
  },
  {
    src: "/images/traditional-care.svg",
    alt: "Black Nigerian dry cleaner caring for traditional aso-ebi and occasion fabrics",
    title: "Traditional Fabric Care",
    description: "Respectful handling for Ankara, lace, and occasion pieces that matter."
  },
  {
    src: "/images/bedding-care.svg",
    alt: "Black African laundry team folding bright household bedding in a clean workspace",
    title: "Household Freshness",
    description: "Bedding and household items returned fresh, clean, and collection-ready."
  },
  {
    src: "/images/team-counter.svg",
    alt: "Black Nigerian dry cleaning staff welcoming customers at the service counter",
    title: "Warm Professional Welcome",
    description: "A service counter experience built around speed, courtesy, and clear communication."
  }
];

export const processSteps: ProcessItem[] = [
  {
    step: "01",
    title: "Drop-Off",
    description:
      "Bring your clothes to our Bamgbose Street shop and let us know what needs dry cleaning, washing, or careful pressing.",
    image: galleryItems[6]
  },
  {
    step: "02",
    title: "Cleaning",
    description:
      "We sort each item properly and clean according to fabric type so shirts, suits, and home items are handled with care.",
    image: galleryItems[1]
  },
  {
    step: "03",
    title: "Pressing",
    description:
      "Our finishing stage focuses on crisp ironing and spotless presentation so your garments come back sharp and wearable.",
    image: galleryItems[2]
  },
  {
    step: "04",
    title: "Collection",
    description:
      "Pick up your items neatly folded or hung, ready for work, worship, meetings, and everyday Lagos Island life.",
    image: galleryItems[0]
  }
];

export const teamItems: TeamItem[] = [
  {
    name: "Front Desk Support",
    role: "Customer Care & Collection",
    blurb:
      "Warm and efficient communication for drop-offs, pickup timing, and keeping your order experience straightforward.",
    image: galleryItems[6]
  },
  {
    name: "Pressing Specialist",
    role: "Garment Finishing",
    blurb:
      "Focused on neat creases, smooth collars, and professional-looking finishing for corporate and occasion wear.",
    image: galleryItems[2]
  },
  {
    name: "Laundry Team",
    role: "Washing & Fabric Care",
    blurb:
      "Careful handling across everyday clothing, bedding, shirts, and special fabrics that need a more attentive touch.",
    image: galleryItems[4]
  }
];

export const contactHighlights = [
  "Call or WhatsApp for quick enquiries",
  "Easy access from Marina and Broad Street",
  "Ideal for corporate wear, laundry, and household items"
];
