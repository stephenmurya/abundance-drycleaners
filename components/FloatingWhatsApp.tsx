import { WhatsAppIcon } from "@/components/Icons";
import { siteConfig } from "@/lib/site-data";

export function FloatingWhatsApp() {
  return (
    <a
      aria-label={`Chat with ${siteConfig.name} on WhatsApp`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-3 rounded-full bg-fresh-600 px-4 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-fresh-600/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fresh-600 focus-visible:ring-offset-2"
      href={siteConfig.whatsappHref}
      rel="noreferrer"
      target="_blank"
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
